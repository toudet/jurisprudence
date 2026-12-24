import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const cases = JSON.parse(await readFile(new URL('arrets.json', root), 'utf8'));
if (!Array.isArray(cases) || cases.length !== 366) {
  throw new Error('arrets.json must contain the complete 366-case calendar.');
}

await writeFile(new URL('data.js', root), `window.ARRETS = ${JSON.stringify(cases, null, 2)};\n`);
