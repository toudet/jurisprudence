import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

const root = new URL('../', import.meta.url);
const webDir = new URL('../www/', import.meta.url);
const webFiles = [
  'index.html',
  'styles.css',
  'data.js',
  'data-loader.js',
  'curriculum.js',
  'app.js',
  'arrets.json',
  'app.json',
  'icon.svg',
  'sw.js'
];

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });

for (const file of webFiles) {
  await cp(new URL(file, root), new URL(file, webDir));
}

const indexPath = new URL('index.html', webDir);
const index = await readFile(indexPath, 'utf8');
const marker = '  <!-- Capacitor bridge is inserted into the packaged app only. -->';
if (!index.includes(marker)) {
  throw new Error('The Capacitor bridge insertion marker is missing from index.html.');
}
await writeFile(indexPath, index.replace(marker, '  <script src="native-bridge.js"></script>'));

await build({
  entryPoints: [new URL('../src/native-bridge.js', import.meta.url).pathname],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['safari16.0'],
  outfile: new URL('native-bridge.js', webDir).pathname
});

console.log(`Web assets prepared in ${webDir.pathname}`);
