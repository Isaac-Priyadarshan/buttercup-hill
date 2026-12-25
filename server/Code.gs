/* Zavro Haven: sign-in, storage and history, kept in Google Sheets.
   The master sheet (the one this script is attached to) holds accounts, all history and private pages. Every family has a sheet of its own:
   one tab, Data, with one row for every plan, money entry and home item. The site reads and saves those rows, and each person's tab is a live view of them.
   Passwords are never stored, only a salted hash of each. Everything the page shows goes through a signed-in session. */
const ROUNDS = 400, DAYS = 60, TRIES = 5, CELL = 45000, T_DATA = 'App data', T_START = 'Start here', T_HIST = 'History', T_PICS = 'Photos';
const H_DATA = ['Page', 'Version', 'Saved', 'By', 'Contents (kept by the app, please don’t edit)'];
/* the one common shape for everything a family saves. Key and Raw are the site's own copy; the columns before them are for reading */
const T_ROWS = 'Data', H_ROWS = ['Kind', 'Date', 'Time', 'What', 'Amount (₹)', 'Category', 'Who', 'For', 'State', 'More', 'Updated', 'By', 'Version', 'Key', 'Raw (kept by the site, please don’t edit)'], K_COL = 14;
const DOC = /^(home|members|pulse|wealth|plan-rep|plan-\d{4}-\d\d|money-\d{4}-\d\d|review-\d{4}-\d\d|me\/(meta|day-\d{4}-\d\d-\d\d))$/;
/* names nobody can take, so that no one can pretend to run the place */
const HELD = /^(ghost|ghost\.zavro|admin|administrator|zavro|zavro haven|support)$/i;
const MONEY = /^(wealth|money-|review-)/;

function doGet() { ensure_(); return out_({ ok: 1, name: 'Zavro Haven' }) }
function doPost(e) {
  let r;
  try { const q = JSON.parse(e.postData.contents); ensure_(); const f = { login: login_, sync: sync_, password: password_, logout: logout_, admin: admin_, door: door_, join: join_, profile: profile_, pics: pics_, forgot: forgot_, unlock: unlock_ }[q.a]; r = f ? f(q) : { err: 'unknown' } }
  catch (x) { r = x && x.say ? { err: x.say, msg: x.msg } : { err: 'server' }; if (!(x && x.say)) console.error(x && x.stack || x) }
  return out_(r)
}
const out_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const stop_ = (say, msg) => { throw { say: say, msg: msg } };
const props_ = () => PropertiesService.getScriptProperties(), book_ = () => SpreadsheetApp.getActiveSpreadsheet();
const readP_ = (k, d) => { const v = props_().getProperty(k); return v ? JSON.parse(v) : d }, saveP_ = (k, v) => props_().setProperty(k, JSON.stringify(v));
const users_ = () => { const p = props_().getProperties(), o = {}; Object.keys(p).forEach(k => { if (k.indexOf('U:') === 0) o[k.slice(2)] = JSON.parse(p[k]) }); return o }, saveU_ = (id, u) => saveP_('U:' + id, u);
const fams_ = () => readP_('fams', {}), books_ = {}, famBook_ = f => books_[f] || (books_[f] = SpreadsheetApp.openById(fams_()[f].sheet));
const code_ = () => rand_().slice(0, 12), byCode_ = c => { const F = fams_(); return c && Object.keys(F).find(i => F[i].code === String(c)) };
/* who sits in a family's two places, by name */
function seats_(fam, all) { const o = {}; Object.keys(all || users_()).forEach(i => { const u = (all || users_())[i]; if (u.fam === fam && u.home) o[u.home] = u.name }); return o }
/* the photos of a family's two places: whose, and which version */
function faces_(fam) { const o = {}, all = users_(); Object.keys(all).forEach(i => { const u = all[i]; if (u.fam === fam && u.home && u.pv) o[u.home] = [i, u.pv] }); return o }
function locked_(f) { const l = LockService.getScriptLock(); if (!l.tryLock(20000)) stop_('busy'); try { return f() } finally { SpreadsheetApp.flush(); l.releaseLock() } }

/* ---------- passwords and sessions ---------- */
const hex_ = b => b.map(x => ('0' + (x & 255).toString(16)).slice(-2)).join('');
const sha_ = s => hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8));
const rand_ = () => sha_(Utilities.getUuid() + Utilities.getUuid() + Utilities.getUuid());
function hash_(pw, salt) { const k = Utilities.newBlob(String(pw).normalize('NFKC')).getBytes(); let b = Utilities.newBlob(salt).getBytes(); for (let i = 0; i < ROUNDS; i++) b = Utilities.computeHmacSha256Signature(b, k); return hex_(b) }
const same_ = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0 };
const WORDS = 'amber basil birch cedar clover coral dawn ember fern fig harbor hazel honey indigo ivy jasmine juniper lantern lilac lotus mango maple marigold meadow mint monsoon nutmeg olive orchid pepper pine plum poppy river saffron sage sparrow spruce sunrise tulip velvet violet walnut willow'.split(' ');
function once_() { const h = rand_() + rand_(), n = i => parseInt(h.slice(i * 8, i * 8 + 8), 16); return [WORDS[n(0) % WORDS.length], WORDS[n(1) % WORDS.length], WORDS[n(2) % WORDS.length], 1000 + n(3) % 9000].join('-') }
const setPw_ = (u, pw, must) => { u.salt = rand_(); u.hash = hash_(pw, u.salt); u.must = must ? 1 : 0; u.ep = (u.ep || 0) + 1; u.fails = 0; u.until = 0 };
const clean_ = s => String(s || '').trim().replace(/\s+/g, ' ').slice(0, 40);
function login_(q) {
  const name = clean_(q.n).toLowerCase().replace(/^ghost\.zavro$/, 'ghost');
  return locked_(() => {
    const all = users_(), id = Object.keys(all).find(i => called_(all[i], name)), u = id && all[id];
    if (!u) { hash_(q.p || '', 'nobody'); Utilities.sleep(300); stop_('wrong') }
    if (u.until > Date.now()) stop_('wait', Math.ceil((u.until - Date.now()) / 60000));
    if (!same_(hash_(q.p || '', u.salt), u.hash)) { u.fails = (u.fails || 0) + 1; if (u.fails >= TRIES) { u.until = Date.now() + 5 * 60000 * Math.pow(2, Math.min(5, u.locks || 0)); u.locks = (u.locks || 0) + 1; u.fails = 0; log_('Zavro Haven', 'Sign-in', 'Paused', u.name + ': too many wrong passwords') } saveU_(id, u); stop_('wrong') }
    if (u.off) stop_('off');
    /* an account that nobody has placed yet has nothing to open, so it is never signed in */
    if (u.role === 'waiting') { u.fails = 0; saveU_(id, u); stop_('soon') }
    if (q.c && (!byCode_(q.c) || u.fam !== byCode_(q.c))) stop_('otherfam');
    u.fails = 0; u.locks = 0; u.seen = Date.now(); saveU_(id, u);
    const t = rand_(), p = props_(), s = p.getProperties(), now = Date.now();
    Object.keys(s).filter(k => k.indexOf('s:') === 0 && JSON.parse(s[k]).x < now).forEach(k => p.deleteProperty(k));
    p.setProperty('s:' + sha_(t), JSON.stringify({ u: id, x: now + DAYS * 864e5, ep: u.ep }));
    log_(u.name, 'Sign-in', 'Signed in', ''); return { t: t, you: me_(id, u) }
  })
}
const me_ = (id, u) => ({ id: id, name: u.name, role: u.role, home: u.home || '', pv: u.pv || 0, must: u.must || 0, money: u.role === 'member' && u.money !== 0 ? 1 : 0, fam: u.fam && fams_()[u.fam] ? { id: u.fam, name: fams_()[u.fam].name, who: seats_(u.fam), pics: faces_(u.fam) } : null });

/* ---------- the open door: people can make their own account while it is open, then wait for a family ---------- */
const open_ = () => { const d = readP_('door', {}); return !!d.on && (!d.until || d.until > Date.now()) };
function door_(q) { const f = q.c ? byCode_(q.c) : ''; return { ok: 1, open: open_() && (!q.c || f) ? 1 : 0, fam: f ? fams_()[f].name : '', gone: q.c && !f ? 1 : 0 } }
function join_(q) {
  if (!open_()) stop_('closed'); const n = clean_(q.n), pw = String(q.p || ''), want = q.c ? byCode_(q.c) : ''; if (q.c && !want) stop_('gonelink'); if (n.length < 2) stop_('bad'); if (HELD.test(n)) stop_('taken'); if (pw.length < 8 || pw.toLowerCase() === n.toLowerCase()) stop_('short');
  return locked_(() => {
    const all = users_(), ids = Object.keys(all); if (ids.some(i => called_(all[i], n))) stop_('taken'); if (ids.length >= 60 || ids.filter(i => all[i].role === 'waiting').length >= 20) stop_('full');
    const id = 'p' + rand_().slice(0, 10), u = { name: n, role: 'waiting', home: '', money: 1, note: want ? fams_()[want].name : clean_(q.f), want: want || '' }; setPw_(u, pw, 0); saveU_(id, u); log_(n, 'Sign-in', 'Asked to join', u.note); index_(); return { ok: 1, name: n }
  })
}
function session_(q, okMust) {
  const s = q.t && readP_('s:' + sha_(q.t), null), u = s && users_()[s.u];
  if (!u || s.x < Date.now() || s.ep !== u.ep) stop_('signin'); if (u.off) stop_('off'); if (u.must && !okMust) stop_('must');
  return { id: s.u, u: u }
}
function logout_(q) { if (q.t) props_().deleteProperty('s:' + sha_(q.t)); return { ok: 1 } }
function password_(q) {
  const s = session_(q, true), pw = String(q.p || ''); if (pw.length < 8) stop_('short'); if (pw.toLowerCase() === s.u.name.toLowerCase()) stop_('short');
  return locked_(() => {
    const all = users_(), u = all[s.id]; if (!same_(hash_(q.old || '', u.salt), u.hash)) { u.fails = (u.fails || 0) + 1; if (u.fails >= TRIES) { u.ep++; u.fails = 0 } saveU_(s.id, u); stop_('wrong') }
    if (same_(hash_(pw, u.salt), u.hash)) stop_('same');
    setPw_(u, pw, 0); saveU_(s.id, u); saveP_('s:' + sha_(q.t), { u: s.id, x: Date.now() + DAYS * 864e5, ep: u.ep }); forget_(u.name); log_(u.name, 'Sign-in', 'Changed password', ''); return { ok: 1, you: me_(s.id, u) }
  })
}

/* ---------- names and photos: each person changes their own, the admin can change anyone's ---------- */
/* a name, or an earlier one that still signs in */
const called_ = (u, n) => [u.name].some(x => x.toLowerCase() === n.toLowerCase());
const newName_ = (id, name, all) => { const n = clean_(name); if (n.length < 2) stop_('bad'); if (HELD.test(n) && (all[id] || {}).role !== 'master') stop_('taken'); if (Object.keys(all).some(i => i !== id && called_(all[i], n))) stop_('taken'); return n };
function setPic_(id, u, pic) {
  if (pic && (typeof pic !== 'string' || pic.length > CELL || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/]+=*$/.test(pic))) stop_('pic');
  const s = tab_(T_PICS), n = s.getLastRow(), at = n ? s.getRange(1, 1, n, 1).getValues().findIndex(r => r[0] === id) + 1 : 0;
  if (!n) s.hideSheet(); if (pic || at) s.getRange(at || n + 1, 1, 1, 2).setNumberFormat('@').setValues([[id, pic || '']]); u.pv = pic ? Date.now() : 0
}
function profile_(q) {
  const s = session_(q);
  return locked_(() => {
    const all = users_(), u = all[s.id]; let named = 0;
    if ('name' in q) { const n = newName_(s.id, q.name, all); if (n !== u.name) { log_(u.name, 'Account', 'Changed name', u.name + ' to ' + n); u.name = n; named = 1 } }
    if ('pic' in q) { setPic_(s.id, u, q.pic); log_(u.name, 'Account', q.pic ? 'Changed photo' : 'Removed photo', '') }
    saveU_(s.id, u); if (named) index_(u.fam); return { ok: 1, you: me_(s.id, u) }
  })
}
/* photos go only to the person, their family and the admin */
function pics_(q) {
  const s = session_(q), all = users_(), want = (Array.isArray(q.ids) ? q.ids : []).slice(0, 60).filter(i => all[i] && all[i].pv && (i === s.id || s.u.role === 'master' || (s.u.fam && all[i].fam === s.u.fam))), o = {}, t = tab_(T_PICS), n = t.getLastRow();
  if (want.length && n) t.getRange(1, 1, n, 2).getValues().forEach(r => { if (want.indexOf(r[0]) >= 0) o[r[0]] = [all[r[0]].pv, r[1]] }); return { ok: 1, pics: o }
}

/* ---------- first run: the sheet, three accounts and their one-time passwords ---------- */
function ensure_() { const r = props_().getProperty('ready'); if (!r) setup(); else if (r === '1') renamed_() }
/* once, when the app became Zavro Haven: only Ghost stays. Earlier accounts and families are set aside under "old:", and their sheets stay in Drive */
function renamed_() {
  locked_(() => {
    if (props_().getProperty('ready') !== '1') return;
    const p = props_(), all = p.getProperties(), g = Object.keys(all).find(k => k.indexOf('U:') === 0 && JSON.parse(all[k]).role === 'master');
    if (!g) return;
    const u = JSON.parse(all[g]); u.name = 'Ghost'; saveP_(g, u);
    Object.keys(all).forEach(k => { if (k !== g && k.indexOf('U:') === 0 || k === 'fams') { p.setProperty('old:' + k, all[k]); p.deleteProperty(k) } else if (k.indexOf('s:') === 0 || k === 'door') p.deleteProperty(k) });
    saveP_('ready', 2);
    try { book_().rename('___Zavro Haven Ghost'); const t = tab_(T_START), n = t.getLastRow(); if (n > 4) t.getRange(5, 1, n - 4, 3).setValues(Array.from({ length: n - 4 }, (_, i) => i ? ['', '', ''] : ['Ghost', 'Password chosen', 'Runs the control room: people, families, passwords and history'])); t.getRange(1, 1).setValue('Zavro Haven') } catch (x) { console.error(x) }
  })
}
function setup() {
  locked_(() => {
    if (props_().getProperty('ready')) return;
    const b = book_(), start = tab_(T_START), all = {}, rows = [];
    [['admin', 'Ghost', 'master', '']].forEach(([id, name, role, home]) => { const pw = once_(); all[id] = { name: name, role: role, home: home, money: 1, fam: home ? 'f1' : '' }; setPw_(all[id], pw, 1); saveU_(id, all[id]); rows.push([name, pw, role === 'master' ? 'Runs the control room: people, families, passwords and history' : 'Uses the hill']) });
    start.clear(); start.getRange(1, 1, 3, 1).setValues([['Zavro Haven'], ['Sign in with the name and one-time password below. Each person then picks their own, and their line here is wiped.'], ['']]);
    start.getRange(4, 1, 1, 3).setValues([['Name', 'One-time password', 'What it is for']]).setFontWeight('bold'); start.getRange(5, 1, rows.length, 3).setNumberFormat('@').setValues(rows);
    start.getRange(1, 1).setFontSize(20); start.setColumnWidth(1, 160); start.setColumnWidth(2, 280); start.setColumnWidth(3, 380);
    const d = tab_(T_DATA); d.getRange(1, 1, 1, 5).setValues([H_DATA]); d.hideSheet();
    tab_(T_HIST).getRange(1, 1, 1, 6).setValues([['When', 'Who', 'Family', 'Where', 'What', 'Details']]).setFontWeight('bold'); tab_(T_HIST).setFrozenRows(1);
    try { b.setActiveSheet(start) } catch (x) {} saveP_('rev', 1); saveP_('ready', 2)
  })
}
function tab_(n, b) { b = b || book_(); return b.getSheetByName(n) || b.insertSheet(n) }
/* a new family: its own sheet, its own link */
function makeFam_(id, name) {
  const F = fams_(), b = SpreadsheetApp.create('___Zavro Haven ' + name), first = b.getSheets()[0]; F[id] = { name: name, code: code_(), sheet: b.getId() }; books_[id] = b;
  first.setName(T_ROWS); put_(b, T_ROWS, H_ROWS, []); first.getRange(1, K_COL, first.getMaxRows(), 2).setNumberFormat('@'); first.setColumnWidth(4, 320); const h = tab_(T_HIST, b); h.getRange(1, 1, 1, 5).setValues([['When', 'Who', 'Where', 'What', 'Details']]).setFontWeight('bold'); h.setFrozenRows(1);
  saveP_('fams', F); return id
}
function forget_(name) { const s = tab_(T_START), n = Math.max(1, s.getLastRow() - 4), v = s.getRange(5, 1, n, 2).getValues(); v.forEach((r, i) => { if (String(r[0]).toLowerCase() === name.toLowerCase()) s.getRange(5 + i, 2).setValue('Password chosen') }) }

/* ---------- the shared book ---------- */
const obj_ = v => v && typeof v === 'object' && !Array.isArray(v), BADKEY = { __proto__: null, constructor: 1, prototype: 1, ['__proto__']: 1 };
function merge_(a, b, d) { if ((d || 0) > 12) stop_('deep'); const o = obj_(a) ? Object.assign({}, a) : {}; Object.keys(b).forEach(k => { if (k === '__proto__' || k === 'constructor' || k === 'prototype') return; o[k] = obj_(b[k]) ? merge_(o[k], b[k], (d || 0) + 1) : b[k] }); return o }
function load_(b) { const s = tab_(T_DATA, b), n = s.getLastRow() - 1, m = {}; if (n < 1) return m; s.getRange(2, 1, n, Math.max(5, s.getLastColumn())).getValues().forEach((r, i) => { if (r[0]) m[r[0]] = { row: i + 2, rev: +r[1], v: JSON.parse(r.slice(4).join('').slice(1) || '{}') } }); return m }
function store_(b, m, doc, v, rev, who) {
  const s = tab_(T_DATA, b), j = '~' + JSON.stringify(v), c = []; for (let i = 0; i < j.length; i += CELL) c.push(j.slice(i, i + CELL)); if (c.length > 20) stop_('full');
  const row = m[doc] ? m[doc].row : s.getLastRow() + 1, w = Math.max(s.getLastColumn(), 4 + c.length); if (s.getMaxColumns() < w) s.insertColumnsAfter(s.getMaxColumns(), w - s.getMaxColumns());
  /* a chunk that begins with = or + would be read as a formula, so cells are plain text */
  const line = [doc, rev, new Date(), who].concat(c); while (line.length < w) line.push(''); s.getRange(row, 5, 1, w - 4).setNumberFormat('@'); s.getRange(row, 1, 1, w).setValues([line]); m[doc] = { row: row, rev: rev, v: v }
}
/* what this person may touch: shared pages live in the family's sheet, private ones in the master sheet under their own id */
const can_ = (s, d) => d.indexOf('me/') === 0 || !MONEY.test(d) || (s.u.role === 'member' && s.u.money !== 0);
const last_ = (s, f) => Math.max(readP_('rev:' + f, 1), readP_('rev:u:' + s.id, 0));
function sync_(q) {
  const s = session_(q);
  /* the admin can look at any family's shared pages, and change nothing */
  if (s.u.role === 'master') { const f = q.view; if (!f || !fams_()[f]) return { ok: 1, rev: 1, docs: {}, you: me_(s.id, s.u) }; const rev = readP_('rev:' + f, 1), since = +q.since || 0, o = {}; if (since < rev) { const m = famLoad_(famBook_(f)); Object.keys(m).forEach(k => { if (m[k].rev > since) o[k] = m[k].v }) } return { ok: 1, rev: rev, docs: o, you: Object.assign(me_(s.id, s.u), { see: { id: f, name: fams_()[f].name, who: seats_(f), pics: faces_(f) } }) } }
  const f = s.u.fam; if (['member', 'viewer'].indexOf(s.u.role) < 0 || !fams_()[f]) return { ok: 1, rev: 1, docs: {}, you: me_(s.id, s.u) };
  /* moved to another family since this page last asked: start clean, and never carry changes across */
  const moved = q.f && q.f !== f, p = !moved && obj_(q.p) ? q.p : {}, docs = Object.keys(p), since = moved ? 0 : +q.since || 0;
  if (docs.length) {
    docs.forEach(d => { if (!DOC.test(d) || !obj_(p[d])) stop_('bad'); if (s.u.role !== 'member' || !can_(s, d)) stop_('readonly') });
    const got = locked_(() => {
      const B = famBook_(f), mine = docs.filter(d => d.indexOf('me/') === 0), ours = docs.filter(d => d.indexOf('me/') !== 0), S = famLoad_(B), P = load_(), v = readP_('rev', 1) + 1, hist = [];
      ours.forEach(d => { const old = S[d] ? S[d].v : {}; tell_(d, p[d], old).forEach(x => hist.push(x)); S[d] = Object.assign(S[d] || { at: {} }, { rev: v, v: merge_(old, p[d]) }) }); famSave_(B, S, ours, v, s.u.name, seats_(f));
      mine.forEach(d => { const k = 'u:' + s.id + '/' + d.slice(3); store_(book_(), P, k, merge_(P[k] ? P[k].v : {}, p[d]), v, s.u.name) });
      saveP_('rev', v); if (ours.length) saveP_('rev:' + f, v); if (mine.length) saveP_('rev:u:' + s.id, v);
      if (hist.length) { const now = new Date(); rows_(B, hist.map(x => [now, s.u.name].concat(x))); rows_(book_(), hist.map(x => [now, s.u.name, fams_()[f].name].concat(x))) }
      try { if (ours.some(d => /^plan-/.test(d) || d === 'home')) soon_(B, S, Object.assign({ both: 'Both' }, seats_(f))) } catch (x) { console.error(x && x.stack || x) }
      return { S: S, P: P, v: v }
    });
    return pack_(s, got.S, got.P, since, got.v)
  }
  const rev = last_(s, f); if (since >= rev) return { ok: 1, rev: since, docs: {}, you: me_(s.id, s.u) };
  return pack_(s, famLoad_(famBook_(f)), load_(), since, rev)
}
function pack_(s, S, P, since, rev) { const o = {}, pre = 'u:' + s.id + '/'; Object.keys(S).forEach(k => { if (S[k].rev > since && can_(s, k)) o[k] = S[k].v }); Object.keys(P).forEach(k => { if (k.indexOf(pre) === 0 && P[k].rev > since) o['me/' + k.slice(pre.length)] = P[k].v }); return { ok: 1, rev: rev, docs: o, you: me_(s.id, s.u) } }

/* ---------- history ---------- */
const txt_ = v => { v = String(v == null ? '' : v).slice(0, 300); return /^[=+\-@\t\r]/.test(v) ? "'" + v : v };
/* writing past the last row is an error, so make room first */
const room_ = (s, n) => { const have = s.getMaxRows(); if (have < n) s.insertRowsAfter(have, n - have) };
function rows_(b, rows) { const s = tab_(T_HIST, b); room_(s, s.getLastRow() + rows.length); s.getRange(s.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows.map(r => r.map((x, i) => i ? txt_(x) : x))) }
function log_(who, where, what, more) { rows_(book_(), [[new Date(), who, '', where, what, more]]) }
function tell_(doc, p, old) {
  const o = [], each = (sec, where, name) => Object.keys(p[sec] || {}).forEach(id => { const n = p[sec][id], b = (old[sec] || {})[id]; if (!obj_(n)) return; const f = merge_(b, n); o.push([where, n.del ? 'Removed' : !b ? 'Added' : n.del === 0 ? 'Brought back' : 'ok' in n || n.done ? ((n.done ? Object.keys(n.done).some(k => n.done[k]) : n.ok) ? 'Ticked' : 'Unticked') : 'last' in n ? 'Done' : 'Changed', name(f)]) });
  if (/^plan-/.test(doc)) each('t', 'Plans', x => [x.x, x.d, x.at].filter(Boolean).join(', '));
  else if (/^money-/.test(doc)) each('e', 'Money', x => ['₹' + x.a, x.t === 'in' ? 'received' : x.t === 'tr' ? 'moved' : 'spent', x.c, x.n, x.d].filter(Boolean).join(', '));
  else if (doc === 'home') { each('notes', 'Fridge notes', x => x.x); each('shop', 'Shopping', x => x.x); each('chores', 'Chores', x => x.x); each('docs', 'Papers', x => x.x); each('wish', 'Wishes', x => x.x); Object.keys(p.meals || {}).forEach(d => Object.keys(p.meals[d] || {}).forEach(k => o.push(['Meals', 'Set', [k === 'l' ? 'Lunch' : 'Dinner', d, (p.meals[d][k] || {}).x].filter(Boolean).join(', ')]))); if (p.sign) o.push(['Home', 'Renamed the bakery', p.sign]) }
  else if (doc === 'wealth') { [['wallets', 'Accounts'], ['bills', 'Bills'], ['loans', 'Loans'], ['people', 'Lent and borrowed'], ['assets', 'Investments'], ['goals', 'Goals']].forEach(a => each(a[0], a[1], x => x.n || 'Dream goal')); if (p.budgets) o.push(['Budgets', 'Changed', Object.keys(p.budgets).map(k => k + ' ₹' + p.budgets[k]).join(', ')]); if (p.plan) o.push(['Retirement', 'Changed', 'Plan numbers']) }
  return o.slice(0, 200)
}

/* ---------- tabs a person can read ---------- */
const live_ = o => Object.keys(o || {}).filter(k => obj_(o[k]) && !o[k].del).map(k => Object.assign({ id: k }, o[k]));
function put_(b, name, head, rows) { const s = tab_(name, b); s.clearContents(); room_(s, rows.length + 1); s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold'); s.setFrozenRows(1); if (rows.length) s.getRange(2, 1, rows.length, head.length).setValues(rows.map(r => r.map(x => typeof x === 'number' ? x : txt_(x)))) }
/* a page such as plan-2026-12 is { t: { id: item } }. Each item is a row, keyed page/section/id; whatever is not an item is kept whole under page/section, or page */
const enc_ = encodeURIComponent, dec_ = decodeURIComponent;
function split_(doc, v) {
  const o = {}, secs = Object.keys(v); if (!secs.length) o[doc] = {};
  secs.forEach(sec => {
    const x = v[sec], k = doc + '/' + enc_(sec); if (!obj_(x)) { o[k] = x; return }
    const rest = {}, ids = Object.keys(x); let items = 0; ids.forEach(id => { if (obj_(x[id])) { o[k + '/' + enc_(id)] = x[id]; items++ } else rest[id] = x[id] });
    if (!items || items < ids.length) o[k] = rest
  });
  return o
}
/* every page of a family, put back together from its rows. at: where each key sits, and what it holds */
function famLoad_(b) {
  const s = tab_(T_ROWS, b), n = s.getLastRow() - 1, m = {}, items = []; if (n < 1) return m;
  s.getRange(2, K_COL - 1, n, Math.max(3, s.getLastColumn() - K_COL + 2)).getValues().forEach((r, i) => {
    const key = String(r[1]); if (!key) return;
    const raw = r.slice(2).join('').slice(1), [doc, sec, id] = key.split('/'), d = m[doc] || (m[doc] = { rev: 0, v: {}, at: {} }); d.rev = Math.max(d.rev, +r[0] || 0); d.at[key] = { row: i + 2, raw: raw };
    if (id != null) items.push([d, dec_(sec), dec_(id), raw]); else if (sec != null) d.v[dec_(sec)] = JSON.parse(raw)
  });
  items.forEach(([d, sec, id, raw]) => { if (!obj_(d.v[sec])) d.v[sec] = {}; d.v[sec][id] = JSON.parse(raw) }); return m
}
/* writes only the rows that changed. all: every row again, after a new name changes what the reading columns say */
function famSave_(b, m, docs, rev, who, seats, all) {
  const s = tab_(T_ROWS, b), NAME = Object.assign({ both: 'Both', ours: 'Ours', out: 'Eating out' }, seats), wal = i => ((((m.wealth || {}).v || {}).wallets || {})[i] || {}).n || '', now = new Date(), put = [], gone = [];
  docs.forEach(doc => {
    const d = m[doc], want = split_(doc, d.v), keys = Object.keys(want); let fresh = 0;
    keys.forEach(k => { const raw = JSON.stringify(want[k]), old = d.at[k]; if (old && old.raw === raw && !all) return; fresh++; put.push({ d: d, k: k, raw: raw, row: old && old.row, x: want[k] }) });
    /* a page saved with nothing new still counts as saved */
    if (!fresh && !all && keys.length) { const k = keys[0]; put.push({ d: d, k: k, raw: d.at[k].raw, row: d.at[k].row, x: want[k] }) }
    Object.keys(d.at).forEach(k => { if (!(k in want)) { gone.push(d.at[k].row); delete d.at[k] } })
  });
  let next = s.getLastRow() + 1, w = K_COL + 1;
  const lines = put.map(p => { const c = [], j = '~' + p.raw; for (let i = 0; i < j.length; i += CELL) c.push(j.slice(i, i + CELL)); if (c.length > 20) stop_('full'); w = Math.max(w, K_COL + c.length); return c });
  if (!put.length && !gone.length) return; w = Math.max(w, s.getLastColumn()); if (s.getMaxColumns() < w) s.insertColumnsAfter(s.getMaxColumns(), w - s.getMaxColumns());
  put.forEach((p, i) => { p.row = p.row || next++; const [doc, sec, id] = p.k.split('/'); p.line = face_(doc, sec && dec_(sec), id && dec_(id), p.x, NAME, wal).map(x => typeof x === 'number' ? x : txt_(x)).concat([all ? '' : now, all ? '' : txt_(who), rev, p.k], lines[i]); while (p.line.length < w) p.line.push('') });
  room_(s, next - 1); put.sort((a, b) => a.row - b.row);
  /* neighbouring rows go in one write */
  for (let i = 0; i < put.length;) {
    let j = i + 1; while (j < put.length && put[j].row === put[j - 1].row + 1) j++;
    const part = put.slice(i, j), at = part[0].row; s.getRange(at, K_COL, part.length, w - K_COL + 1).setNumberFormat('@');
    if (all) { s.getRange(at, 1, part.length, 10).setValues(part.map(p => p.line.slice(0, 10))) } else s.getRange(at, 1, part.length, w).setValues(part.map(p => p.line)); i = j
  }
  put.forEach(p => { p.d.at[p.k] = { row: p.row, raw: p.raw } }); gone.forEach(row => s.getRange(row, 1, 1, w).clearContent())
}
/* what a person reads in a row: kind, date, time, what, amount, category, who, for, state, more */
function face_(doc, sec, id, x, NAME, wal) {
  const o = obj_(x) ? x : {}, st = v => o.del ? 'Removed' : v, line = (kind, date, time, what, amt, cat, who, for_, state, more) => [kind, date || '', time || '', what || '', amt === '' ? '' : +amt || 0, cat || '', who || '', for_ || '', st(state || ''), more || ''], n = k => NAME[k] || '';
  if (id != null && /^plan-\d/.test(doc) && sec === 't') return line('Plan', o.d, o.at, o.x, '', o.sp ? 'Special day' : '', '', NAME[o.who || 'both'], o.rep ? 'Repeats' : o.ok ? 'Done' : 'To do', o.rep);
  if (id != null && /^money-/.test(doc) && sec === 'e') return line('Money', o.d, '', o.n || o.c, o.a, o.c, n(o.by), NAME[o.f] || 'Ours', o.t === 'in' ? 'Received' : o.t === 'tr' ? 'Moved' : 'Spent', [wal(o.w), wal(o.w2)].filter(Boolean).join(' to '));
  if (id != null && doc === 'home') {
    if (sec === 'shop') return line('Shopping', '', '', o.x, '', '', n(o.by), '', o.ok ? 'Bought' : 'To buy');
    if (sec === 'chores') return line('Chore', o.last, '', o.x, '', '', n(o.who), '', o.last ? 'Last done' : 'Not yet');
    if (sec === 'docs') return line('Paper', o.d, '', o.x, '', '', '', '', '', o.w);
    if (sec === 'meals') return line('Meal', id, '', [['l', 'Lunch'], ['d', 'Dinner']].filter(k => (o[k[0]] || {}).x).map(k => k[1] + ': ' + o[k[0]].x).join(', '), '');
    if (sec === 'notes') return line('Note', '', '', o.x, '', '', n(o.by));
    if (sec === 'wish') return line('Wish', '', '', o.x, '', '', n(o.who), '', o.ok ? 'Done' : '')
  }
  if (id != null && doc === 'wealth') {
    if (sec === 'wallets') return line('Account', '', '', o.n, o.open, '', '', '', 'Opening balance');
    if (sec === 'assets') return line('Investment', '', '', o.n, o.v, '', '', '', '', 'Put in ₹' + (o.i || 0));
    if (sec === 'loans') return line('Loan', '', '', o.n, -(+o.o || 0), '', '', '', '', 'EMI ₹' + (o.emi || 0));
    if (sec === 'people') return line(o.dir === 'lent' ? 'Lent' : 'Borrowed', o.due, '', o.n, (o.dir === 'lent' ? 1 : -1) * ((+o.a || 0) - (+o.s || 0)));
    if (sec === 'bills') return line('Bill', o.d, '', o.n, o.a, '', '', '', '', o.f);
    if (sec === 'goals') return line('Goal', '', '', o.n || String(id).replace('dream-', 'Dream: '), o.a, '', '', '', '', 'Saved ₹' + (o.s2 || o.s || 0))
  }
  return line('Setting', '', '', [doc, sec, id].filter(Boolean).join(', '), '')
}
/* the next 45 days, one line per plan: this is what the phone widget reads */
function soon_(b, m, NAME) {
  const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return Utilities.formatDate(d, 'Asia/Kolkata', 'yyyy-MM-dd') }, all = Object.keys(m).filter(k => /^plan-/.test(k)).flatMap(k => live_(m[k].v.t)), rows = [], ymd = s => Date.UTC(+s.slice(0, 4), s.slice(5, 7) - 1, +s.slice(8));
  for (let i = 0; i < 46; i++) { const d = day(i), last = new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7), 0)).getUTCDate(); all.filter(x => x.rep ? x.d <= d && (x.rep === 'daily' || x.rep === 'weekly' && ((ymd(d) - ymd(x.d)) / 864e5) % 7 === 0 || x.rep === 'monthly' && +d.slice(8) === Math.min(+x.d.slice(8), last) || x.rep === 'yearly' && x.d.slice(5) === d.slice(5)) : x.d === d).sort((a, b) => String(a.at || '99').localeCompare(String(b.at || '99'))).forEach(x => rows.length < 400 && rows.push(['Plan', d, x.at || '', x.x, NAME[x.who || 'both'], (x.rep ? (x.done || {})[d] : x.ok) ? 'Done' : '', x.sp ? 'Special' : ''])) }
  live_(((m.home || {}).v || {}).shop).filter(x => !x.ok).slice(0, 30).forEach(x => rows.push(['Shopping', '', '', x.x, NAME[x.by] || '', '', '']));
  put_(b, 'Upcoming', ['Kind', 'Date', 'Time', 'What', 'Who', 'Done', 'Special'], rows); tab_('Upcoming', b).getRange(2, 2, Math.max(1, rows.length), 2).setNumberFormat('@'); if (rows.length) tab_('Upcoming', b).getRange(2, 2, rows.length, 2).setValues(rows.map(r => [r[1], r[2]]))
}

/* ---------- a tab for each person, in front of the family's shared tabs. Private pages never come here ---------- */
const T_FAMS = 'Families', T_PEOPLE = 'People';
function people_(f) {
  const F = fams_(), b = famBook_(f), seats = seats_(f), ids = F[f].tabs || {}, all = b.getSheets(), at = {};
  const who = ['isaac', 'jenny'].filter(h => seats[h]); who.forEach(h => { at[h] = all.find(s => s.getSheetId() === ids[h]) });
  const mine = who.map(h => at[h]).filter(Boolean), used = all.filter(s => mine.indexOf(s) < 0).map(s => s.getName().toLowerCase());
  /* a person may share a name with another tab, such as Home: that tab is never written over */
  const want = {}; who.forEach(h => { let n = seats[h]; while (used.indexOf(n.toLowerCase()) >= 0) n += ' (person)'; used.push(n.toLowerCase()); want[h] = n });
  /* two people can swap names, so free the old ones first */
  const moved = who.filter(h => at[h] && at[h].getName() !== want[h]); moved.forEach(h => at[h].setName('renaming ' + rand_().slice(0, 8))); moved.forEach(h => at[h].setName(want[h]));
  who.forEach((h, i) => { if (!at[h]) { at[h] = b.insertSheet(want[h], i); ids[h] = at[h].getSheetId(); at[h].setColumnWidth(4, 320) } });
  F[f].tabs = ids; saveP_('fams', F);
  /* a live view of Data: the person's own rows and those for both, newest first */
  who.forEach(h => { const s = at[h], n = '"' + seats[h].replace(/"/g, '""') + '"'; s.getRange(1, 1, 1, 10).setValues([H_ROWS.slice(0, 10)]).setFontWeight('bold'); s.setFrozenRows(1); s.getRange(2, 1).setFormula('=IFERROR(SORT(FILTER(Data!A2:J, ((Data!G2:G=' + n + ')+(Data!H2:H=' + n + ')+(Data!H2:H="Both"))*(Data!I2:I<>"Removed")), 2, FALSE), "Nothing yet")'); s.getRange(2, 2, s.getMaxRows() - 1, 1).setNumberFormat('d mmm yyyy'); s.getRange(2, 3, s.getMaxRows() - 1, 1).setNumberFormat('h:mm am/pm') });
  const m = famLoad_(b); famSave_(b, m, Object.keys(m), '', '', seats, 1)
}
/* the master sheet's lists: every family with a link to its sheet, and every person with a link to their tab. Never breaks the action that called it */
function index_(f) {
  try {
    if (f && fams_()[f]) people_(f);
    const F = fams_(), all = users_(), ids = Object.keys(all), b = book_(), url = (i, g) => '=HYPERLINK("https://docs.google.com/spreadsheets/d/' + F[i].sheet + '/edit' + (g == null ? '' : '#gid=' + g) + '","Open")';
    const link = (name, col, v) => { if (v.length) tab_(name, b).getRange(2, col, v.length, 1).setFormulas(v.map(x => [x])) }, K = Object.keys(F);
    put_(b, T_FAMS, ['Family', 'People', 'Sheet'], K.map(i => [F[i].name, ids.filter(u => all[u].fam === i).map(u => all[u].name).join(', '), ''])); link(T_FAMS, 3, K.map(i => url(i)));
    const tab = u => u.home && F[u.fam] && (F[u.fam].tabs || {})[u.home];
    put_(b, T_PEOPLE, ['Name', 'Family', 'Access', 'Account', 'Tab'], ids.map(i => { const u = all[i]; return [u.name, F[u.fam] ? F[u.fam].name : '', { master: 'Control room', waiting: 'Waiting', viewer: 'Look only' }[u.role] || (u.money !== 0 ? 'Home and money' : 'Home only'), u.off ? 'Paused' : 'On', ''] }));
    link(T_PEOPLE, 5, ids.map(i => typeof tab(all[i]) === 'number' ? url(all[i].fam, tab(all[i])) : ''))
  } catch (x) { console.error(x && x.stack || x) }
}

/* ---------- the control room, for a master account ---------- */
function admin_(q) {
  const s = session_(q); if (s.u.role !== 'master') stop_('readonly');
  const list = () => { const a = users_(); return Object.keys(a).map(i => ({ id: i, name: a[i].name, role: a[i].role, home: a[i].home || '', fam: a[i].fam || '', note: a[i].note || '', want: a[i].want || '', off: a[i].off || 0, money: a[i].money !== 0 ? 1 : 0, must: a[i].must || 0, seen: a[i].seen || 0, pv: a[i].pv || 0, you: i === s.id ? 1 : 0 })) };
  const view = more => { const h = tab_(T_HIST), n = h.getLastRow() - 1, k = Math.min(80, n), F = fams_(), d = readP_('door', {}); return Object.assign({ ok: 1, users: list(), fams: Object.keys(F).map(i => ({ id: i, name: F[i].name, code: F[i].code, sheet: 'https://docs.google.com/spreadsheets/d/' + F[i].sheet })), door: { open: open_() ? 1 : 0, until: open_() && d.until || 0 }, sheet: book_().getUrl(), lines: n, hist: k > 0 ? h.getRange(n + 2 - k, 1, k, 6).getValues().reverse().map(r => [r[0] instanceof Date ? r[0].getTime() : 0].concat(r.slice(1).map(String))) : [] }, more || {}) };
  if (q.do === 'view') return view();
  return locked_(() => {
    const all = users_(), u = all[q.id], F = fams_(), note = (what, more) => log_(s.u.name, 'Control room', what, more); let show = null, added = null;
    const newFam = n => { n = clean_(n); if (!n) stop_('bad'); if (Object.keys(F).some(i => F[i].name.toLowerCase() === n.toLowerCase())) stop_('famtaken'); if (Object.keys(F).length >= 30) stop_('full'); const id = makeFam_('f' + rand_().slice(0, 8), n); F[id] = fams_()[id]; note('Added a family', n); return id };
    /* there is one control room account and no more can be made. This gives a person their family and place; each family has two full places, everyone else in it can look */
    const seat = (id, p, fam, role) => { if (['member', 'viewer'].indexOf(role) < 0) stop_('bad'); if (!F[fam]) stop_('nofam'); let home = ''; if (role === 'member') { const used = Object.keys(all).filter(i => i !== id && all[i].fam === fam && all[i].home).map(i => all[i].home); home = p.fam === fam && p.home && used.indexOf(p.home) < 0 ? p.home : ['isaac', 'jenny'].find(h => used.indexOf(h) < 0); if (!home) stop_('homes') } p.role = role; p.fam = fam; p.home = home; delete p.want; delete p.note };
    if (q.do === 'door') { const h = +q.h; saveP_('door', h < 0 ? {} : { on: 1, until: h ? Date.now() + Math.min(h, 720) * 36e5 : 0 }); note(h < 0 ? 'Closed sign-ups' : 'Opened sign-ups', h > 0 ? 'for ' + h + ' hours' : ''); return view() }
    if (q.do === 'fam') { newFam(q.name); index_(); return view() }
    if (q.do === 'famname') { const n = clean_(q.name); if (!F[q.id] || !n) stop_('bad'); if (Object.keys(F).some(i => i !== q.id && F[i].name.toLowerCase() === n.toLowerCase())) stop_('famtaken'); note('Renamed a family', F[q.id].name + ' to ' + n); F[q.id].name = n; saveP_('fams', F); famBook_(q.id).rename('___Zavro Haven ' + n); index_(); return view() }
    if (q.do === 'relink') { if (!F[q.id]) stop_('bad'); F[q.id].code = code_(); saveP_('fams', F); note('Made a new link', F[q.id].name); return view() }
    if (q.do === 'add') {
      const n = clean_(q.name); if (n.length < 2) stop_('bad'); if (HELD.test(n)) stop_('taken'); if (Object.keys(all).some(i => called_(all[i], n))) stop_('taken'); if (Object.keys(all).length >= 60) stop_('full');
      const pw = once_(), id = 'p' + rand_().slice(0, 10), p = { name: n, money: 1 }; added = p; seat(id, p, q.fam === 'new' ? newFam(q.famname) : q.fam, q.role); setPw_(p, pw, 1); saveU_(id, p); show = { name: n, pw: pw }; note('Added a person', n + (p.fam ? ', ' + F[p.fam].name : ''))
    } else {
      if (!u) stop_('bad'); if (q.id === s.id && q.do !== 'name') stop_('self');
      if (q.do === 'assign') { seat(q.id, u, q.fam === 'new' ? newFam(q.famname) : q.fam, q.role); note('Gave a place', u.name + ', ' + F[u.fam].name + ', ' + { member: 'home and money', viewer: 'look only' }[u.role]) }
      else if (q.do === 'remove') { if (u.pv) setPic_(q.id, u, ''); props_().deleteProperty('U:' + q.id); note('Removed an account', u.name); index_(); return view() }
      else if (q.do === 'reset') { const pw = once_(); setPw_(u, pw, 1); show = { name: u.name, pw: pw }; note('Reset a password', u.name) }
      else if (q.do === 'off') { u.off = q.v ? 1 : 0; u.ep++; note(u.off ? 'Paused an account' : 'Opened an account', u.name) }
      else if (q.do === 'money') { u.money = q.v ? 1 : 0; note(u.money ? 'Opened Money' : 'Closed Money', u.name) }
      else if (q.do === 'name') { const n = newName_(q.id, q.name, all); note('Renamed', u.name + ' to ' + n); u.name = n }
      else if (q.do === 'pic') { setPic_(q.id, u, q.pic); note(q.pic ? 'Changed a photo' : 'Removed a photo', u.name) }
      else if (q.do === 'out') { u.ep++; note('Signed out everywhere', u.name) }
      else stop_('unknown');
      saveU_(q.id, u)
    }
    if (['add', 'assign', 'name', 'off', 'money'].indexOf(q.do) >= 0) index_(added ? added.fam : q.do === 'assign' || q.do === 'name' ? u.fam : '');
    return view(show && { show: show })
  })
}

/* Forgot Ghost's password? Run this from the editor (only the owner can). A one-time password appears in "Start here" and Ghost picks a new one at sign-in. */
function resetGhost() {
  locked_(() => {
    const all = users_(), id = Object.keys(all).find(i => all[i].role === 'master'), pw = once_(), s = tab_(T_START); if (!id) throw new Error('No Ghost account.');
    setPw_(all[id], pw, 1); all[id].locks = 0; saveU_(id, all[id]);
    s.getRange(5, 1, 1, 2).setNumberFormat('@').setValues([['Ghost', pw]]); log_('Zavro Haven', 'Sign-in', 'Reset a password', 'Ghost, from the script')
  })
}

/* ---------- forgot the password: a one-time key appears in the tab Keys of this sheet, which only its owner can open.
   The old password works until the key is used, so asking for somebody else changes nothing for them. ---------- */
const T_KEYS = 'Keys', keyBook_ = () => readP_('keys', { t: [], k: {} });
function keySheet_(change) {
  const s = tab_(T_KEYS), first = !s.getLastRow(); if (first) { s.getRange(1, 1, 1, 4).setValues([['When', 'Name', 'Key', 'Good until']]).setFontWeight('bold'); s.setFrozenRows(1); s.setColumnWidth(3, 260) }
  const n = s.getLastRow() - 1, R = change(n > 0 ? s.getRange(2, 1, n, 4).getValues().map(r => r.map(String)) : []).slice(0, 40);
  if (n > R.length) s.getRange(2 + R.length, 1, n - R.length, 4).clearContent(); if (R.length) s.getRange(2, 1, R.length, 4).setNumberFormat('@').setValues(R)
}
const keyAt_ = t => Utilities.formatDate(new Date(t), 'Asia/Kolkata', 'dd MMM, h:mm a'), isKey_ = x => /-\d{4}$/.test(x);
const whoIs_ = (all, n) => { n = clean_(n).toLowerCase().replace(/^ghost\.zavro$/, 'ghost'); return Object.keys(all).find(i => called_(all[i], n)) };
function forgot_(q) {
  return locked_(() => {
    const now = Date.now(), all = users_(), id = whoIs_(all, q.n), u = id && all[id], B = keyBook_(), top = u && u.role === 'master', gone = []; B.t = B.t.filter(x => x > now - 36e5);
    if (!u || u.off || u.role === 'waiting' || (B.k[id] && B.k[id].at > now - 6e4) || (!top && B.t.length >= 12)) { Utilities.sleep(1200 + Math.floor(Math.random() * 900)); return { ok: 1 } }
    Object.keys(B.k).forEach(i => { if (B.k[i].x < now) { gone.push(B.k[i].u); delete B.k[i] } });
    const key = once_(), s = rand_(); B.k[id] = { s: s, h: hash_(key, s), x: now + 18e5, at: now, n: 0, u: u.name }; if (!top) B.t.push(now);
    keySheet_(R => [[keyAt_(now), u.name, key, keyAt_(now + 18e5)]].concat(R.map(x => { if (isKey_(x[2]) && (x[1] === u.name || gone.indexOf(x[1]) >= 0)) x[2] = x[1] === u.name ? 'Replaced' : 'Too old'; return x })));
    saveP_('keys', B); return { ok: 1 }
  })
}
function unlock_(q) {
  const pw = String(q.p || ''); if (pw.length < 8 || pw.toLowerCase() === clean_(q.n).toLowerCase()) stop_('short');
  return locked_(() => {
    const all = users_(), id = whoIs_(all, q.n), u = id && all[id], B = keyBook_(), k = u && !u.off && B.k[id]; if (!k || k.x < Date.now()) { Utilities.sleep(400); stop_('nokey') }
    const mark = w => keySheet_(R => R.map(x => { if (x[1] === k.u && isKey_(x[2])) x[2] = w; return x }));
    if (!same_(hash_(String(q.k || '').trim().toLowerCase().replace(/[\s-]+/g, '-'), k.s), k.h)) { k.n++; if (k.n >= 5) { delete B.k[id]; mark('Too many wrong tries') } saveP_('keys', B); stop_('nokey') }
    delete B.k[id]; saveP_('keys', B); setPw_(u, pw, 0); u.locks = 0; saveU_(id, u); mark('Used'); forget_(u.name); log_(u.name, 'Sign-in', 'Chose a new password with a key', ''); return { ok: 1 }
  })
}
