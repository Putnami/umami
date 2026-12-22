/* eslint-disable no-console */
// Starts the production executable `putnami-build` writes (was `node server.js`, Next's
// standalone server). It runs from the project folder, where it finds its static files.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const executable = path.resolve('dist', `serve.bundled-${process.platform}-${process.arch}`);

if (!existsSync(executable)) {
  console.error(`${executable} not found: run "pnpm build" first.`);
  process.exit(1);
}

const child = spawn(executable, process.argv.slice(2), {
  stdio: 'inherit',
  env: { NODE_ENV: 'production', ...process.env },
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}

child.on('exit', code => process.exit(code ?? 0));
