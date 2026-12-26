// Load phone-control.js in Node: stub the native host, including Remote.
import {dirname, resolve as resolvePath} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const react = pathToFileURL(resolvePath(here, '../../ps5-react/node_modules/react/index.js')).href;

const core = `data:text/javascript,${encodeURIComponent(`
  const files = new Map();
  export const FileSystem = {
    dataDir: "/data",
    exists: (path) => files.has(path),
    readFile: (path) => files.get(path) ?? "{}",
    mkdir: () => {},
    writeFile: (path, text) => { files.set(path, String(text)); },
    rename: (from, to) => { files.set(to, files.get(from) ?? ""); files.delete(from); },
  };
  export const Http = {};
  export const Image = {warm: () => {}};
  export const DeviceInfo = {get: () => ({firmware: "13.200.000"})};
  export const Platform = {OS: "macos"};
  export const Archives = {};
  export const BrowserCapture = {};
  export const DownloadFormats = {};
  export const Downloads = {};
  export const Linking = {};
  export const Notifications = {};
  export const Packages = {};
  export const Power = {};
  export const Remote = {
    started: 0,
    stopped: 0,
    start() {
      this.started += 1;
      return {url: "http://192.168.1.9:41234/abc/", token: "abc"};
    },
    publish() {},
    poll() { return []; },
    stop() { this.stopped += 1; },
  };
`)}`;

export async function resolve(specifier, context, nextResolve) {
  if (specifier === '@ps5-react/core') return {url: core, shortCircuit: true};
  if (specifier === 'react') return {url: react, shortCircuit: true};
  return nextResolve(specifier, context);
}
