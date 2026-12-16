# Test Your Reaction!

A reaction game I made in 2020, rebuilt with five modes (mouse, keyboard and touch), a global
leaderboard and a much better look. The brief it was built from is in [PROMPT.md](PROMPT.md).
The original is still playable at [`/classic/original-2020.html`](public/classic/original-2020.html).

- `public/`: the game (plain HTML/CSS/JS, no build step)
- `src/worker.js`: the `/api/scores` leaderboard API (Cloudflare Worker)
- `schema.sql`: the single D1 table

## Run locally

```bash
npm install
npm run db:local   # create the local leaderboard table (once)
npm run dev        # http://localhost:8787
```

## Deploy to Cloudflare

```bash
npx cf auth login
npx cf d1 create --name reaction   # paste the printed id into cloudflare.config.ts and package.json
npm run db:remote
npm run deploy
```
