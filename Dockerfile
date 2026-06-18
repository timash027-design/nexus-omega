# Build Stage
FROM node:22-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
RUN npm prune --production

# Production Stage
FROM node:22-slim
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/firebase-applet-config.json ./firebase-applet-config.json
COPY --from=build /app/metadata.json ./metadata.json
COPY --from=build /app/fallback_db.json* ./fallback_db.json
COPY --from=build /app/fallback_db.backup.json* ./fallback_db.backup.json

EXPOSE 3000
CMD ["npm", "start"]
