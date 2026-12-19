/**
 * Next.js inlined the `env` block of next.config.ts into the client bundle as
 * `process.env.<name>`. The Putnami client bundle replaces only NODE_ENV, and modules read these
 * names at load time, so the root layout renders this classic inline script, which runs while
 * the page is parsed, before the deferred client modules: it defines `process.env` in the
 * browser with those values. Other names stay undefined, as in Next.js.
 */
export function clientEnvScript(env: Record<string, string>) {
  const values = JSON.stringify({ ...env, NODE_ENV: process.env.NODE_ENV ?? 'production' });
  return `window.process=window.process||{};window.process.env=Object.assign(window.process.env||{},${values.replace(/</g, '\\u003c')});`;
}
