/// <reference types="node" />
// Oracle runner for the browser suite (tests/e2e): the project's own config, pointed at the
// Chromium binary preinstalled in this environment when PW_CHROMIUM_PATH is set.
import base from '../playwright.config';

const executablePath = process.env.PW_CHROMIUM_PATH;

export default {
  ...base,
  testDir: '../tests/e2e',
  use: {
    ...base.use,
    ...(executablePath ? { launchOptions: { executablePath } } : {}),
  },
};
