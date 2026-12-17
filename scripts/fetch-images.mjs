#!/usr/bin/env node
/**
 * One-time helper: looks up every title in data.js on TMDB and saves the
 * poster/backdrop *paths* (e.g. "/abc123.jpg") back into data.js.
 *
 * Your API key is read from the environment (or a local, git-ignored .env file).
 * It is NEVER written into data.js or index.html.
 *
 * Usage (Node 18 or newer):
 *   TMDB_API_KEY=your_key_here node scripts/fetch-images.mjs          (Mac/Linux)
 *   $env:TMDB_API_KEY="your_key_here"; node scripts/fetch-images.mjs  (Windows PowerShell)
 *   or put TMDB_API_KEY=your_key_here in a file called .env, then: node scripts/fetch-images.mjs
 *
 * Options:
 *   --force   re-fetch titles that already have images
 *   --dry     print what would happen, don't write data.js
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = join(root, 'data.js');
const FORCE = process.argv.includes('--force');
const DRY = process.argv.includes('--dry');

/* ---------- 1. Get the key (never hard-code it) ---------- */
function loadKey() {
  if (process.env.TMDB_API_KEY) return process.env.TMDB_API_KEY.trim();
  const envFile = join(root, '.env');
  if (existsSync(envFile)) {
    for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*TMDB_API_KEY\s*=\s*(.+?)\s*$/);
      if (m) return m[1].replace(/^["']|["']$/g, '');
    }
  }
  return null;
}
const KEY = loadKey();
if (!KEY) {
  console.error('No TMDB_API_KEY found. Set it as an environment variable or in a .env file (see the comment at the top of this script).');
  process.exit(1);
}
// A v4 "Read Access Token" is a long JWT; a v3 key is 32 characters.
const isV4Token = KEY.startsWith('eyJ');

/* ---------- 2. Load data.js ---------- */
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(readFileSync(dataPath, 'utf8'), sandbox);
const data = sandbox.window.MCU_DATA;
if (!data || !Array.isArray(data.titles)) {
  console.error('Could not read window.MCU_DATA from data.js');
  process.exit(1);
}

/* ---------- 3. Small TMDB helper ---------- */
const API = 'https://api.themoviedb.org/3';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function tmdb(path, params = {}) {
  const url = new URL(API + path);
  for (const [k, v] of Object.entries(params)) if (v != null) url.searchParams.set(k, v);
  const headers = { accept: 'application/json' };
  if (isV4Token) headers.Authorization = `Bearer ${KEY}`;
  else url.searchParams.set('api_key', KEY);
  const res = await fetch(url, { headers });
  if (res.status === 429) { await sleep(1500); return tmdb(path, params); } // rate limited: wait and retry
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${path}`);
  return res.json();
}

const cache = new Map(); // remember lookups so 3 seasons of Loki cost 1 search
async function findShow(kind, query, year) {
  const key = `${kind}|${query}|${year}`;
  if (cache.has(key)) return cache.get(key);
  const yearParam = kind === 'movie' ? 'primary_release_year' : 'first_air_date_year';
  let search = await tmdb(`/search/${kind}`, { query, [yearParam]: year, include_adult: 'false' });
  if (!search.results?.length) search = await tmdb(`/search/${kind}`, { query }); // retry without year
  const hit = search.results?.[0] || null;
  const detail = hit ? await tmdb(`/${kind}/${hit.id}`) : null;
  const out = { hit, detail };
  cache.set(key, out);
  await sleep(120);
  return out;
}

/* ---------- 4. Walk the titles ---------- */
const problems = [];
let updated = 0;

for (const t of data.titles) {
  t.tmdb = t.tmdb || {};
  const m = t.tmdb;
  if (!FORCE && m.id && m.poster) continue;

  const kind = m.kind || (t.type === 'movie' ? 'movie' : 'tv');
  const query = m.q || t.title;
  const year = m.y || Number(t.date.slice(0, 4));

  try {
    const { hit, detail } = await findShow(kind, query, year);
    if (!hit) { problems.push(`NOT FOUND   ${t.title} (${year})`); continue; }

    m.id = hit.id;
    m.kind = kind;
    m.poster = detail.poster_path || null;
    m.backdrop = detail.backdrop_path || null;

    // Series seasons: try that season's own poster.
    if (kind === 'tv' && t.season) {
      try {
        const season = await tmdb(`/tv/${hit.id}/season/${t.season}`);
        if (season.poster_path) m.poster = season.poster_path;
        const ours = t.date.slice(0, 7), theirs = (season.air_date || '').slice(0, 7);
        if (theirs && ours !== theirs) problems.push(`DATE DIFFERS ${t.title} S${t.season}: data.js ${t.date} vs TMDB ${season.air_date}`);
      } catch { /* season not on TMDB yet (upcoming); keep series poster */ }
    } else {
      const theirs = detail.release_date || detail.first_air_date || '';
      if (theirs && theirs.slice(0, 7) !== t.date.slice(0, 7)) {
        problems.push(`DATE DIFFERS ${t.title}: data.js ${t.date} vs TMDB ${theirs}`);
      }
    }

    const matchedName = detail.title || detail.name;
    console.log(`✔ ${t.title}${t.season ? ' S' + t.season : ''}  →  "${matchedName}" (TMDB ${hit.id})${m.poster ? '' : '  [no poster]'}`);
    if (!m.poster) problems.push(`NO POSTER   ${t.title}`);
    updated++;
  } catch (err) {
    problems.push(`ERROR       ${t.title}: ${err.message}`);
  }
  await sleep(120);
}

/* ---------- 5. Write data.js back (readable: one title per line) ---------- */
const header = readFileSync(dataPath, 'utf8').split('window.MCU_DATA')[0];
const j = (v) => JSON.stringify(v);
const body =
  `window.MCU_DATA = {\n` +
  `  "meta": ${j(data.meta)},\n` +
  `  "sagas": [\n${data.sagas.map((s) => '    ' + j(s)).join(',\n')}\n  ],\n` +
  `  "phases": [\n${data.phases.map((p) => '    ' + j(p)).join(',\n')}\n  ],\n` +
  `  "titles": [\n${data.titles.map((t) => '    ' + j(t)).join(',\n')}\n  ]\n` +
  `};\n`;

if (DRY) console.log('\n--dry: data.js not written.');
else { writeFileSync(dataPath, header + body); console.log(`\nSaved data.js (${updated} titles updated).`); }

if (problems.length) {
  console.log('\nPlease review:');
  problems.forEach((p) => console.log('  ! ' + p));
  console.log('\nTip: if a title matched the wrong thing, add  "tmdb": { "q": "better search text", "y": 2024 }  to it in data.js and run again with --force.');
}
