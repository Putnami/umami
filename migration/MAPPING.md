# Mapping

Each Next.js construct met in Umami, its Putnami counterpart, and how it was handled:
**plan/migrate** (handled by `putnami next plan` / `putnami next migrate`), **manual fix**
(the tool handled it, with a fix by hand), or **not covered** (done by hand).

## M0: The oracle
- Suites: `tests/api` (Playwright request-only, 279 tests, plus `oracle-http.spec.ts`, 11 tests)
  and `tests/e2e` (Playwright browser, 39 tests, plus `oracle-pages.spec.ts`, 8 tests).
- Runner: `SERVER_CMD='<serve on $PORT>' migration/oracle.sh all`.
- On Next.js (`next start`): 290 passed, 47 passed.
- Added: `oracle-http.spec.ts` pins the HTTP surface Next.js provides around the route
  handlers (redirects of `next.config.ts`, CORS/cache/CSP headers, tracker and recorder script
  headers, `/telemetry.js` rewrite, static files, page routes answering HTML, 404s, `/p` and
  `/q` collection shortcuts). `oracle-pages.spec.ts` pins page behavior in a browser (root
  redirect, document titles from nested metadata templates, redirects, dynamic segments,
  not-found page, public share page).
- Auth/login, `/api/send`, reports, stats and shares at the API level were already covered by
  `tests/api` (auth, collection, reports, analytics, shares specs).

## M1: The repository root → a Putnami workspace with the app in `apps/umami`
- Tool: `putnami init --from next --mode delegate --apply` (after moving `tests/e2e` to `e2e`).
- Handled by the tool: the move of the app and its configs, the root `package.json` delegating
  scripts, `pnpm-workspace.yaml` (already `**`), the workspace files, the skill.
- Manual fixes: see F3, F4 and F5 (suite location, API suite config, paths to `packages/`,
  shared Biome config). Oracle after the move on `next start`: 290 passed, 47 passed.

## M2: `src/app/**/route.ts` (163 handlers) → endpoints under `src/api/` and `src/routes/`
- Tool: `putnami next migrate <file> --to apps/web --apply`, run once per route in a loop
  (8 minutes for 163 routes). Handled by the tool: the move of each handler with its
  `contract.generated.ts`, `schema.ts` and `route.test.ts`; the `handleGET` + `endpoint()`
  wrapper; `params` as a promise; `NextResponse` → `Response`; dropping `dynamic`; copying
  every shared module the routes import (lib, queries, permissions, generated Prisma client);
  adding 11 packages to `apps/web/package.json`; rewriting named imports of a moved route.
- Manual fixes: lazy Prisma client (F8), namespace and dynamic imports of moved routes (F9),
  static imports for the bundler (F10), a cast in `cors.ts`.
- Not covered: `/.well-known/vercel/flags` (a hidden directory, "No counterpart"; the Vercel
  toolbar's flag endpoint, left on Next.js).
- Oracle (production executable + bridge to `next start` for pages): 290 passed, 47 passed.

## M3: `next.config.ts` `headers`, `redirects`, `rewrites` → `src/lib/next-config.ts`
- Tool: `putnami next plan` names the counterpart of each key; the code is by hand (not
  covered by `migrate`): a header middleware applying the rules on the way out, a redirect
  middleware (307, query kept), and `http().rewrite()` for the internal rewrites
  (`/api/reports/*` → `/compat/...`, `/telemetry.js`, `/teams/:id/*`, `COLLECT_API_ENDPOINT`,
  `API_URL`, `TRACKER_SCRIPT_NAME`). The external rewrites (`TRACKER_SCRIPT_URL`, cloud mode)
  are not ported: they proxy another origin.
- Trap: Putnami's own security headers (`X-Content-Type-Options`, its CSP) are set before the
  middleware runs, so the app's CSP overrides the framework's on the way out.

## M4: The move itself → `src/lib/next-bridge.ts` + `migration/serve-putnami.sh`
- From the skill (`oracle.md#during-the-move`), copied as given; worked unchanged. The runner
  starts `next start` on `$PORT+1000` and the Putnami executable on `$PORT`.

## M5: Pages (`page.tsx`, 62) → `page().render()` pages
- Tool: `putnami next migrate` (loop over the plan's entries): moves each page and copies the
  ~600 shared modules they import (components, hooks, stores, i18n); wraps `page().render()`;
  `params` → `useParams()`.
- Manual fix (scripted): `metadata.title` → `withTitle('<title> | <layout templates> | Umami')`,
  a wrapper rendering `<Title>` (57 pages); dropping `export const dynamic`.
- Manual fix (by hand): five pages reading the server get a `loader.ts` (links and pixels check
  the entity exists, the test console reads `ENABLE_TEST_CONSOLE`, `boards/create` redirects
  through `redirect()` in the loader); login, logout and two-factor read `DISABLE_LOGIN` /
  `CLOUD_MODE` in a loader instead of the render (a server variable throws in the browser).
- Not covered: the `@modal` parallel slot and its two intercepting routes ("No counterpart"):
  session and replay links open the full page; the session modal driven by `?session=` is
  unaffected.

## M6: Layouts (6) → `layout().render()` with `<Outlet />`
- Not covered by the tool (copied as they were). By hand: the root layout renders
  `<Title>`, `<HeaderLink>` and `<Meta>` in place of `<head>`, reads `getConfig()` and the flags in
  `layout.loader.ts`; `websites/[websiteId]` checks the website in `layout.loader.ts`;
  `share/[slug]` reads `useParams()`; `admin` and `settings` keep their `cloudMode` check.

## M7: `next/navigation`, `next/link`, `next/script`, `next-intl`
- `next/navigation` (21 files) → `src/lib/navigation.ts` (`useRouter`, `usePathname`,
  `useSearchParams`, `useParams`, `notFound`) over `useNavigate`, `useLocation`, `useRevalidator`
  of `@putnami/web`; imports rewritten by script.
- `next/link` → `components/common/Link.tsx` keeps the Next.js props (`href`, boolean
  `prefetch`, `scroll`) over `Link` of `@putnami/web` (`to`); external targets stay `<a>`.
- `next/script` → `Script` of `@putnami/web` (rewritten by `migrate`).
- `next-intl` → `use-intl`, the library it wraps (`IntlProvider`, `useTranslations`); imports
  rewritten by script.

## M8: `next/font/google`, `flags/next`, `next.config` `env`, `public/`
- `Inter` → `src/app/fonts.css`: the `@font-face` rules and the woff2 files next/font had
  downloaded, beside the stylesheet; `--font-inter` keeps the CSS that reads it.
- `flags/next` (`evaluate`, Vercel Flags Explorer overrides) → each flag evaluated with its
  default as fallback (no flag is declared today); `FlagValues` script of `flags/react` dropped.
- `env` of next.config → `putnami.react.public` in `conf/.env.yaml` (literals: a build value).
- `public/` → `apps/web/public`, `staticFiles()`; the tracker and recorder rollup outputs, the
  intl downloads and the OpenAPI generator now write there.
- The OpenAPI generator (`scripts/generate-openapi.ts`, `src/openapi/*`) moved to `apps/web`
  with the route handlers it reads (`src/api` instead of `src/app/api`), run with Bun; the
  generated spec is identical but for the `x-umami-source` paths and is served at
  `/openapi.json` as before.

## M9: Finish: the Next.js app is gone
- Deleted from `apps/umami`: `next.config.ts`, `src/app/` (what was left: the `@modal` slot, the
  `/.well-known/vercel/flags` route, the copies of the layouts), every shared module the
  project holds a copy of (`components`, `lib`, `queries`, `permissions`, `store`, `i18n`,
  `assets`, `types`, `openapi`), `instrumentation.ts` (its secret check runs in `serve.ts`),
  `scripts/start-env.js` (it started `next start`). `next`, `next-intl`, `flags` and
  `@netlify/plugin-nextjs` left the manifests; `putnami extensions remove @putnami/next`.
- Kept in `apps/umami`, unchanged but for paths: the tracker and recorder (rollup, Vitest), the
  Prisma schema and migrations (one more `generator` writes the project's client), the
  database, geo and seed scripts, the API suite of the oracle, the Docker files. It is a pnpm
  member, not a Putnami project; its `build` runs the tracker, recorder, geo, database and
  OpenAPI steps, then `putnami build --projects web --types --compile`.
- The components library build (`tsup`, `src/index.ts`, `package.components.json`) moved to
  `apps/web` with the components.
- `putnami lint,test,build --impacted` passes; the oracle passes three times in a row against
  the production executable.

## Tally

| Construct | Files | Handled by |
|---|---|---|
| Adoption of the repository (M1) | whole app | `init --from next`, manual fix (suite location, paths to `packages/`) |
| Route handlers `route.ts` (M2) | 163 | `migrate`, manual fix (lazy Prisma client, namespace/dynamic imports, bundler order) |
| Route segment config (`dynamic`) | 4 | `migrate` |
| `NextResponse`, `next/server` in handlers | 3 | `migrate` |
| Route in a hidden directory (`/.well-known/vercel/flags`) | 1 | not covered (listed as "No counterpart"; dropped) |
| `next.config` `headers`, `redirects`, `rewrites` (M3) | 1 | not covered (the plan names the counterpart) |
| Bridge during the move (M4) | — | not covered (snippet from the skill) |
| Pages (M5) | 62 | `migrate`, manual fix (titles, five server pages, three server env reads) |
| `metadata.title` and layout title templates | 63 | not covered (listed) |
| Layouts (M6) | 6 | not covered (copied as they were) |
| `error.tsx`, `not-found.tsx` | 2 | `migrate` for `not-found.tsx`; `error.tsx` by hand |
| Parallel `@modal` slot, intercepting routes | 3 | not covered ("No counterpart"; dropped) |
| `next/navigation` (M7) | 21 | not covered (listed) |
| `next/link` | 1 | `migrate` (import), manual fix (`href` → `to`, boolean `prefetch`) |
| `next/script` | 2 | `migrate` |
| `next-intl` | 15 | not covered |
| `next/font/google` (M8) | 1 | not covered (listed) |
| `next/headers`, `connection()` in the root layout | 1 | not covered (listed) |
| `flags/next`, `flags/react` | 2 | not covered |
| `env` of next.config | 9 values | not covered (the plan lists the names) |
| `public/` | 1 folder | not covered (listed) |
| `instrumentation.ts` | 1 | not covered (listed) |
| `/teams/:teamId/*` page rewrite | 55 pages | not covered (no rewrite reaches the page router, F16) |
| Unit tests beside moved and copied modules | 192 | partly: `migrate` moved 67 with their routes and pages; 125 moved by hand |
| Removing the extension (M9) | — | `putnami extensions remove @putnami/next` |

24 constructs: 5 handled by the tools as they are (segment config, `NextResponse`,
`not-found.tsx`, `next/script`, the extension removal), 5 after a manual fix (adoption, route
handlers, pages, `next/link`, unit tests), 14 not covered.
