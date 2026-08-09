#!/usr/bin/env node
/* migrate-ledger.js — bring an older ledger onto The Atelier's baseline.
 *
 *   node tools/migrate-ledger.js <repo-root> [--write]
 *
 * Reads the repo's existing ledger (ledger.html or ledger/index.html), detects
 * which generation it is, converts its data to the unified schema, and emits a
 * new ledger/index.html built from THIS repo's shell (CSS + tabs + Grimoire +
 * clickable per-lesson records).
 *
 * Without --write it does a dry run and prints the conversion report only.
 * Progress data is ported, never retyped: counts are asserted before/after.
 *
 * Generations handled:
 *   A  const LEDGER    = {milestones:[{lessons:[…]}]}   (drawing-tutorial, D&D, tablet-tool)
 *   B  const MILESTONES = [{id,track,title,lesson,state,note,started,finished}]
 *   B' const LESSONS    = [{id,track,title,lesson,state,note}]  (+ const DETAILS)
 */
const fs = require('fs');
const path = require('path');

const BASELINE = path.join(__dirname, '..', 'ledger', 'index.html');

function die(m){ console.error('ERROR: ' + m); process.exit(1); }

/* Already migrated? Our shell is identifiable by the detail-panel renderer. */
const MIGRATED_MARKER = 'function renderDetail';

function findLedger(root){
  const nested = path.join(root, 'ledger/index.html');
  const flat   = path.join(root, 'ledger.html');
  const hasNested = fs.existsSync(nested), hasFlat = fs.existsSync(flat);
  if (!hasNested && !hasFlat) die('no ledger.html or ledger/index.html under ' + root);

  // Never read our own output as the source — that silently re-migrates a
  // migrated file and leaks the baseline's own copy back in.
  if (hasNested && fs.readFileSync(nested,'utf8').includes(MIGRATED_MARKER)){
    if (hasFlat) return flat;                       // re-run: go back to the original
    die('ledger/index.html is already on the baseline — nothing to migrate');
  }
  return hasNested ? nested : flat;
}

/* --- pull a top-level `const NAME = <literal>;` out of a script blob --- */
function extractConst(src, name){
  const i = src.indexOf('const ' + name);
  if (i === -1) return null;
  const eq = src.indexOf('=', i);
  let j = eq + 1;
  while (/\s/.test(src[j])) j++;
  const open = src[j], close = open === '[' ? ']' : '}';
  if (open !== '[' && open !== '{') return null;
  let depth = 0, inStr = null, esc = false;
  for (let k = j; k < src.length; k++){
    const c = src[k];
    if (esc){ esc = false; continue; }
    if (c === '\\'){ esc = true; continue; }
    if (inStr){ if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'" || c === '`'){ inStr = c; continue; }
    if (c === open) depth++;
    else if (c === close){ depth--; if (!depth) return eval('(' + src.slice(j, k + 1) + ')'); }
  }
  return null;
}

/* --- track/section titles live in the markup, not the data --- */
function extractTracks(src){
  const out = {};
  const re = /<p class="section-label">([^<]+)<\/p>\s*(?:<p class="track-desc">([^<]*)<\/p>)?\s*<div data-track="([a-z0-9]+)">/g;
  let m;
  while ((m = re.exec(src))){
    out[m[3]] = { title: m[1].replace(/&amp;/g,'&').replace(/&rarr;/g,'→').trim(),
                  goal: (m[2]||'').replace(/&amp;/g,'&').replace(/&rarr;/g,'→').trim() };
  }
  return out;
}

function detect(src){
  if (extractConst(src, 'MILESTONES')) return 'B';
  if (extractConst(src, 'LESSONS'))    return 'B2';
  if (extractConst(src, 'LEDGER'))     return 'A';
  return null;
}

/* --- convert to the unified schema --- */
function convert(src, gen){
  if (gen === 'A') return extractConst(src, 'LEDGER');

  const rows   = extractConst(src, gen === 'B' ? 'MILESTONES' : 'LESSONS');
  const tracks = extractTracks(src);
  const order  = [];
  const byTrack = {};
  for (const r of rows){
    const t = r.track || 'main';
    if (!byTrack[t]){ byTrack[t] = []; order.push(t); }
    byTrack[t].push({
      id: r.id,
      title: r.title,
      status: r.state || r.status || 'todo',      // done|current|todo|parallel|locked
      ...(r.lesson   ? { lesson: r.lesson }     : {}),
      ...(r.note     ? { note: r.note }         : {}),
      ...(r.started  ? { started: r.started }   : {}),
      ...(r.finished ? { finished: r.finished } : {}),
    });
  }
  const current = rows.find(r => (r.state || r.status) === 'current');
  return {
    updated: new Date().toISOString().slice(0,10),
    now: current ? current.title : '—',
    milestones: order.map(t => ({
      id: t.toUpperCase(),
      title: (tracks[t] && tracks[t].title) || t.toUpperCase(),
      goal:  (tracks[t] && tracks[t].goal)  || '',
      lessons: byTrack[t],
    })),
  };
}

/* --- the Grimoire is per-project content: never inherit The Atelier's --- */
function grimoireFor(oldSrc, ledger){
  const own = oldSrc.match(/<main id="tab-grimoire"[\s\S]*?<\/main>/);
  if (own) return own[0];                       // repo already has one — keep it verbatim

  const ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  const toc = ledger.milestones.map((m,i) =>
    '    <li><a href="#ch' + (i+1) + '"><span class="chnum">Chapter ' + (ROMAN[i]||i+1) +
    '</span> ' + m.title.replace(/&/g,'&amp;') + '</a></li>').join('\n');

  return `<main id="tab-grimoire" class="tabpanel">
<div class="book">
  <svg class="quill" width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 31 L27 9 L31 13 L13 35 L8 36 Z" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linejoin="round"/>
    <path d="M27 9 L31 13" stroke="currentColor" stroke-width="1.3"/>
    <path d="M24.5 12 L28 15.5" stroke="currentColor" stroke-width=".8" opacity=".55"/>
  </svg>
  <h1 class="gtitle">The Grimoire</h1>
  <p class="gsub">Every concept and method taught here, kept in this project's own hand</p>

  <ul class="toc">
${toc}
  </ul>

  <p class="unwritten" style="text-align:center;margin-top:30px">
    These chapters are pages yet unwritten — they fill in as the lessons are lived,<br>
    including every question you ask along the way.
  </p>
  <p class="footnote">
    Ask Claude to explain any entry further, or to quiz you on a chapter whenever you want a
    check on retention.
  </p>
</div>
</main>`;
}

/* --- build the new file from the baseline shell --- */
function build(ledger, oldSrc){
  const shell = fs.readFileSync(BASELINE, 'utf8');
  const block = 'const LEDGER = ' + JSON.stringify(ledger, null, 2)
                  .replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, '$1:') + ';';
  let out = shell.replace(/const LEDGER = \{[\s\S]*?\n\};/, block);
  if (out === shell) die('could not splice the LEDGER block into the baseline shell');

  // swap The Atelier's Grimoire for this repo's own (or a stub keyed to its tracks)
  const g = grimoireFor(oldSrc, ledger);
  out = out.replace(/<main id="tab-grimoire"[\s\S]*?<\/main>/, () => g);

  // carry the old page's title/subtitle across
  const t = oldSrc.match(/<title>([^<]*)<\/title>/);
  const h = oldSrc.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  // subtitle class names vary across the older ledgers — try them all, and
  // never leave the baseline's own copy in place (that leaks Atelier text).
  let s = null;
  for (const cls of ['masthead-sub','sub','tagline','subtitle','lede']){
    const m = oldSrc.match(new RegExp('<p class="' + cls + '"[^>]*>([\\s\\S]*?)<\\/p>'));
    if (m){ s = m[1]; break; }
  }
  let r = out;
  if (t) r = r.replace(/<title>[^<]*<\/title>/, '<title>' + t[1] + '</title>');
  if (h) r = r.replace(/(<h1[^>]*>)[\s\S]*?(<\/h1>)/, '$1' + h[1].trim() + '$2');
  r = r.replace(/(<p class="sub">)[\s\S]*?(<\/p>)/, '$1' + (s ? s.trim() : '') + '$2');
  if (!s) console.log('note      : no subtitle found in the old ledger — left blank, fill it in');

  // the baseline's footer names Atelier-specific lessons — neutralise it
  r = r.replace(/<footer>[\s\S]*?<\/footer>/,
    '<footer>\n    Open this file in your browser to see progress. Claude updates the\n' +
    '    <code>LEDGER</code> data block below as you finish each lesson.\n  </footer>');
  return r;
}

/* ------------------------------- main ------------------------------- */
const root  = process.argv[2];
const write = process.argv.includes('--write');
if (!root) die('usage: node tools/migrate-ledger.js <repo-root> [--write]');
if (!fs.existsSync(root)) die('no such directory: ' + root);

const srcPath = findLedger(root);
const src = fs.readFileSync(srcPath, 'utf8');
const gen = detect(src);
if (!gen) die('could not detect a data block in ' + srcPath);

const ledger = convert(src, gen);
const all = ledger.milestones.flatMap(m => m.lessons);
const counts = all.reduce((a,l)=>((a[l.status]=(a[l.status]||0)+1),a),{});

console.log('repo      : ' + root);
console.log('source    : ' + srcPath.replace(root+'/','') + '  (generation ' + gen + ')');
console.log('groups    : ' + ledger.milestones.length + '  ' +
            ledger.milestones.map(m=>m.id+'('+m.lessons.length+')').join(' '));
console.log('lessons   : ' + all.length);
console.log('states    : ' + JSON.stringify(counts));
console.log('now       : ' + ledger.now);

// integrity: every lesson path must resolve, and nothing may be lost
const missing = all.filter(l => l.lesson && !fs.existsSync(path.join(root, l.lesson)));
console.log('bad paths : ' + (missing.length ? missing.map(m=>m.id).join(', ') : 'none'));

const srcRows = gen === 'A'
  ? extractConst(src,'LEDGER').milestones.flatMap(m=>m.lessons).length
  : (extractConst(src, gen==='B'?'MILESTONES':'LESSONS')).length;
if (srcRows !== all.length) die('LESSON COUNT MISMATCH ' + srcRows + ' -> ' + all.length + ' (aborting)');
console.log('integrity : ' + srcRows + ' in, ' + all.length + ' out — no loss');

if (!write){ console.log('\nDRY RUN — pass --write to apply'); process.exit(0); }

const outPath = path.join(root, 'ledger', 'index.html');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, build(ledger, src));
console.log('\nwrote ' + outPath.replace(root+'/','') +
            (srcPath.endsWith('ledger.html') ? '  (old ledger.html left in place — delete once verified)' : ''));
