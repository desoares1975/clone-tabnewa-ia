# AGENTS.md

## Project

A minimal Next.js (App Router) site. Keep it as simple as possible, with the least
code that follows current Next.js practice. Don't add dependencies, config files or
tooling unless asked.

## Stack

- Next.js (App Router, Turbopack)
- React
- TypeScript
- Plain CSS (no Tailwind or CSS framework)
- Deployed on Vercel

## Commands

- `npm run dev`: dev server (http://localhost:3000)
- `npm run build`: production build
- `npm start`: serve the production build

## Conventions

- Next.js is pinned to an exact version at the user's request. Don't upgrade it
  without approval, even if `npm audit` reports advisories; report them instead.
- Styling goes in `app/globals.css`. Page content goes in `app/` route files.
- Use the user's exact wording for page content, including apparent typos in names.
  Point out possible typos, but correct them only when asked.
- Commit or push only when the user asks to.

## npm registry

The developer's global npm config points to a private registry that CI/Vercel can't
access. The project `.npmrc` forces `https://registry.npmjs.org/`. After any
`npm install`, check that every `resolved` URL in `package-lock.json` points to
`registry.npmjs.org` before committing.
