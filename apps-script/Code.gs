/**
 * COLTECH backend — Google Apps Script bound to the COLTECH Google Sheet.
 * Handles: join form, event creation (officers), QR check-in, officer stats,
 *   and the public list of COLTECH's events on GT Engage (GET ?action=engage).
 * Setup: see README.md. Run setup() once, then Deploy > New deployment > Web app
 *   (Execute as: Me, Who has access: Anyone).
 */

const REQUIRE_GT_EMAIL = true;      // keep in sync with config.js
const CHECKIN_WINDOW_HOURS = 30;    // check-in accepted from 6 h before the event day until the end of the next day
const ENGAGE_ORG_ID = 433498;       // COLTECH's organization id on gatech.campuslabs.com/engage
const ENGAGE_CACHE_MINUTES = 30;    // how often the site's event list is refreshed from Engage

const SHEETS = {
  Members:    ['timestamp', 'name', 'email', 'major', 'year', 'hometown', 'interests'],
  Events:     ['code', 'name', 'date', 'location', 'created'],
  Attendance: ['timestamp', 'eventCode', 'eventName', 'eventDate', 'name', 'email', 'major', 'year', 'firstEvent']
};

/** Run once from the editor. Creates the tabs and an officer key, and logs the key. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(SHEETS).forEach(function (n) {
    let sh = ss.getSheetByName(n) || ss.insertSheet(n);
    if (sh.getLastRow() === 0) { sh.appendRow(SHEETS[n]); sh.setFrozenRows(1); sh.getRange(1, 1, 1, SHEETS[n].length).setFontWeight('bold'); }
  });
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty('ADMIN_KEY')) props.setProperty('ADMIN_KEY', Utilities.getUuid().replace(/-/g, '').slice(0, 20));
  Logger.log('Officer key: ' + props.getProperty('ADMIN_KEY'));
}

/** Run from the editor to replace the officer key (e.g. when the board changes). */
function rotateAdminKey() {
  PropertiesService.getScriptProperties().deleteProperty('ADMIN_KEY');
  setup();
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad_json' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    switch (body.action) {
      case 'join':        return out(join(body));
      case 'event':       return out(eventInfo(body));
      case 'checkin':     return out(checkin(body));
      case 'createEvent': return out(admin(body) || createEvent(body));
      case 'stats':       return out(admin(body) || stats());
      default:            return out({ ok: false, error: 'unknown_action' });
    }
  } catch (err) {
    return out({ ok: false, error: 'server', detail: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'engage') return out(engageEvents());
  return out({ ok: true, service: 'COLTECH' });
}

/* ---------- GT Engage events (public data, read-only) ----------
 * Reads COLTECH's public, approved events from the search Engage's own website uses.
 * It isn't an official API, so if Engage changes it this returns ok:false and the site
 * simply shows the events from config.js. Results are cached for ENGAGE_CACHE_MINUTES. */
function engageEvents() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('engage');
  if (hit) return JSON.parse(hit);
  const base = 'https://gatech.campuslabs.com/engage/api/discovery/event/search?status=Approved&organizationIds=' + ENGAGE_ORG_ID;
  const since = new Date(Date.now() - 365 * 864e5).toISOString();
  let res;
  try {
    const r = UrlFetchApp.fetch(base + '&take=30&orderByField=endsOn&orderByDirection=descending&endsAfter=' + encodeURIComponent(since), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return { ok: false, error: 'engage_' + r.getResponseCode() };
    res = engageMap(JSON.parse(r.getContentText()), new Date());
  } catch (err) {
    return { ok: false, error: 'engage_unreachable', detail: String(err).slice(0, 200) };
  }
  cache.put('engage', JSON.stringify(res), ENGAGE_CACHE_MINUTES * 60);
  return res;
}

/** Run once from the editor (as the COLTECH account) to grant the script permission to read Engage.
 *  Unlike engageEvents(), errors here are not hidden, so Google shows its Allow prompt. */
function authorizeEngage() {
  const r = UrlFetchApp.fetch('https://gatech.campuslabs.com/engage/api/discovery/organization/bykey/coltech');
  Logger.log('Engage reachable: HTTP ' + r.getResponseCode());
  CacheService.getScriptCache().remove('engage');
}

/** Keeps only what the site shows: public events, upcoming first, then the 3 most recent past ones. */
function engageMap(json, now) {
  const plain = function (h) {
    return String(h || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'")
      .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
      .replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(+n); })
      .replace(/&([a-zA-Z])(acute|tilde|uml|grave);/g, function (m, c, k) { return (c + { acute: '\u0301', tilde: '\u0303', uml: '\u0308', grave: '\u0300' }[k]).normalize('NFC'); })
      .replace(/&iexcl;/g, '¡').replace(/&iquest;/g, '¿').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
  };
  const list = (json.value || []).filter(function (v) { return v.visibility === 'Public' && v.id && v.startsOn; }).map(function (v) {
    const d = plain(v.description);
    return {
      id: v.id, name: plain(v.name).slice(0, 140), start: v.startsOn, end: v.endsOn || v.startsOn,
      place: plain(v.location).slice(0, 120),
      about: d.length > 220 ? d.slice(0, 217).replace(/\s+\S*$/, '') + '…' : d,
      image: v.imagePath ? 'https://se-images.campuslabs.com/clink/images/' + encodeURIComponent(v.imagePath) + '?preset=med-w' : '',
      url: 'https://gatech.campuslabs.com/engage/event/' + v.id
    };
  });
  const t = now.getTime();
  const upcoming = list.filter(function (v) { return new Date(v.end).getTime() >= t; })
    .sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  const past = list.filter(function (v) { return new Date(v.end).getTime() < t; })
    .sort(function (a, b) { return a.start > b.start ? -1 : 1; }).slice(0, 3);
  return { ok: true, upcoming: upcoming, past: past, updated: now.toISOString() };
}

/* ---------- helpers ---------- */
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function sheet(n) { return SpreadsheetApp.getActive().getSheetByName(n); }
function rows(n) {
  const v = sheet(n).getDataRange().getValues(); const h = v.shift();
  return v.map(function (r) { const o = {}; h.forEach(function (k, i) { o[k] = r[i]; }); return o; });
}
function clean(s, max) { s = String(s == null ? '' : s).trim().slice(0, max || 120); return /^[=+\-@]/.test(s) ? "'" + s : s; } // block formula injection
function email(s) { return String(s || '').trim().toLowerCase().slice(0, 120); }
function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && (!REQUIRE_GT_EMAIL || /@gatech\.edu$/.test(e)); }
function admin(b) {
  const k = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  return (k && b.key === k) ? null : { ok: false, error: 'bad_key' };
}
function ymd(d) { return Utilities.formatDate(d instanceof Date ? d : new Date(d), Session.getScriptTimeZone(), 'yyyy-MM-dd'); }
function findEvent(code) {
  code = String(code || '').trim().toUpperCase();
  return rows('Events').filter(function (r) { return String(r.code).toUpperCase() === code; })[0] || null;
}

/* ---------- actions ---------- */
function join(b) {
  const em = email(b.email);
  if (!validEmail(em)) return { ok: false, error: 'gt_only' };
  if (!clean(b.name)) return { ok: false, error: 'missing_name' };
  const exists = rows('Members').some(function (r) { return email(r.email) === em; });
  if (exists) return { ok: true, duplicate: true };
  sheet('Members').appendRow([new Date(), clean(b.name), em, clean(b.major), clean(b.year), clean(b.hometown), clean(b.interests, 500)]);
  return { ok: true };
}

function eventInfo(b) {
  const ev = findEvent(b.code);
  if (!ev) return { ok: false, error: 'no_event' };
  return { ok: true, name: ev.name, date: ymd(ev.date), location: ev.location, open: isOpen(ev) };
}

function isOpen(ev) {
  const start = new Date(ymd(ev.date) + 'T00:00:00'); start.setHours(start.getHours() - 6);
  const end = new Date(ymd(ev.date) + 'T00:00:00'); end.setHours(end.getHours() + 24 + CHECKIN_WINDOW_HOURS - 6);
  const now = new Date(); return now >= start && now <= end;
}

function checkin(b) {
  const ev = findEvent(b.code);
  if (!ev) return { ok: false, error: 'no_event' };
  if (!isOpen(ev)) return { ok: false, error: 'closed' };
  const em = email(b.email);
  if (!validEmail(em)) return { ok: false, error: 'gt_only' };
  const att = rows('Attendance');
  if (att.some(function (r) { return String(r.eventCode) === String(ev.code) && email(r.email) === em; })) return { ok: true, duplicate: true, event: ev.name };
  const first = !att.some(function (r) { return email(r.email) === em; });
  const mem = rows('Members').filter(function (r) { return email(r.email) === em; })[0];
  const name = clean(b.name) || (mem && mem.name) || '';
  sheet('Attendance').appendRow([new Date(), ev.code, ev.name, ymd(ev.date), name, em, clean(b.major) || (mem && mem.major) || '', clean(b.year) || (mem && mem.year) || '', first]);
  if (!mem && b.alsoJoin && name) sheet('Members').appendRow([new Date(), name, em, clean(b.major), clean(b.year), '', '']);
  return { ok: true, first: first, event: ev.name, knownMember: !!mem };
}

function createEvent(b) {
  const name = clean(b.name), date = String(b.date || '');
  if (!name || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return { ok: false, error: 'missing_fields' };
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let code;
  const used = rows('Events').map(function (r) { return r.code; });
  do { code = alphabet[Math.floor(Math.random() * 24)]; for (let i = 1; i < 6; i++) code += alphabet[Math.floor(Math.random() * alphabet.length)]; } while (used.indexOf(code) >= 0); // first char is always a letter so Sheets keeps the code as text
  sheet('Events').appendRow([code, name, date, clean(b.location), new Date()]);
  return { ok: true, code: code, name: name, date: date };
}

/** Aggregates only — no names or emails leave the sheet. */
function stats() {
  const mem = rows('Members'), ev = rows('Events'), att = rows('Attendance');
  const people = {};
  mem.forEach(function (r) { const e = email(r.email); people[e] = people[e] || { first: new Date(r.timestamp), major: r.major, year: r.year, n: 0 }; });
  att.forEach(function (r) {
    const e = email(r.email); const t = new Date(r.timestamp);
    if (!people[e]) people[e] = { first: t, major: r.major, year: r.year, n: 0 };
    if (t < people[e].first) people[e].first = t;
    people[e].n++;
  });
  const list = Object.keys(people).map(function (k) { return people[k]; });
  const byMonth = {}, byMajor = {}, byYear = {};
  list.forEach(function (p) {
    const m = Utilities.formatDate(p.first, Session.getScriptTimeZone(), 'yyyy-MM'); byMonth[m] = (byMonth[m] || 0) + 1;
    const mj = String(p.major || 'Unknown').trim() || 'Unknown'; byMajor[mj] = (byMajor[mj] || 0) + 1;
    const y = String(p.year || 'Unknown'); byYear[y] = (byYear[y] || 0) + 1;
  });
  const events = ev.map(function (e) {
    const a = att.filter(function (r) { return String(r.eventCode) === String(e.code); });
    return { code: e.code, name: e.name, date: ymd(e.date), location: e.location, count: a.length, firstTimers: a.filter(function (r) { return r.firstEvent === true; }).length };
  }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  return {
    ok: true,
    totals: {
      people: list.length, signedUp: mem.length, events: ev.length, checkins: att.length,
      returning: list.filter(function (p) { return p.n >= 2; }).length,
      attended: list.filter(function (p) { return p.n >= 1; }).length
    },
    byMonth: byMonth, byMajor: byMajor, byYear: byYear, events: events
  };
}
