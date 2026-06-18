import React, { useState } from 'react';
import { Search, Sparkles, Film, Star, TrendingUp, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

export const RecommendationView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await res.json();
      setResult(data.result);
    } catch (err) {
      setResult('/// ERROR: REDIS_AI_BRIDGE_COLLAPSED');
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    "Most popular action movies",
    "Hidden sci-fi gems with high ratings",
    "Blockbuster movies with high revenue",
    "Lowest rated comedies just for fun",
    "Top rated crime dramas with 100+ reviews"
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* SEARCH CARD */}
      <div className="bg-slate-900/80 border border-slate-800 p-8 rounded-3xl backdrop-blur-xl shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Film size={120} />
        </div>
        
        <div className="relative">
          <h2 className="text-2xl font-mono font-black text-white mb-2 flex items-center gap-3">
            <Sparkles className="text-yellow-400 animate-pulse" /> REDIS INTELLIGENT RECOMMENDER
          </h2>
          <p className="text-slate-400 font-mono text-xs uppercase tracking-widest mb-8">
            AI-PROXIED HYPERPLANE QUERYING SYSTEM
          </p>

          <form onSubmit={handleRecommend} className="relative mb-6">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What kind of cinema experience are you seeking?"
              className="w-full bg-slate-950 border-2 border-slate-800 rounded-2xl px-6 py-4 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all pr-14"
            />
            <button 
              type="submit"
              disabled={loading}
              className="absolute right-3 top-3 p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed group-hover:scale-105 active:scale-95"
            >
              {loading ? <Search className="animate-spin" /> : <Search />}
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((p, i) => (
              <button 
                key={i}
                onClick={() => setQuery(p)}
                className="text-[10px] font-mono text-slate-500 hover:text-blue-400 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-full transition-all hover:border-blue-500/30"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RESULTS */}
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 bg-slate-900/30 border border-slate-800 rounded-3xl border-dashed"
          >
            <div className="relative">
              <LoaderCircle className="animate-spin text-blue-500" size={48} />
              <div className="absolute inset-0 flex items-center justify-center grayscale opacity-50">
                <Database size={20} />
              </div>
            </div>
            <p className="mt-4 font-mono text-xs text-slate-500 animate-pulse uppercase tracking-[0.2em]">
              Querying Cognitive Substrate...
            </p>
          </motion.div>
        ) : result ? (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl prose prose-invert prose-slate max-w-none shadow-xl"
          >
            <div className="markdown-body">
              <Markdown>{result}</Markdown>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-slate-600 font-mono text-sm border-2 border-slate-900/50 border-dashed rounded-3xl"
          >
            READY_FOR_DIRECTIVE
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LoaderCircle: React.FC<{ className?: string, size?: number }> = ({ className, size = 24 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const Database: React.FC<{ className?: string, size?: number }> = ({ className, size = 24 }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5V19A9 3 0 0 0 21 19V5" />
    <path d="M3 12A9 3 0 0 0 21 12" />
  </svg>
);
