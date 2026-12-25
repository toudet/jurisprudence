import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const cases = JSON.parse(await readFile(new URL('../arrets.json', import.meta.url), 'utf8'));
const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const legacyIndex = await readFile(new URL('../jurisprudence-du-jour/index.html', import.meta.url), 'utf8');
const todayId = cases.find((item) => item.dateISO.slice(5) ===
  `${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`).id;
const progressKey = 'jurisprudence.progression.v2';
const legacyProgressKey = 'jurisprudence.progression';

class MemoryStorage {
  constructor(entries = {}) {
    this.values = new Map(Object.entries(entries));
    this.failGet = false;
    this.failSet = false;
    this.setCalls = 0;
  }

  getItem(key) {
    if (this.failGet) throw new Error('Storage read failed');
    return this.values.has(key) ? this.values.get(key) : null;
  }

  setItem(key, value) {
    this.setCalls += 1;
    if (this.failSet) throw new Error('Storage write failed');
    this.values.set(key, String(value));
  }
}

class FakeElement {
  constructor(document) {
    this.document = document;
    this.children = [];
    this.attributes = Object.create(null);
    this.listeners = Object.create(null);
    this.style = {
      width: '',
      setProperty() {},
      removeProperty() {}
    };
    this.hidden = false;
    this.disabled = false;
    this.value = '';
    this.className = '';
    this.download = '';
    this.href = '';
    this.files = [];
    this._textContent = '';
    this.classList = {
      add: (...names) => {
        const classes = new Set(this.className.split(/\s+/).filter(Boolean));
        names.forEach((name) => classes.add(name));
        this.className = [...classes].join(' ');
      },
      toggle: (name, force) => {
        const classes = new Set(this.className.split(/\s+/).filter(Boolean));
        const shouldAdd = force === undefined ? !classes.has(name) : force;
        if (shouldAdd) classes.add(name);
        else classes.delete(name);
        this.className = [...classes].join(' ');
      }
    };
  }

  set textContent(value) {
    this._textContent = String(value);
    this.children = [];
  }

  get textContent() {
    return this._textContent;
  }

  appendChild(child) {
    this.children.push(child);
    return child;
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
  }

  getAttribute(name) {
    return Object.hasOwn(this.attributes, name) ? this.attributes[name] : null;
  }

  removeAttribute(name) {
    delete this.attributes[name];
  }

  addEventListener(name, listener) {
    (this.listeners[name] ||= []).push(listener);
  }

  click() {
    for (const listener of this.listeners.click || []) listener.call(this, { target: this });
  }

  querySelector(selector) {
    const className = selector.startsWith('.') ? selector.slice(1) : '';
    for (const child of this.children) {
      if (child.className.split(/\s+/).includes(className)) return child;
      const nested = child.querySelector(selector);
      if (nested) return nested;
    }
    return null;
  }

  scrollIntoView() {}
}

function createApp({ storage = new MemoryStorage(), remaps = {}, confirm = true } = {}) {
  const elements = new Map();
  const allElements = [];
  const revisionChoices = ['maitrise', 'revoir', 'renforcer'].map((choice) => {
    const element = new FakeElement(null);
    element.setAttribute('data-revision-choice', choice);
    return element;
  });
  const document = {
    readyState: 'complete',
    hidden: true,
    documentElement: new FakeElement(null),
    body: new FakeElement(null),
    addEventListener() {},
    createElement() {
      const element = new FakeElement(document);
      allElements.push(element);
      return element;
    },
    getElementById(id) {
      if (!elements.has(id)) {
        const element = new FakeElement(document);
        element.id = id;
        elements.set(id, element);
        allElements.push(element);
      }
      return elements.get(id);
    },
    querySelectorAll(selector) {
      if (selector === '[data-revision-choice]') return revisionChoices;
      if (selector === '.lib-item') {
        return allElements.filter((element) => element.className.split(/\s+/).includes('lib-item'));
      }
      return [];
    },
    querySelector() {
      return null;
    }
  };
  const reload = { count: 0 };
  const window = {
    ARRETS: structuredClone(cases),
    ARRET_ID_REMAPS: remaps,
    document,
    confirm: () => confirm,
    location: { reload() { reload.count += 1; } },
    addEventListener() {},
    requestAnimationFrame(callback) { callback(); },
    matchMedia() { return { matches: false }; },
    innerHeight: 800
  };
  const urlApi = {
    createObjectURL() { return 'blob:test'; },
    revokeObjectURL() {}
  };
  const errors = [];
  const context = vm.createContext({
    window,
    document,
    localStorage: storage,
    navigator: {},
    URL: urlApi,
    Blob,
    Intl,
    Date,
    console: {
      error(...args) { errors.push(args); },
      warn() {},
      log() {}
    },
    setTimeout() { return 0; },
    setInterval() { return 0; },
    clearTimeout() {}
  });
  vm.runInContext(appSource, context);
  return { storage, elements, getElement: (id) => document.getElementById(id), revisionChoices, reload, errors };
}

function getElement(app, id) {
  return app.getElement(id);
}

function makeProgress(overrides = {}) {
  return {
    points: 30,
    serie: 2,
    meilleureSerie: 3,
    dernierJour: '2026-12-25',
    vus: [cases[0].id],
    quiz: { [cases[0].id]: true },
    revisions: { [cases[0].id]: 'revoir' },
    badges: ['premiere'],
    ...overrides
  };
}

function backup(progression) {
  return JSON.stringify({
    format: 'jurisprudence-du-jour-progression',
    version: 1,
    exportedAt: '2026-12-25T10:00:00.000Z',
    progression
  });
}

test('invalid stored JSON is preserved and reported instead of being reset', () => {
  const corrupt = '{"points":';
  const storage = new MemoryStorage({ [progressKey]: corrupt });
  const app = createApp({ storage });

  assert.equal(storage.getItem(progressKey), corrupt);
  assert.match(getElement(app, 'prog-status').textContent, /illisible|sauvegarde/i);
});

test('storage read and write failures are surfaced and never silently accepted', () => {
  const unreadable = new MemoryStorage();
  unreadable.failGet = true;
  const readApp = createApp({ storage: unreadable });
  assert.match(getElement(readApp, 'prog-status').textContent, /Impossible de lire/i);
  assert.equal(unreadable.setCalls, 0);

  const unwritable = new MemoryStorage();
  unwritable.failSet = true;
  const writeApp = createApp({ storage: unwritable });
  assert.match(getElement(writeApp, 'prog-status').textContent, /Impossible d’enregistrer/i);
});

test('progress export/import round-trips, while invalid backups and cancelled replacement are rejected', () => {
  const storage = new MemoryStorage();
  const app = createApp({ storage });

  getElement(app, 'progress-export').click();
  const exported = JSON.parse(getElement(app, 'progress-import-text').value);
  assert.equal(exported.format, 'jurisprudence-du-jour-progression');
  assert.equal(exported.version, 1);
  assert.ok(Array.isArray(exported.progression.vus));

  getElement(app, 'progress-import-text').value = JSON.stringify(exported);
  getElement(app, 'progress-import-text-button').click();
  assert.deepEqual(JSON.parse(storage.getItem(progressKey)), exported.progression);
  assert.equal(app.reload.count, 1);

  const beforeInvalidImport = storage.getItem(progressKey);
  const invalidBackups = [
    backup(makeProgress({ extra: 'unsupported' })),
    backup(makeProgress({ vus: ['unknown-case-id'] })),
    backup(makeProgress({ quiz: { [cases[0].id]: false } })),
    backup(makeProgress({ revisions: { [cases[0].id]: 'invalid' } })),
    backup(makeProgress({ dernierJour: '2026-02-30' })),
    JSON.stringify({ format: 'jurisprudence-du-jour-progression', version: 2, progression: makeProgress() })
  ];
  for (const invalid of invalidBackups) {
    getElement(app, 'progress-import-text').value = invalid;
    getElement(app, 'progress-import-text-button').click();
    assert.equal(storage.getItem(progressKey), beforeInvalidImport);
  }
  assert.equal(app.reload.count, 1);

  const cancelledStorage = new MemoryStorage();
  const previous = backup(makeProgress({ points: 77 }));
  cancelledStorage.setItem(progressKey, JSON.stringify(makeProgress({ points: 12 })));
  const cancelledApp = createApp({ storage: cancelledStorage, confirm: false });
  const stateBeforeCancelledImport = cancelledStorage.getItem(progressKey);
  getElement(cancelledApp, 'progress-import-text').value = previous;
  getElement(cancelledApp, 'progress-import-text-button').click();
  assert.equal(cancelledStorage.getItem(progressKey), stateBeforeCancelledImport);
  assert.equal(cancelledApp.reload.count, 0);
});

test('renamed IDs migrate views, quiz results and revisions; invalid targets preserve the original data', () => {
  const oldId = 'legacy-case-id';
  const currentId = cases[0].id;
  const oldProgress = makeProgress({
    vus: [oldId, currentId, oldId],
    quiz: { [oldId]: true, [currentId]: true },
    revisions: { [oldId]: 'revoir', [currentId]: 'renforcer' }
  });
  const storage = new MemoryStorage({ [legacyProgressKey]: JSON.stringify(oldProgress) });
  const app = createApp({ storage, remaps: { [oldId]: currentId } });
  const migrated = JSON.parse(storage.getItem(progressKey));

  assert.equal(migrated.vus.filter((id) => id === currentId).length, 1);
  assert.ok(migrated.vus.includes(todayId));
  assert.equal(migrated.quiz[currentId], true);
  assert.equal(migrated.revisions[currentId], 'renforcer');
  assert.equal(storage.getItem(legacyProgressKey), JSON.stringify(oldProgress));

  const invalidRemapData = JSON.stringify(makeProgress({ vus: [oldId] }));
  const invalidRemapStorage = new MemoryStorage({ [progressKey]: invalidRemapData });
  const invalidRemapApp = createApp({
    storage: invalidRemapStorage,
    remaps: { [oldId]: 'missing-target-id' }
  });
  assert.equal(invalidRemapStorage.getItem(progressKey), invalidRemapData);
  assert.match(getElement(invalidRemapApp, 'prog-status').textContent, /migration.*invalide/i);
});

test('legacy pages are redirected and versioned storage prevents stale pages overwriting newer progress', () => {
  assert.match(legacyIndex, /http-equiv="refresh"[^>]*url=\.\.\/|location\.replace\('\.\.\/'\)/);
  assert.doesNotMatch(legacyIndex, /data-loader\.js/);

  const oldProgress = JSON.stringify(makeProgress({ points: 100, vus: cases.map((item) => item.id) }));
  const storage = new MemoryStorage({ [legacyProgressKey]: oldProgress });
  const app = createApp({ storage });
  const migratedBeforeLegacyWrite = storage.getItem(progressKey);
  assert.equal(JSON.parse(migratedBeforeLegacyWrite).points, 100);

  storage.setItem(legacyProgressKey, JSON.stringify(makeProgress({ points: 1 })));
  assert.equal(storage.getItem(progressKey), migratedBeforeLegacyWrite);

  const staleTab = createApp({ storage });
  const latestProgress = JSON.stringify(makeProgress({ points: 500 }));
  storage.setItem(progressKey, latestProgress);
  app.revisionChoices[1].click();

  assert.equal(storage.getItem(progressKey), latestProgress);
  assert.match(getElement(app, 'prog-status').textContent, /autre version ou un autre onglet/i);
  assert.equal(getElement(staleTab, 'prog-status').textContent, '');
});
