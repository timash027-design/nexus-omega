import { getRedisClient } from './redis';
import { GoogleGenAI } from "@google/genai";
import { generateContentWithRetry } from "./gemini-retry";
import { parse } from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';

let ai: any = null;

function getAI() {
  if (!ai) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is missing");
    }
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
  }
  return ai;
}

export interface MovieRecommendation {
  title: string;
  genres: string;
  rating_count: number;
  avg_rating: number;
  popularity_score: number;
}

export class MovieRecommendationAgent {
  private redisClient: any = null;
  private isIndexReady: boolean = false;

  async initialize() {
    this.redisClient = await getRedisClient();
    await this.setupMovieIndex();
  }

  private async setupMovieIndex() {
    try {
      // In a real environment, we'd check if index exists
      // For this applet, we'll ensure we have some data in Redis
      const info = await this.redisClient.info('modules');
      if (!info.includes('search')) {
        console.warn('Redis Search module not detected. Falling back to basic key-value search.');
      }

      // Check for data
      const count = await this.redisClient.dbSize();
      if (count < 10) {
        console.log('Seeding movie data into Redis...');
        await this.seedData();
      }
      
      this.isIndexReady = true;
      console.log('Movie Recommendation System Ready');
    } catch (err) {
      console.error('Failed to setup movie index:', err);
    }
  }

  private async seedData() {
    // Mock seed data if CSV is not locally available yet
    // In a real scenario, we'd download from the URLs provided by the user
    const movies = [
      { id: "1", title: "Inception", genres: "Action, Sci-Fi", rating_count: 5000, avg_rating: 8.8, revenue: 828000000 },
      { id: "2", title: "The Matrix", genres: "Action, Sci-Fi", rating_count: 4500, avg_rating: 8.7, revenue: 463000000 },
      { id: "3", title: "Interstellar", genres: "Sci-Fi, Drama", rating_count: 4200, avg_rating: 8.6, revenue: 677000000 },
      { id: "4", title: "The Godfather", genres: "Crime, Drama", rating_count: 3800, avg_rating: 9.2, revenue: 245000000 },
      { id: "5", title: "Pulp Fiction", genres: "Crime, Drama", rating_count: 3500, avg_rating: 8.9, revenue: 213000000 },
    ];

    for (const movie of movies) {
      const popularity = movie.rating_count * movie.avg_rating;
      await this.redisClient.hSet(`movie:${movie.id}`, {
        ...movie,
        popularity_score: popularity.toString()
      });
    }
  }

  async recommend(userQuery: string): Promise<string> {
    try {
      const ai = getAI();
      
      // 1. Parse query with Gemini
      const systemPrompt = `You are a movie recommendation assistant. Parse the user's query and extract relevant parameters.
Return a JSON object with these fields:
- genres: string[] (null if not specified)
- min_rating: number (null if not specified)
- min_reviews: number (null if not specified)
- max_results: number (default 5)
- sort_by: "popularity_score" | "avg_rating" | "rating_count" | "revenue"
- sort_order: "desc" | "asc"

Example: "Highly rated sci-fi movies" -> {"genres": ["Sci-Fi"], "min_rating": 8.0, "sort_by": "avg_rating", "sort_order": "desc"}`;

      const response = await generateContentWithRetry(ai, {
        model: "gemini-3.5-flash",
        contents: userQuery,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json"
        }
      });

      const params = JSON.parse(response.text || "{}");
      
      // 2. Fetch from Redis (Simplified search if RediSearch is unavailable)
      const keys = await this.redisClient.keys('movie:*');
      let results: any[] = [];
      
      for (const key of keys) {
        const movie = await this.redisClient.hGetAll(key);
        results.push({
          ...movie,
          rating_count: parseInt(movie.rating_count),
          avg_rating: parseFloat(movie.avg_rating),
          revenue: parseInt(movie.revenue),
          popularity_score: parseFloat(movie.popularity_score)
        });
      }

      // 3. Filter and Sort
      if (params.genres) {
        results = results.filter(m => params.genres.some((g: string) => m.genres.toLowerCase().includes(g.toLowerCase())));
      }
      if (params.min_rating) {
        results = results.filter(m => m.avg_rating >= params.min_rating);
      }
      if (params.min_reviews) {
        results = results.filter(m => m.rating_count >= params.min_reviews);
      }

      const sortBy = params.sort_by || 'popularity_score';
      results.sort((a, b) => {
        const valA = a[sortBy];
        const valB = b[sortBy];
        return params.sort_order === 'asc' ? valA - valB : valB - valA;
      });

      const finalResults = results.slice(0, params.max_results || 5);

      // 4. Format Output
      if (finalResults.length === 0) return "I couldn't find any movies matching those criteria in our database.";

      let output = `Based on your request "${userQuery}", here are my recommendations:\n\n`;
      finalResults.forEach((m, i) => {
        output += `${i + 1}. **${m.title}** (${m.genres})\n`;
        output += `   Rating: ${m.avg_rating}/10 (${m.rating_count} reviews)\n`;
        output += `   Score: ${m.popularity_score.toFixed(1)}\n\n`;
      });

      return output;
    } catch (err: any) {
      console.error("Gemini/Redis Error:", err);
      if (err.message?.includes("RESOURCE_EXHAUSTED") || err.status === 429) {
        return "/// ERROR: COGNITIVE_QUOTA_EXHAUSTED. The Gemini API is currently at its free-tier limit. Please try again in 30-60 seconds.";
      }
      return "/// ERROR: SYSTEM_BRIDGE_FAILURE. Failed to process recommendation query.";
    }
  }
}
