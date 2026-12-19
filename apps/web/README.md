# Umami web application

The Umami server and dashboard, as a Putnami TypeScript project (`@putnami/application` and
`@putnami/web`), migrated from Next.js. See `migration/` at the repository root.

- `src/api/**/route.ts`: the API route handlers, served under `/api`; `src/routes/`: the
  handlers served at the root (`/p/:slug`, `/q/:slug`, `/mcp`).
- `src/app/`: pages and layouts; `src/lib/main/`, `src/lib/share/`, ...: their components.
- `src/lib/server/next-config.ts`: the headers, redirects and rewrites of the former
  `next.config.ts`.
- `public/`: static files; the tracker and recorder builds (rollup) write there.

## Commands

```bash
pnpm run build:assets                 # Prisma client, tracker, recorder, OpenAPI, packages
putnami serve --projects web          # serve in development
putnami lint,test,build --projects web
putnami build --projects web --types --compile   # production executable
```

The oracle of the migration (`tests/api`, `tests/e2e`) runs against a running server:
`../../migration/run-oracle.sh`.
