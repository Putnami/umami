# Mapping: Next.js constructs met in Umami, and their Putnami counterparts

Coverage column: **plan/migrate** (the tooling did it), **manual fix** (the tooling did
it, then it needed a hand edit), **not covered** (done by hand, or left).

| # | Next.js construct | Putnami counterpart | Files | Coverage |
|---|---|---|---|---|
| M1 | Adopting the app (`next.config.ts`, scripts, layout of the repository) | `putnami init --from next`: app moved to `apps/umami`, suites kept at the root | whole repository | plan/migrate, manual fix (Biome root, F5) |
| M2 | Route handlers `src/app/api/**/route.ts` returning `Response` | `endpoint().handle(ctx => handleX(ctx.req, ...))` in `src/api/**/route.ts`, `api({ prefix: '/api' })` | 150 | plan/migrate |
| M3 | Route handlers outside `/api` (`/p/[slug]`, `/q/[slug]`, `/mcp`, `/compat/api/**`) | `src/routes/**/route.ts`, `api({ scanPath: 'routes' })` | 13 | plan/migrate |
| M4 | Route params as a promise (`{ params }: { params: Promise<...> }`) | `{ params: Promise.resolve(ctx.params) }` passed by the endpoint | ~110 | plan/migrate |
| M5 | Route segment config (`export const dynamic`) | dropped | 4 | plan/migrate |
| M6 | Route handlers importing other route handlers (`/p` and `/q` call `/api/send`'s `POST`; MCP dispatch calls ~40 handlers) | `import { handlePOST as POST }` from the moved file | 3 modules | plan/migrate |
| M7 | Route under a hidden directory (`.well-known/vercel/flags`, the Vercel Flags Explorer) | none: listed under "No counterpart"; dropped with the Flags SDK (M17) | 1 | not covered (dropped) |
| M8 | `next.config.ts` `headers()` (CORS on `/api/*`, CSP and DNS prefetch on every path, tracker script caching) | an `http()` middleware setting them on `next()`'s answer (`src/lib/next-config.ts`); Putnami's own security headers off | 1 | plan lists it; middleware by hand |
| M9 | `next.config.ts` `redirects()` (6 rules, 307) | an `http()` middleware answering `HttpResponse.redirect(..., 307)` | 1 | plan lists it; middleware by hand |
| M10 | `next.config.ts` `rewrites()` (`/teams/:id/*`, `/telemetry.js`, legacy `/api/reports`, env-driven tracker names and collect endpoint) | `http().rewrite((req, path) => target)` | 1 | plan lists it; function by hand |
| M11 | `next.config.ts` `env` (values inlined in the client bundle) | `putnami.react.public` in `conf/.env.yaml`, literals | 9 values, ~20 modules | plan lists it; values by hand (no build-time env) |
| M12 | `next.config.ts` `basePath`, `output: 'standalone'`, `typescript.ignoreBuildErrors`, `experimental` | dropped; the relaxed type flags carried into the project's tsconfig | 1 | plan lists `basePath`; tsconfig by hand (F8) |
| M13 | Server code creating clients at module load (Prisma) | client created on first use (a `Proxy` in `src/lib/prisma.ts`) | 1 | plan names it; fix by hand |
| M14 | No body limit, no origin check in Next.js route handlers | `http({ maxBodySizeBytes: 0, originGuard: false })` | 1 | not covered (F9) |
| M15 | Root layout rendering `<html>`, `<head>` links and metas, `generateMetadata` title template | `layout().render()` with `<Title>`, `<Meta>`, `<Favicon>`, links added with `documentHelper()`; server reads in `layout.loader.ts` | 1 | migrate copies it and lists the steps; rewritten by hand |
| M16 | `next/font/google` (`Inter`, CSS variable `--font-inter`) | dropped: the stack falls back to `sans-serif` | 1 | plan lists it; dropped |
| M17 | Vercel Flags SDK (`flags/next` `evaluate`, `flags/react` `FlagValues`) | no flag is declared: `getFlagValues()` returns the defaults; the Explorer script and route dropped | 3 | not covered (dropped) |
