import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const cases = JSON.parse(await readFile(new URL('../arrets.json', import.meta.url), 'utf8'));
const fallbackContext = { window: {} };
vm.runInNewContext(await readFile(new URL('../data.js', import.meta.url), 'utf8'), fallbackContext);
const fallback = JSON.parse(JSON.stringify(fallbackContext.window.ARRETS));

async function runLoader({ remoteCases, native = true }) {
  const scripts = [];
  const requests = [];
  const warnings = [];
  const window = {
    ARRETS: fallback,
    JurisprudenceNative: { isNative: native },
    indexedDB: null
  };
  const document = {
    baseURI: 'https://toudet.github.io/jurisprudence/',
    createElement() { return {}; },
    body: {
      appendChild(script) {
        scripts.push(script.src);
        script.onload();
      }
    }
  };
  const context = {
    window,
    document,
    URL,
    AbortController,
    setTimeout,
    clearTimeout,
    fetch: async (url) => {
      requests.push(String(url));
      if (!remoteCases) throw new Error('offline');
      return {
        ok: true,
        headers: { get: () => null },
        text: async () => JSON.stringify(remoteCases)
      };
    },
    console: {
      warn(...args) { warnings.push(args); },
      error(...args) { throw args[1] || new Error(String(args[0])); }
    }
  };
  vm.runInNewContext(await readFile(new URL('../data-loader.js', import.meta.url), 'utf8'), context);
  await new Promise((resolve) => setImmediate(resolve));
  return { window, scripts, requests, warnings };
}

test('canonical and bundled datasets contain the same 366 dated cases', () => {
  assert.deepEqual(fallback, cases);
  assert.equal(cases.length, 366);
  assert.equal(new Set(cases.map((item) => item.id)).size, 366);
  assert.equal(new Set(cases.map((item) => item.dateISO.slice(5))).size, 366);
  assert.ok(cases.every((item) => item.quiz && item.source));
});

test('remote content is validated before use and only local scripts are loaded', async () => {
  const remote = structuredClone(cases);
  remote[0].titre = 'Contenu mis à jour';
  const result = await runLoader({ remoteCases: remote });

  assert.equal(result.window.ARRETS[0].titre, 'Contenu mis à jour');
  assert.equal(result.requests.length, 1);
  assert.match(result.requests[0], /^https:\/\/toudet\.github\.io\/jurisprudence\/arrets\.json\?v=/);
  assert.deepEqual(result.scripts, ['curriculum.js?v=23', 'app.js?v=25']);
});

test('invalid remote content falls back to the bundled dataset', async () => {
  const invalid = cases.slice(0, -1);
  const result = await runLoader({ remoteCases: invalid });

  assert.deepEqual(result.window.ARRETS, fallback);
  assert.equal(result.scripts.length, 2);
  assert.equal(result.warnings.length, 1);
});

test('an outdated deployment with different case IDs cannot replace the embedded corpus', async () => {
  const outdated = structuredClone(cases);
  outdated[0].id = 'legacy-id-from-old-deployment';
  const result = await runLoader({ remoteCases: outdated });

  assert.deepEqual(result.window.ARRETS, fallback);
  assert.equal(result.scripts.length, 2);
  assert.equal(result.warnings.length, 1);
});

test('a remote corpus must preserve the complete embedded decision dates', async () => {
  const incoherent = structuredClone(cases);
  const year = Number(incoherent[0].dateISO.slice(0, 4));
  incoherent[0].dateISO = String(year + 4) + incoherent[0].dateISO.slice(4);
  const result = await runLoader({ remoteCases: incoherent });

  assert.deepEqual(result.window.ARRETS, fallback);
  assert.equal(result.warnings.length, 1);
});

test('network failure falls back to the bundled dataset', async () => {
  const result = await runLoader({ remoteCases: null });

  assert.deepEqual(result.window.ARRETS, fallback);
  assert.equal(result.scripts.length, 2);
  assert.equal(result.warnings.length, 1);
});

test('the schema validator rejects invalid hosts, dates, and duplicate IDs', async () => {
  const result = await runLoader({ remoteCases: null });
  const validate = result.window.JurisprudenceDataValidation.isValid;

  assert.equal(validate(cases), true);

  const invalidHost = structuredClone(cases);
  invalidHost[0].source.url = 'https://example.org/not-a-court';
  assert.equal(validate(invalidHost), false);

  const invalidDate = structuredClone(cases);
  invalidDate[0].dateISO = '2025-02-30';
  assert.equal(validate(invalidDate), false);

  const duplicateId = structuredClone(cases);
  duplicateId[1].id = duplicateId[0].id;
  assert.equal(validate(duplicateId), false);

  const credentialedSource = structuredClone(cases);
  credentialedSource[0].source.url = 'https://user:pass@www.legifrance.gouv.fr/decision';
  assert.equal(validate(credentialedSource), false);

  const nonstandardPort = structuredClone(cases);
  nonstandardPort[0].source.url = 'https://www.legifrance.gouv.fr:8443/decision';
  assert.equal(validate(nonstandardPort), false);
});
