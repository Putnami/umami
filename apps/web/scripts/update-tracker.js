/* eslint-disable no-console */
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';

const endPoint = process.env.COLLECT_API_ENDPOINT;

if (endPoint) {
  // public/ is the source; .gen/public/ is the copy the Putnami server serves.
  for (const name of ['public/script.js', '.gen/public/script.js']) {
    const file = path.resolve(process.cwd(), name);

    if (!fs.existsSync(file)) continue;

    const tracker = fs.readFileSync(file);

    fs.writeFileSync(file, tracker.toString().replace(/\/api\/send/g, endPoint));
  }

  console.log(`Updated tracker endpoint: ${endPoint}.`);
}
