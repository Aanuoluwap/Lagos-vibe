# Lagos Vibe

A playful "commuter vibe check" for Lagos roads — Third Mainland Bridge, Lekki-Epe Expressway, Ikorodu Road, Agege Motor Road and Eko Bridge. Pick a route and the app returns a traffic score, a Lagos-flavoured message and advice, and a sample of commuter posts.

> **Note:** traffic scores and posts are simulated (`app/api/traffic/route.ts`), and the page says so. The app does not use live traffic data yet.

## How it works

- `app/page.tsx` — route picker and results UI
- `app/api/traffic/route.ts` — API route that returns a simulated traffic score and posts
- `lib/lagos-vibe-engine.ts` — maps each route and traffic level to a message, advice and emoji

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Run the checks with `npm test`, `npm run lint` and `npm run typecheck`.

Built with Next.js, TypeScript and Tailwind CSS.
