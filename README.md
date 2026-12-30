# news-aggregator

## Running this project
Requires Node.js 22.12+ and MongoDB.

1. Copy `.env.example` to `.env` in the repo root and fill it in.
2. Backend: `cd backend && npm ci && npm run dev`
3. Frontend: `cd frontend && npm ci && npm start` (tests: `npm test`)

The notes below are the original template and may not match the code.

A lightweight news aggregation service that collects articles from RSS feeds and/or external news APIs, normalizes and stores them, and exposes a REST API (and optional UI) for browsing, searching and filtering aggregated news.

(Template README — fill the placeholders marked TODO to match your project specifics.)

## Features
- Aggregate news from RSS feeds and external APIs (e.g., NewsAPI)
- Deduplication and normalization of articles
- Tagging, categorization, and simple relevance scoring
- REST API to fetch latest articles, search, and filter by source/category/date
- Optional web UI to browse and save articles
- Background worker or scheduler to fetch feeds periodically
- Configurable storage (MongoDB/Postgres/SQLite) and caching (Redis) support

## Tech stack (assumptions / sensible defaults)
- Node.js (JavaScript)
- Express (REST API)
- Feed parsing: rss-parser / feedparser
- Database: MongoDB (default) — can be swapped for Postgres
- Background tasks: node-cron or Bull (Redis)
- Optional frontend: React / Vue
- Testing: Jest / Supertest
- Linting: ESLint + Prettier

## Prerequisites
- Node.js 18+ (or your desired supported version)
- npm or yarn
- A database (MongoDB recommended for quick setup)
- Optional: Redis (for queueing and caching)
- Optional: API key(s) for external news providers (e.g., NEWSAPI_KEY)

## Quick start (local)
1. Clone the repo
   git clone https://github.com/eyop/news-aggregator.git
   cd news-aggregator

2. Install dependencies
   npm install
   # or
   yarn install

3. Create a .env file from the example and fill in values
   cp .env.example .env
   # Edit .env

4. Run in development mode
   npm run dev
   # or
   yarn dev

5. Run production
   npm start

## .env.example
Copy this into `.env.example` (or edit to match your app):
PORT=3000
NODE_ENV=development

# Database
# For MongoDB:
MONGODB_URI=mongodb://localhost:27017/news_aggregator
# Or for Postgres (if supported):
# DATABASE_URL=postgres://user:pass@localhost:5432/news_aggregator

# External APIs
NEWSAPI_KEY=your_newsapi_key_here

# Caching / Queues
REDIS_URL=redis://localhost:6379

# App secrets
JWT_SECRET=change_this_secret
SCHEDULE_CRON=*/15 * * * *   # fetch every 15 minutes (example)

# Other
DEFAULT_PAGE_SIZE=20

NOTE: Replace or remove variables that are not used by your implementation.

## Configuration
- Feeds: Add RSS feed URLs or provider configs in a configuration file (e.g., config/feeds.json) or store them in the database.
- Scheduling: Configure fetch intervals using cron expressions in .env or config.
- Storage: If using MongoDB, ensure MONGODB_URI points to your instance. For Postgres, provide DATABASE_URL and add migration steps if needed.

## API (example endpoints)
Adjust endpoints to the actual implementation.

- GET /api/articles
  - Query params: page, pageSize, q (search), source, tag, from, to, sort
- GET /api/articles/:id
- POST /api/feeds
  - Add a new feed (admin)
- GET /api/feeds
  - List configured feeds
- POST /api/auth/login
  - Authentication (if implemented)

Include authentication, rate limiting, and pagination as appropriate.

## Usage examples
Fetch latest articles:
curl "http://localhost:3000/api/articles?page=1&pageSize=10"

Search articles:
curl "http://localhost:3000/api/articles?q=ai&from=2025-10-01&to=2025-10-17"

## Background fetching
- If using node-cron: Scheduler will run tasks based on cron provided in config/.env.
- If using Bull: Start a worker process to process feed fetching jobs:
  npm run worker

## Tests
- Run unit & integration tests:
  npm test
- Run a single test file:
  npm test -- path/to/test.file.js

(If tests are not present yet, add Jest + Supertest and example tests for API endpoints and feed parsing.)

## Linting & Formatting
- Lint:
  npm run lint
- Format:
  npm run format

(Ensure ESLint and Prettier configs are added.)

## Docker (optional)
Example Dockerfile / docker-compose usage:

Dockerfile (simplified)
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
ENV NODE_ENV=production
CMD ["node", "dist/index.js"]

docker-compose.yml (simplified)
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/news_aggregator
      - REDIS_URL=redis://redis:6379
  mongo:
    image: mongo:6
    volumes:
      - mongo-data:/data/db
  redis:
    image: redis:7
volumes:
  mongo-data:

## Deployment
- Deploy the app to your host/provider of choice (Heroku, Vercel [for frontends], DigitalOcean App Platform, AWS Elastic Beanstalk, Docker on VPS, Kubernetes).
- Set environment variables in your deployment environment.
- If using a scheduler (cron), ensure the job runner is deployed and running (or use a hosted cron service).

## Persisting feeds & migrations
- If using a relational DB, include migration scripts (e.g., using Knex, Sequelize, or TypeORM).
- For MongoDB, consider a simple migration tool or seed scripts.

## Observability
- Add logging (winston / pino)
- Add health check endpoints: GET /health
- Add basic metrics if needed (Prometheus endpoints)

## Security considerations
- Do not commit API keys or secrets.
- Validate & sanitize feed content before rendering.
- Rate limit public endpoints.
- Use HTTPS in production.

## Contributing
- Fork the repo and open a pull request.
- Run tests and lint before opening PRs.
- Follow conventional commits or your preferred commit style.
- Describe the change and include screenshots if UI changes.

## Roadmap / TODOs
- UI for browsing and saving articles (React)
- User accounts and saved articles / preferences
- Source popularity / ranking
- Improved deduplication and canonicalization
- Support for more external news providers

## Troubleshooting
- If feeds aren't fetching: check scheduler config and connectivity to RSS sources
- If DB errors: verify MONGODB_URI/DATABASE_URL and that the DB is running
- If external API returns 401/403: verify API key and usage limits
