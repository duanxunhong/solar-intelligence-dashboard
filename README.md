# Solar Intelligence Dashboard

A full-stack Next.js dashboard for solar marketers to discover market signals, news opportunities, TikTok content ideas, and competitor moves.

## Run

```powershell
npm.cmd install
npm.cmd run dev -- --hostname 0.0.0.0 --port 3001
```

Open `http://localhost:3001`.

## Environment

Create `.env.local` from `.env.example`:

```env
OPENAI_API_KEY=
NEWS_API_KEY=
SOLAR_RSS_FEEDS=https://www.pv-magazine.com/feed/,https://www.energy-storage.news/feed/
```

The app works with mock data when keys are missing.

## API Routes

- `GET /api/news` returns top market news from News API, RSS feeds, or mock fallback.
- `GET /api/opportunities` returns top opportunities and TikTok ideas.
- `GET /api/competitors` returns monitored competitor data.
- `GET /api/integrations/status` returns configured integration status.
- `POST /api/ai/summarize` summarizes and scores an article when `OPENAI_API_KEY` is configured.
