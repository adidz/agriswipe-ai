# AgriSwipe AI

A mobile-first web application that delivers agriculture intelligence in a TikTok-style swipe feed. Transform complex agricultural reports, commodity updates, weather data, export news, and market analysis into short, actionable insights.

## Features

- **Swipe Feed** — Vertical full-screen cards with swipe up/down navigation (TikTok-style)
- **AI Summarization** — OpenAI-powered summaries with farmer impact, market impact, and risk level
- **50 Mock Insights** — Realistic agriculture data across commodities, weather, exports, policy, and technology
- **Bookmarks** — Save insights locally in your browser
- **Category Filters** — Weather, Markets, Crops, Technology, Exports, Policy
- **Push Alert Subscriptions** — Local subscription preferences (Phase 2: real push notifications)
- **Dark Mode** — System preference detection with manual toggle
- **Mobile-First** — Optimized for phones with keyboard navigation support

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, TypeScript, TailwindCSS 4, Framer Motion |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth | Clerk |
| AI | OpenAI GPT-4o-mini |

## Quick Start

### Prerequisites

- Node.js 20+
- npm

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys. The app runs with mock data only — Clerk, Supabase, and OpenAI are optional for local development.

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on your phone or browser.

### 4. Generate mock data (optional)

```bash
node scripts/generate-mock-data.mjs
```

## Project Structure

```
├── data/
│   └── agriNews.json          # 50 mock agriculture insights
├── supabase/
│   └── schema.sql             # Database schema
├── scripts/
│   └── generate-mock-data.mjs # Mock data generator
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── feed/          # GET insights (mock or Supabase)
│   │   │   ├── summarize/     # POST AI summarization
│   │   │   └── ingest/        # POST ingest + summarize + store
│   │   ├── saved/             # Bookmarked insights page
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── feed/              # SwipeFeed, InsightCard
│   │   ├── ui/                # Filters, alerts, bookmarks
│   │   └── FeedApp.tsx
│   ├── hooks/                 # Bookmarks, alerts, filters, theme
│   └── lib/                   # Types, Supabase, OpenAI, constants
```

## API Routes

### `GET /api/feed`

Returns agriculture insights. Supports optional `?categories=weather,markets` filter.

### `POST /api/summarize`

```json
{
  "headline": "Wheat prices rose 3.2%",
  "rawContent": "Full article text...",
  "category": "markets"
}
```

Returns AI-generated summary JSON:

```json
{
  "summary": "...",
  "farmerImpact": "...",
  "marketImpact": "...",
  "riskLevel": "Medium",
  "confidence": 85
}
```

### `POST /api/ingest`

Ingests new content, runs AI summarization, and stores in Supabase (when configured).

## Database Setup (Supabase)

1. Create a project at [supabase.com](https://supabase.com)
2. Open the SQL Editor
3. Run `supabase/schema.sql`
4. Add credentials to `.env.local`

## Authentication (Clerk)

1. Create an application at [clerk.com](https://clerk.com)
2. Add publishable and secret keys to `.env.local`
3. Clerk middleware is pre-configured for future protected routes

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Add environment variables from `.env.example`
4. Deploy

```bash
npm run build
```

### Environment Variables for Production

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Optional | Clerk public key |
| `CLERK_SECRET_KEY` | Optional | Clerk secret key |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Supabase anon key |
| `OPENAI_API_KEY` | Optional | OpenAI API key for live summarization |

## User Experience

Open the app → see a full-screen insight card → swipe up for the next insight. No dashboard, no menus — just swipe.

Each card shows:
- Category badge and risk level
- Headline
- AI summary (2 sentences)
- Farmer impact
- Market impact
- Confidence score
- Source attribution

## Phase 2 Roadmap

- Real commodity APIs (CBOT, ICE)
- Environment Canada weather integration
- USDA report ingestion
- Government agriculture feeds
- Real push notifications (Web Push API)
- Personalized feed based on crops and region

## Phase 3 Roadmap

- Voice narration of insights
- AI farm advisor chat
- AI crop recommendations
- Farm profitability predictions

## License

MIT
