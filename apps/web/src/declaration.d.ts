declare module '*.css';
declare module '*.svg';
declare module '*.json';
declare module 'bcryptjs';
declare module 'chartjs-adapter-date-fns';
declare module 'date-fns-tz';
declare module 'debug';
declare module 'jsonwebtoken';
declare module 'md5';
declare module 'papaparse';
declare module 'prettier';
declare module 'react-simple-maps';
declare module 'semver';
declare module 'tsup';
declare module 'uuid';
declare module '@umami/esbuild-plugin-css-modules';

// The tracker's window.umami; its full types are in apps/umami/src/tracker/index.d.ts, which the
// tracker build (rollup) generates beside the tracker.
interface Window {
  umami: any;
}
