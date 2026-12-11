/**
 * CSEC Recollida · Qüestionari CESC en línia per a Google Workspace
 * Genera sessions de qüestionari per a un grup, recull les respostes de l'alumnat
 * i les deixa en el format de la plantilla CSEC (Num, Nom, Gènere, P1_1…, A1…).
 *
 * AVÍS: CSEC no és una eina oficial dels autors del CESC. L'ha digitalitzada, amb l'ajuda de la IA,
 * Víctor Moreno de la Torre, psicòleg i orientador educatiu: reprodueix el qüestionari CESC
 * de Jordi Collell i Carme Escudé i el complementa (ítems 13-19 i autoinforme).
 * Codi amb llicència MIT · continguts propis CC BY 4.0.
 *
 * @OnlyCurrentDoc
 */

/* ============================================================ CONFIGURACIÓ */
var APP = {
  VERSION: '1.0',
  SESSION_HOURS: 12,        // una sessió es tanca sola passades aquestes hores
  RETENTION_DAYS: 30,       // l'esborrat automàtic elimina sessions més antigues
  MAX_STUDENTS: 35,
  MIN_STUDENTS: 3,
  PIN_TRIES: 5,             // intents de codi personal abans de bloquejar 5 minuts
  TEACHER_TRIES: 5,         // intents de clau docent abans de bloquejar 10 minuts
  TEACHER_TTL: 21600,       // durada de la sessió del docent (6 h, màxim de CacheService)
  DEFAULT_CESC_URL: ''      // adreça de l'app d'anàlisi CSEC (p. ex. la de GitHub Pages); també es pot posar des del menú
};
var SESSIONS_SHEET = 'Sessions';
var SESSIONS_HEADER = ['Codi', 'Grup', 'Versió', 'Autoinforme', 'Identificació', 'Ritme', 'Estat', 'Creada', 'Caduca', 'Tancada', 'Alumnes', 'Ítem actual', 'Docent', 'Full'];
var CTRL = ['_PIN', '_Correu', '_Dispositiu', '_Inici', '_Darrer', '_Final', '_Progres'];

var ITEMS = [
 {
  "n": 1,
  "short": "Em cau bé",
  "text": "Busca els tres nois i noies de la llista que et caiguin millor, amb qui més t'agrada o t'agradaria anar."
 },
 {
  "n": 2,
  "short": "No em cau bé",
  "text": "Ara busca els tres nois i noies que no et cauen bé. Potser la majoria dels teus companys et cauen bé, però has de triar els que no et cauen bé."
 },
 {
  "n": 3,
  "short": "Fa córrer rumors",
  "text": "Busca els tres nois i noies que parlen malament d'una persona d'amagat o escampen rumors sobre ella perquè no caigui bé als altres i no vagin amb ella."
 },
 {
  "n": 4,
  "short": "Ajuda els altres",
  "text": "Busca els tres nois i noies que fan coses bones pels altres i els ajuden a integrar-se al grup."
 },
 {
  "n": 5,
  "short": "Dona empentes",
  "text": "Busca els tres nois i noies que peguen, donen puntades de peu, empenyen o fan la traveta, intimiden o amenacen."
 },
 {
  "n": 6,
  "short": "No deixa participar",
  "text": "Busca els tres nois i noies que, quan s'enfaden amb un company, l'ignoren, fan com si no existís o li diuen que se'n vagi i no el deixen estar amb el grup d'amics."
 },
 {
  "n": 7,
  "short": "Anima els altres",
  "text": "Busca els tres nois i noies que animen els companys quan estan disgustats o tristos i els diuen coses per fer-los sentir bé."
 },
 {
  "n": 8,
  "short": "Insulta",
  "text": "Busca els tres nois i noies que insulten, ridiculitzen, es burlen o es riuen dels altres."
 },
 {
  "n": 9,
  "short": "A qui donen empentes?",
  "text": "Busca els tres nois i noies que sovint reben empentes, cops o amenaces dels altres."
 },
 {
  "n": 10,
  "short": "A qui insulten o ridiculitzen?",
  "text": "Busca els tres nois i noies a qui els altres de vegades insulten, se'n riuen o s'hi fiquen."
 },
 {
  "n": 11,
  "short": "A qui no deixen participar?",
  "text": "Busca els tres nois i noies que sovint estan sols, que no els trien per fer treballs de grup o no els conviden perquè no volen que vagin amb ells."
 },
 {
  "n": 12,
  "short": "Els meus amics i amigues",
  "text": "Busca els teus tres millors amics o amigues."
 },
 {
  "n": 13,
  "short": "Defensa els altres",
  "text": "Busca els tres nois i noies que defensen un company o una companya quan algú el molesta, l'insulta o se'n riu."
 },
 {
  "n": 14,
  "short": "Riu o fa costat a qui molesta",
  "text": "Busca els tres nois i noies que riuen, animen o fan costat a qui està molestant algú."
 },
 {
  "n": 15,
  "short": "Molesta pel mòbil o les xarxes",
  "text": "Busca els tres nois i noies que envien missatges, fotos o comentaris per molestar algú pel mòbil o les xarxes, o el treuen dels grups."
 },
 {
  "n": 16,
  "short": "A qui molesten pel mòbil o les xarxes?",
  "text": "Busca els tres nois i noies a qui molesten, ridiculitzen o deixen fora pel mòbil o les xarxes."
 },
 {
  "n": 17,
  "short": "Sovint està sol o sola",
  "text": "Busca els tres nois i noies que sovint estan sols o soles al pati, als canvis de classe o a les sortides."
 },
 {
  "n": 18,
  "short": "Té influència al grup",
  "text": "Busca els tres nois i noies a qui els altres fan més cas, que tenen més influència al grup."
 },
 {
  "n": 19,
  "short": "Faria un treball en grup amb",
  "text": "Busca els tres nois i noies amb qui t'agradaria fer un treball en grup."
 }
];
var SELF_ITEMS = [
 {
  "k": "A1",
  "short": "M'han molestat a classe",
  "text": "Aquest trimestre, quantes vegades t'han molestat, insultat o deixat de banda a classe?",
  "scale": [
   "Mai",
   "Alguna vegada",
   "Sovint",
   "Gairebé cada dia"
  ]
 },
 {
  "k": "A2",
  "short": "M'han molestat per xarxes",
  "text": "Aquest trimestre, quantes vegades t'han molestat pel mòbil o les xarxes?",
  "scale": [
   "Mai",
   "Alguna vegada",
   "Sovint",
   "Gairebé cada dia"
  ]
 },
 {
  "k": "A3",
  "short": "Em sento acceptat al grup",
  "text": "Fins a quin punt et sents a gust i acceptat o acceptada en aquest grup?",
  "scale": [
   "Gens",
   "Poc",
   "Bastant",
   "Molt"
  ]
 },
 {
  "k": "A4",
  "short": "Ho explicaria a un adult",
  "text": "Si tinguessis un problema amb companys, ho explicaries a algun adult del centre?",
  "scale": [
   "Gens probable",
   "Poc probable",
   "Bastant probable",
   "Molt probable"
  ]
 }
];

/* ============================================================ ENTRADA WEB */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var boot = {
    view: Object.prototype.hasOwnProperty.call(p, 'docent') ? 'teacher' : 'student',
    code: cleanCode_(p.s || ''),
    url: ScriptApp.getService().getUrl(),
    cescUrl: prop_('CESC_URL') || APP.DEFAULT_CESC_URL,
    version: APP.VERSION
  };
  var t = HtmlService.createTemplateFromFile('Index');
  t.boot = JSON.stringify(boot).replace(/</g, '\\u003c');
  return t.evaluate()
    .setTitle(boot.view === 'teacher' ? 'CSEC · Tauler del docent' : 'CSEC · Qüestionari')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

/* ============================================================ MENÚ DEL FULL */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('CSEC')
    .addItem('Configurar la clau del docent', 'menuSetPassword')
    .addItem('Correus de docents autoritzats', 'menuSetEmails')
    .addItem('Adreça de l\'app d\'anàlisi CSEC', 'menuSetCescUrl')
    .addSeparator()
    .addItem('Activar l\'esborrat automàtic (' + APP.RETENTION_DAYS + ' dies)', 'menuInstallPurge')
    .addItem('Esborrar ara les sessions antigues', 'menuPurgeNow')
    .addSeparator()
    .addItem('Estat de la configuració', 'menuStatus')
    .addToUi();
  ensureSessionsSheet_();
}
function menuSetPassword() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Clau del docent', 'Escriu una clau d\'almenys 8 caràcters. La necessitaran els docents per entrar al tauler. No la comparteixis amb l\'alumnat.', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var pass = String(r.getResponseText() || '');
  if (pass.length < 8) { ui.alert('La clau ha de tenir almenys 8 caràcters.'); return; }
  var salt = Utilities.getUuid();
  props_().setProperties({ T_SALT: salt, T_HASH: hashPass_(salt, pass) });
  ui.alert('Clau desada. Els docents ja poden entrar al tauler amb aquesta clau.');
}
function menuSetEmails() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Docents autoritzats', 'Correus del centre que poden entrar al tauler sense clau, separats per comes (opcional). Funciona quan l\'app es publica només per al domini del centre.\n\nActuals: ' + (prop_('T_EMAILS') || 'cap'), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var list = String(r.getResponseText() || '').split(/[,;\s]+/).map(function (x) { return x.trim().toLowerCase(); }).filter(function (x) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x); });
  props_().setProperty('T_EMAILS', list.join(','));
  ui.alert(list.length ? 'Correus desats: ' + list.join(', ') : 'S\'ha buidat la llista de correus.');
}
function menuSetCescUrl() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Adreça de CSEC', 'Enllaç de l\'aplicació d\'anàlisi que s\'obrirà des del tauler.\n\nActual: ' + (prop_('CESC_URL') || APP.DEFAULT_CESC_URL), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var url = String(r.getResponseText() || '').trim();
  if (url && !/^https:\/\//.test(url)) { ui.alert('L\'adreça ha de començar per https://'); return; }
  if (url) props_().setProperty('CESC_URL', url); else props_().deleteProperty('CESC_URL');
  ui.alert('Adreça desada.');
}
function menuInstallPurge() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'purgeOldSessions') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('purgeOldSessions').timeBased().everyDays(1).atHour(3).create();
  SpreadsheetApp.getUi().alert('Cada nit s\'esborraran les sessions de més de ' + APP.RETENTION_DAYS + ' dies.');
}
function menuPurgeNow() { var n = purgeOldSessions(); SpreadsheetApp.getUi().alert(n + ' sessions esborrades.'); }
function menuStatus() {
  var url = ''; try { url = ScriptApp.getService().getUrl() || ''; } catch (e) { }
  SpreadsheetApp.getUi().alert('CSEC Recollida ' + APP.VERSION + '\n' + "CSEC no és una eina oficial dels autors del CESC. L'ha digitalitzada, amb l'ajuda de la IA, Víctor Moreno de la Torre, psicòleg i orientador educatiu: reprodueix el qüestionari CESC de Jordi Collell i Carme Escudé i el complementa." + '\n\n' +
    'Clau del docent: ' + (prop_('T_HASH') ? 'configurada' : 'NO configurada') + '\n' +
    'Docents per correu: ' + (prop_('T_EMAILS') || 'cap') + '\n' +
    'App d\'anàlisi CSEC: ' + (prop_('CESC_URL') || APP.DEFAULT_CESC_URL || 'no configurada') + '\n' +
    'Adreça de l\'app web: ' + (url || 'encara no s\'ha implementat') + '\n' +
    'Tauler del docent: ' + (url ? url + '?docent' : '—'));
}

/* ============================================================ UTILITATS */
function props_() { return PropertiesService.getScriptProperties(); }
function prop_(k) { return props_().getProperty(k); }
function cache_() { return CacheService.getScriptCache(); }
function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function now_() { return new Date(); }
function hex_(bytes) { return bytes.map(function (b) { var v = (b < 0 ? b + 256 : b).toString(16); return v.length === 1 ? '0' + v : v; }).join(''); }
function sha_(s) { return hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)); }
function hashPass_(salt, pass) { var h = salt + '|' + pass; for (var i = 0; i < 400; i++) h = sha_(h + salt); return h; }
function secret_() {
  var s = prop_('APP_SECRET');
  if (!s) { var lock = LockService.getScriptLock(); lock.waitLock(10000); try { s = prop_('APP_SECRET'); if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); props_().setProperty('APP_SECRET', s); } } finally { lock.releaseLock(); } }
  return s;
}
function sign_(msg) { return hex_(Utilities.computeHmacSha256Signature(msg, secret_())).slice(0, 32); }
function safeEq_(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
function cleanCode_(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); }
function activeEmail_() { try { return String(Session.getActiveUser().getEmail() || '').toLowerCase(); } catch (e) { return ''; } }
function ok_(o) { o = o || {}; o.ok = true; return o; }
function fail_(msg, code) { return { ok: false, error: msg, code: code || '' }; }
function api_(fn) {
  try { return fn(); }
  catch (e) {
    if (e && e.message === 'AUTH') return fail_('La sessió del docent ha caducat. Torna a entrar.', 'AUTH');
    if (e && e.message === 'BUSY') return fail_('El servidor està ocupat. Es tornarà a provar.', 'BUSY');
    if (e && e.userMsg) return fail_(e.userMsg, e.code);
    console.error(e && e.stack || e);
    return fail_('S\'ha produït un error inesperat. Torna-ho a provar.', 'ERR');
  }
}
function userErr_(msg, code) { var e = new Error(msg); e.userMsg = msg; e.code = code || ''; return e; }
function withLock_(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) throw new Error('BUSY');
  try { return fn(); } finally { lock.releaseLock(); }
}
function itemsFor_(version, self) {
  var items = ITEMS.filter(function (i) { return version === 'ext' || i.n <= 12; });
  return { items: items, self: version === 'ext' && self ? SELF_ITEMS : [] };
}
function headerFor_(version, self) {
  var d = itemsFor_(version, self), h = ['Num', 'Nom', 'Gènere'];
  d.items.forEach(function (i) { h.push('P' + i.n + '_1', 'P' + i.n + '_2', 'P' + i.n + '_3'); });
  d.self.forEach(function (s) { h.push(s.k); });
  return h.concat(CTRL);
}
function keysFor_(version, self) {
  var d = itemsFor_(version, self);
  return d.items.map(function (i) { return 'P' + i.n; }).concat(d.self.map(function (s) { return s.k; }));
}

/* ============================================================ SESSIONS (EMMAGATZEMATGE) */
function ensureSessionsSheet_() {
  var ss = ss_(), sh = ss.getSheetByName(SESSIONS_SHEET);
  if (!sh) {
    sh = ss.insertSheet(SESSIONS_SHEET, 0);
    sh.getRange(1, 1, 1, SESSIONS_HEADER.length).setValues([SESSIONS_HEADER]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}
function sessionRow_(code) {
  var sh = ensureSessionsSheet_(), last = sh.getLastRow();
  if (last < 2) return null;
  var codes = sh.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < codes.length; i++) if (String(codes[i][0]) === code) return i + 2;
  return null;
}
function readMeta_(code, fresh) {
  code = cleanCode_(code);
  if (!code) return null;
  var c = cache_(), key = 'M_' + code;
  if (!fresh) { var hit = c.get(key); if (hit) { var m0 = JSON.parse(hit); m0.created = new Date(m0.created); m0.expires = new Date(m0.expires); return m0; } }
  var row = sessionRow_(code);
  if (!row) return null;
  var v = ensureSessionsSheet_().getRange(row, 1, 1, SESSIONS_HEADER.length).getValues()[0];
  var m = { code: code, row: row, group: String(v[1]), version: v[2] === 'ext' ? 'ext' : 'cesc', self: v[3] === true || v[3] === 'TRUE' || v[3] === 'Sí',
    ident: String(v[4]), pace: String(v[5]), state: String(v[6]), created: new Date(v[7]), expires: new Date(v[8]), n: Number(v[10]) || 0,
    item: Number(v[11]) || 1, teacher: String(v[12] || ''), sheet: String(v[13]) };
  c.put(key, JSON.stringify(m), 300);
  return m;
}
function forgetMeta_(code) { cache_().removeAll(['M_' + code, 'R_' + code]); }
function isOpen_(m) { return m && m.state === 'oberta' && now_().getTime() < m.expires.getTime(); }
function sessionSheet_(m) {
  var sh = ss_().getSheetByName(m.sheet);
  if (!sh) throw userErr_('No es troben les dades d\'aquesta sessió.', 'NOSHEET');
  return sh;
}
function colMap_(m) {
  var h = headerFor_(m.version, m.self), map = {};
  h.forEach(function (x, i) { map[x] = i + 1; });
  return { header: h, map: map };
}
function roster_(m) {
  var c = cache_(), key = 'R_' + m.code, hit = c.get(key);
  if (hit) return JSON.parse(hit);
  var sh = sessionSheet_(m), n = m.n;
  var cm = colMap_(m);
  var v = sh.getRange(2, 1, n, cm.header.length).getValues();
  var r = v.map(function (row) { return { num: Number(row[0]), nom: String(row[1]), gen: String(row[2] || ''), pin: String(row[cm.map._PIN - 1] || ''), mail: String(row[cm.map._Correu - 1] || '').toLowerCase() }; });
  c.put(key, JSON.stringify(r), 600);
  return r;
}
function newCode_() {
  var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (var t = 0; t < 50; t++) {
    var s = ''; for (var i = 0; i < 6; i++) s += A.charAt(Math.floor(Math.random() * A.length));
    if (!sessionRow_(s)) return s;
  }
  throw userErr_('No s\'ha pogut generar un codi de sessió.');
}
function newPins_(n) {
  var used = {}, out = [];
  while (out.length < n) {
    var p = String(1000 + Math.floor(Math.random() * 9000));
    if (used[p] || /^(\d)\1{3}$/.test(p) || '0123456789'.indexOf(p) >= 0 || '9876543210'.indexOf(p) >= 0) continue;
    used[p] = 1; out.push(p);
  }
  return out;
}
function parseRoster_(text) {
  var lines = String(text || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) { return l; });
  var out = [], usedNum = {}, usedName = {}, errors = [];
  lines.forEach(function (l, i) {
    var f = l.split(/\t|;/).map(function (x) { return x.trim(); });
    if (f.length === 1) { var m = l.match(/^(\d{1,2})[.)\-\s]+(.+)$/); if (m) f = [m[1], m[2]]; }
    var num = null;
    if (/^\d{1,2}$/.test(f[0])) { num = Number(f.shift()); }
    var nom = (f[0] || '').replace(/\s+/g, ' ').slice(0, 60);
    var gen = (f[1] || '').toUpperCase();
    gen = /^(N|NOI|M|H|NEN|CHICO)$/.test(gen) ? 'N' : /^(F|NOIA|D|NENA|CHICA)$/.test(gen) ? 'F' : gen ? 'A' : '';
    var mail = (f[2] || f.filter(function (x) { return /@/.test(x); })[0] || '').toLowerCase();
    if (/@/.test(f[1] || '')) { gen = ''; mail = f[1].toLowerCase(); }
    if (!nom) { errors.push('Línia ' + (i + 1) + ': falta el nom.'); return; }
    var key = nom.toLowerCase();
    if (usedName[key]) errors.push('El nom «' + nom + '» està repetit. Afegeix-hi una inicial del cognom.');
    usedName[key] = 1;
    out.push({ num: num, nom: nom, gen: gen, mail: mail });
  });
  var next = 1;
  out.forEach(function (s) {
    if (s.num == null || usedNum[s.num]) { while (usedNum[next]) next++; s.num = next; }
    usedNum[s.num] = 1;
  });
  out.sort(function (a, b) { return a.num - b.num; });
  return { students: out, errors: errors };
}

/* ============================================================ DOCENT: AUTENTICACIÓ */
function newTeacherToken_(who) {
  var t = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  cache_().put('T_' + t, who || 'docent', APP.TEACHER_TTL);
  return t;
}
function requireTeacher_(tok) {
  tok = String(tok || '');
  if (!/^[a-f0-9]{64}$/.test(tok)) throw new Error('AUTH');
  var c = cache_(), who = c.get('T_' + tok);
  if (!who) throw new Error('AUTH');
  c.put('T_' + tok, who, APP.TEACHER_TTL);
  return who;
}
function teacherEmails_() { return String(prop_('T_EMAILS') || '').split(',').filter(function (x) { return x; }); }

/** Entrada automàtica si el correu del docent és a la llista autoritzada. */
function tAuto() {
  return api_(function () {
    var email = activeEmail_();
    if (email && teacherEmails_().indexOf(email) >= 0) return ok_({ token: newTeacherToken_(email), who: email });
    return fail_('', prop_('T_HASH') ? 'NEEDPASS' : 'NOPASS');
  });
}
/** Entrada amb la clau del docent (amb límit d'intents). */
function tLogin(pass) {
  return api_(function () {
    var hash = prop_('T_HASH'), salt = prop_('T_SALT');
    if (!hash) return fail_('Encara no s\'ha configurat la clau del docent. Configura-la des del full de càlcul (menú CSEC).', 'NOPASS');
    var c = cache_(), lockedUntil = Number(c.get('TLOCK') || 0);
    if (lockedUntil > Date.now()) return fail_('Massa intents fallits. Torna-ho a provar d\'aquí a uns minuts.', 'LOCKED');
    if (!safeEq_(hashPass_(salt, String(pass || '')), hash)) {
      var n = Number(c.get('TFAIL') || 0) + 1;
      c.put('TFAIL', String(n), 600);
      if (n >= APP.TEACHER_TRIES) { c.put('TLOCK', String(Date.now() + 600000), 600); c.remove('TFAIL'); }
      return fail_('La clau no és correcta.', 'BADPASS');
    }
    c.remove('TFAIL');
    return ok_({ token: newTeacherToken_(activeEmail_() || 'docent') });
  });
}
function tLogout(tok) { return api_(function () { cache_().remove('T_' + String(tok || '')); return ok_(); }); }

/* ============================================================ DOCENT: SESSIONS */
function tList(tok) {
  return api_(function () {
    requireTeacher_(tok);
    var sh = ensureSessionsSheet_(), last = sh.getLastRow();
    if (last < 2) return ok_({ sessions: [] });
    var v = sh.getRange(2, 1, last - 1, SESSIONS_HEADER.length).getValues();
    var list = v.filter(function (r) { return r[0]; }).map(function (r) {
      var m = { code: String(r[0]), group: String(r[1]), version: r[2] === 'ext' ? 'ext' : 'cesc', self: r[3] === true || r[3] === 'TRUE', ident: String(r[4]), pace: String(r[5]), state: String(r[6]), created: new Date(r[7]), expires: new Date(r[8]), n: Number(r[10]) || 0, sheet: String(r[13]) };
      var done = 0;
      var s = ss_().getSheetByName(m.sheet);
      if (s && m.n) { var cm = colMap_(m); done = s.getRange(2, cm.map._Final, m.n, 1).getValues().filter(function (x) { return x[0] !== ''; }).length; }
      return { code: m.code, group: m.group, version: m.version, self: m.self, state: (m.state === 'oberta' && m.expires.getTime() < Date.now()) ? 'caducada' : m.state, created: m.created.getTime(), n: m.n, done: done };
    });
    list.sort(function (a, b) { return b.created - a.created; });
    return ok_({ sessions: list.slice(0, 60) });
  });
}
function tCreate(tok, d) {
  return api_(function () {
    var who = requireTeacher_(tok);
    d = d || {};
    var group = String(d.group || '').trim().slice(0, 60);
    if (!group) throw userErr_('Escriu el nom del grup.');
    var version = d.version === 'ext' ? 'ext' : 'cesc';
    var self = version === 'ext' && d.self !== false;
    var ident = ['codi', 'nom', 'google'].indexOf(d.ident) >= 0 ? d.ident : 'codi';
    var pace = d.pace === 'sincro' ? 'sincro' : 'lliure';
    var r = parseRoster_(d.roster);
    if (r.errors.length) throw userErr_(r.errors.slice(0, 3).join(' '));
    var st = r.students;
    if (st.length < APP.MIN_STUDENTS) throw userErr_('La llista ha de tenir almenys ' + APP.MIN_STUDENTS + ' alumnes.');
    if (st.length > APP.MAX_STUDENTS) throw userErr_('El CESC està pensat per a grups de ' + APP.MAX_STUDENTS + ' alumnes com a màxim.');
    if (st.some(function (s) { return s.num > 99; })) throw userErr_('Els números de llista han de ser menors de 100.');
    if (ident === 'google' && st.some(function (s) { return !s.mail; })) throw userErr_('Per identificar l\'alumnat amb el compte de Google, cada alumne ha de tenir el correu a la llista (Nom; gènere; correu).');
    return withLock_(function () {
      var code = newCode_(), name = 'CESC_' + code, pins = newPins_(st.length);
      var header = headerFor_(version, self), cm = {}; header.forEach(function (h, i) { cm[h] = i; });
      var rows = st.map(function (s, i) { var row = header.map(function () { return ''; }); row[0] = s.num; row[1] = s.nom; row[2] = s.gen; row[cm._PIN] = pins[i]; row[cm._Correu] = s.mail; row[cm._Progres] = 0; return row; });
      var sh = ss_().insertSheet(name);
      sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
      sh.getRange(2, 1, rows.length, cm._Correu + 1).setNumberFormat('@');
      sh.getRange(2, 1, rows.length, header.length).setValues(rows.map(function (r) { return r.map(function (x, j) { return j < cm._Inici ? String(x) : x; }); }));
      sh.setFrozenRows(1); sh.setFrozenColumns(2);
      try { sh.hideColumns(cm._PIN + 1, CTRL.length); } catch (e) { }
      try { sh.protect().setWarningOnly(true).setDescription('Dades del qüestionari CSEC. No les editis mentre la sessió és oberta.'); } catch (e) { }
      var created = now_(), expires = new Date(created.getTime() + APP.SESSION_HOURS * 3600000);
      ensureSessionsSheet_().appendRow([code, group, version, self, ident, pace, 'oberta', created, expires, '', st.length, 1, who, name]);
      return ok_({ code: code });
    });
  });
}
function tSession(tok, code) {
  return api_(function () {
    requireTeacher_(tok);
    var m = readMeta_(code, true);
    if (!m) throw userErr_('Aquesta sessió no existeix.');
    var cm = colMap_(m), sh = sessionSheet_(m);
    var v = sh.getRange(2, 1, m.n, cm.header.length).getValues();
    var keys = keysFor_(m.version, m.self);
    var students = v.map(function (row) {
      var fin = row[cm.map._Final - 1], dev = row[cm.map._Dispositiu - 1], prog = Number(row[cm.map._Progres - 1]) || 0;
      return { num: Number(row[0]), nom: String(row[1]), state: fin !== '' ? 'acabat' : dev !== '' ? 'en curs' : 'pendent', progress: prog, total: keys.length, last: row[cm.map._Darrer - 1] ? new Date(row[cm.map._Darrer - 1]).getTime() : 0 };
    });
    var atItem = 0;
    if (m.pace === 'sincro') { var cur = m.item; students.forEach(function (s) { if (s.progress >= cur) atItem++; }); }
    var d = itemsFor_(m.version, m.self);
    return ok_({ meta: { code: m.code, group: m.group, version: m.version, self: m.self, ident: m.ident, pace: m.pace, state: isOpen_(m) ? 'oberta' : (m.state === 'oberta' ? 'caducada' : m.state), created: m.created.getTime(), expires: m.expires.getTime(), n: m.n, item: m.item, total: keys.length },
      students: students, atItem: atItem, items: d.items.map(function (i) { return { k: 'P' + i.n, short: i.short }; }).concat(d.self.map(function (s) { return { k: s.k, short: s.short }; })),
      sheetUrl: ss_().getUrl() + '#gid=' + sh.getSheetId() });
  });
}
function tSetItem(tok, code, n) {
  return api_(function () {
    requireTeacher_(tok);
    var m = readMeta_(code, true); if (!m) throw userErr_('Aquesta sessió no existeix.');
    var total = keysFor_(m.version, m.self).length;
    n = Math.max(1, Math.min(total, Math.floor(Number(n) || 1)));
    withLock_(function () { ensureSessionsSheet_().getRange(m.row, 12).setValue(n); });
    forgetMeta_(m.code);
    cache_().put('I_' + m.code, String(n), 21600);
    return ok_({ item: n });
  });
}
function tSetState(tok, code, state) {
  return api_(function () {
    requireTeacher_(tok);
    var m = readMeta_(code, true); if (!m) throw userErr_('Aquesta sessió no existeix.');
    if (state !== 'oberta' && state !== 'tancada') throw userErr_('Estat no vàlid.');
    withLock_(function () {
      var sh = ensureSessionsSheet_();
      sh.getRange(m.row, 7).setValue(state);
      if (state === 'tancada') sh.getRange(m.row, 10).setValue(now_());
      else { sh.getRange(m.row, 9).setValue(new Date(Date.now() + APP.SESSION_HOURS * 3600000)); sh.getRange(m.row, 10).setValue(''); }
    });
    forgetMeta_(m.code);
    return ok_();
  });
}
/** Reinicia un alumne: 'acces' permet tornar a entrar (des d'un altre dispositiu); 'tot' esborra també les respostes. */
function tReset(tok, code, num, kind) {
  return api_(function () {
    requireTeacher_(tok);
    var m = readMeta_(code, true); if (!m) throw userErr_('Aquesta sessió no existeix.');
    var r = roster_(m), idx = -1;
    r.forEach(function (s, i) { if (s.num === Number(num)) idx = i; });
    if (idx < 0) throw userErr_('Alumne no trobat.');
    var cm = colMap_(m), sh = sessionSheet_(m), row = idx + 2;
    withLock_(function () {
      sh.getRange(row, cm.map._Dispositiu).setValue('');
      if (kind === 'tot') {
        var first = 4, lastData = cm.map._PIN - 1;
        if (lastData >= first) sh.getRange(row, first, 1, lastData - first + 1).setValue('');
        sh.getRange(row, cm.map._Inici, 1, 4).setValues([['', '', '', 0]]);
      } else sh.getRange(row, cm.map._Final).setValue('');
    });
    cache_().remove('D_' + m.code + '_' + num);
    return ok_();
  });
}
function tCards(tok, code) {
  return api_(function () {
    requireTeacher_(tok);
    var m = readMeta_(code, true); if (!m) throw userErr_('Aquesta sessió no existeix.');
    return ok_({ group: m.group, ident: m.ident, students: roster_(m).map(function (s) { return { num: s.num, nom: s.nom, pin: m.ident === 'codi' ? s.pin : '' }; }) });
  });
}
/** Dades en el format de la plantilla CSEC (sense columnes de control). */
function tExport(tok, code) {
  return api_(function () {
    requireTeacher_(tok);
    var m = readMeta_(code, true); if (!m) throw userErr_('Aquesta sessió no existeix.');
    var cm = colMap_(m), sh = sessionSheet_(m), width = cm.map._PIN - 1;
    var v = sh.getRange(1, 1, m.n + 1, width).getDisplayValues();
    var rows = v.map(function (row, i) { return i === 0 ? row : row.map(function (x, j) { return j === 0 ? Number(x) : x; }); });
    return ok_({ rows: rows, group: m.group, version: m.version, created: m.created.getTime() });
  });
}
function tDelete(tok, code) {
  return api_(function () {
    requireTeacher_(tok);
    var m = readMeta_(code, true); if (!m) throw userErr_('Aquesta sessió no existeix.');
    withLock_(function () { deleteSession_(m); });
    return ok_();
  });
}
function deleteSession_(m) {
  var s = ss_().getSheetByName(m.sheet); if (s) ss_().deleteSheet(s);
  var row = sessionRow_(m.code); if (row) ensureSessionsSheet_().deleteRow(row);
  forgetMeta_(m.code);
}
/** Esborra les sessions creades fa més de RETENTION_DAYS dies (s'executa amb l'activador diari). */
function purgeOldSessions() {
  var sh = ensureSessionsSheet_(), last = sh.getLastRow(), limit = Date.now() - APP.RETENTION_DAYS * 86400000, n = 0;
  if (last < 2) return 0;
  var v = sh.getRange(2, 1, last - 1, SESSIONS_HEADER.length).getValues();
  for (var i = v.length - 1; i >= 0; i--) {
    var created = new Date(v[i][7]).getTime();
    if (v[i][0] && created < limit) { var s = ss_().getSheetByName(String(v[i][13])); if (s) ss_().deleteSheet(s); sh.deleteRow(i + 2); forgetMeta_(String(v[i][0])); n++; }
  }
  return n;
}

/* ============================================================ ALUMNAT */
function publicSession_(m) {
  var d = itemsFor_(m.version, m.self);
  return { code: m.code, group: m.group, version: m.version, ident: m.ident, pace: m.pace, items: d.items, self: d.self,
    roster: roster_(m).map(function (s) { return { num: s.num, nom: s.nom }; }) };
}
/** Pas 1: l'alumne obre l'enllaç o escriu el codi de sessió. */
function stJoin(code) {
  return api_(function () {
    var m = readMeta_(code);
    if (!m) return fail_('No hi ha cap qüestionari amb aquest codi. Revisa\'l o demana\'l al docent.', 'NOCODE');
    if (!isOpen_(m)) return fail_('Aquest qüestionari està tancat.', 'CLOSED');
    return ok_({ session: publicSession_(m) });
  });
}
/** Pas 2: l'alumne tria el seu nom i, si cal, escriu el codi personal. */
function stLogin(code, num, pin, device) {
  return api_(function () {
    var m = readMeta_(code);
    if (!m) return fail_('Codi de sessió no vàlid.', 'NOCODE');
    if (!isOpen_(m)) return fail_('Aquest qüestionari està tancat.', 'CLOSED');
    device = String(device || '').replace(/[^a-zA-Z0-9]/g, '').slice(0, 40);
    if (device.length < 16) return fail_('No s\'ha pogut identificar el dispositiu. Torna a carregar la pàgina.');
    num = Number(num);
    var r = roster_(m), idx = -1;
    r.forEach(function (s, i) { if (s.num === num) idx = i; });
    if (idx < 0) return fail_('Alumne no trobat.');
    var c = cache_(), lk = 'PL_' + m.code + '_' + num;
    if (m.ident === 'codi') {
      if (Number(c.get(lk) || 0) >= APP.PIN_TRIES) return fail_('Massa intents. Espera uns minuts o demana ajuda al docent.', 'LOCKED');
      if (!safeEq_(String(pin || '').trim(), r[idx].pin)) { c.put(lk, String(Number(c.get(lk) || 0) + 1), 300); return fail_('El codi personal no és correcte.', 'BADPIN'); }
      c.remove(lk);
    } else if (m.ident === 'google') {
      var email = activeEmail_();
      if (!email) return fail_('Cal entrar amb el compte de Google del centre.', 'NOEMAIL');
      if (email !== r[idx].mail) return fail_('Aquest nom no correspon al teu compte de Google.', 'BADEMAIL');
    }
    var cm = colMap_(m), sh = sessionSheet_(m), row = idx + 2;
    var res = withLock_(function () {
      var v = sh.getRange(row, 1, 1, cm.header.length).getValues()[0];
      var curDev = String(v[cm.map._Dispositiu - 1] || '');
      if (v[cm.map._Final - 1] !== '') return { done: true };
      if (m.ident === 'nom' && curDev && curDev !== device) return { busy: true };
      if (curDev !== device) sh.getRange(row, cm.map._Dispositiu).setValue(device);
      if (v[cm.map._Inici - 1] === '') sh.getRange(row, cm.map._Inici).setValue(now_());
      return { v: v };
    });
    if (res.done) return fail_('Ja has enviat el qüestionari. Gràcies!', 'DONE');
    if (res.busy) return fail_('Aquest nom ja s\'està fent servir en un altre dispositiu. Si ets tu, avisa el docent.', 'BUSYNAME');
    c.put('D_' + m.code + '_' + num, device, 21600);
    return ok_({ token: m.code + '.' + num + '.' + device + '.' + sign_(m.code + '|' + num + '|' + device), num: num, nom: r[idx].nom, answers: answersOf_(m, cm, res.v), item: Number(c.get('I_' + m.code) || m.item) });
  });
}
function answersOf_(m, cm, v) {
  var answers = {};
  keysFor_(m.version, m.self).forEach(function (k) {
    if (k.charAt(0) === 'P') {
      var col = cm.map[k + '_1'], a = [v[col - 1], v[col], v[col + 1]].map(String).filter(function (x) { return x !== ''; });
      if (a.length) answers[k] = a.map(Number);
    } else if (String(v[cm.map[k] - 1]) !== '') answers[k] = Number(v[cm.map[k] - 1]);
  });
  return answers;
}
/** Recupera l'estat després de recarregar la pàgina al mateix dispositiu. */
function stResume(token) {
  return api_(function () {
    var t = checkToken_(token), m = t.m, r = roster_(m), idx = -1;
    r.forEach(function (s, i) { if (s.num === t.num) idx = i; });
    if (idx < 0) throw userErr_('Alumne no trobat.');
    var cm = colMap_(m), v = sessionSheet_(m).getRange(idx + 2, 1, 1, cm.header.length).getValues()[0];
    if (String(v[cm.map._Dispositiu - 1] || '') !== t.device) throw userErr_('Has entrat des d\'un altre dispositiu. Torna a entrar.', 'DEVICE');
    if (v[cm.map._Final - 1] !== '') return fail_('Ja has enviat el qüestionari. Gràcies!', 'DONE');
    return ok_({ session: publicSession_(m), num: t.num, nom: r[idx].nom, answers: answersOf_(m, cm, v), item: Number(cache_().get('I_' + m.code) || m.item) });
  });
}
function checkToken_(token) {
  var p = String(token || '').split('.');
  if (p.length !== 4) throw userErr_('Sessió no vàlida. Torna a entrar.', 'TOKEN');
  var code = cleanCode_(p[0]), num = Number(p[1]), device = p[2];
  if (!safeEq_(sign_(code + '|' + num + '|' + device), p[3])) throw userErr_('Sessió no vàlida. Torna a entrar.', 'TOKEN');
  var m = readMeta_(code);
  if (!m) throw userErr_('Aquest qüestionari ja no existeix.', 'NOCODE');
  if (!isOpen_(m)) throw userErr_('El qüestionari s\'ha tancat. Les respostes desades fins ara es conserven.', 'CLOSED');
  var dev = cache_().get('D_' + code + '_' + num);
  return { m: m, num: num, device: device, cachedDevice: dev };
}
/** Desa la resposta d'un ítem. values: llista de números de llista (màx. 3), [0] per «ningú», o valor 0-3 a l'autoinforme. */
function stSave(token, key, values, progress) {
  return api_(function () {
    var t = checkToken_(token), m = t.m, num = t.num;
    var keys = keysFor_(m.version, m.self), pos = keys.indexOf(String(key));
    if (pos < 0) throw userErr_('Ítem no vàlid.');
    if (m.pace === 'sincro') {
      var cur = Number(cache_().get('I_' + m.code) || m.item);
      if (pos + 1 > cur) throw userErr_('Espera que el docent obri aquest ítem.', 'WAIT');
    }
    var row = null, r = roster_(m);
    r.forEach(function (s, i) { if (s.num === num) row = i + 2; });
    if (!row) throw userErr_('Alumne no trobat.');
    var cm = colMap_(m), out;
    if (key.charAt(0) === 'P') {
      var nums = {}; r.forEach(function (s) { nums[s.num] = 1; });
      var list = (Array.isArray(values) ? values : []).map(Number).filter(function (x) { return isFinite(x); });
      if (list.length === 1 && list[0] === 0) out = ['0', '', ''];
      else {
        var clean = [];
        list.forEach(function (x) { if (x !== num && nums[x] && clean.indexOf(x) < 0 && clean.length < 3) clean.push(x); });
        out = [0, 1, 2].map(function (i) { return clean[i] != null ? String(clean[i]) : ''; });
      }
    } else {
      var val = Number(values);
      if (!(val >= 0 && val <= 3 && Math.floor(val) === val)) throw userErr_('Valor no vàlid.');
      out = [String(val)];
    }
    var sh = sessionSheet_(m);
    withLock_(function () {
      if (t.cachedDevice == null) {
        var dev = String(sh.getRange(row, cm.map._Dispositiu).getValue() || '');
        if (dev !== t.device) throw userErr_('Has entrat des d\'un altre dispositiu. Torna a entrar.', 'DEVICE');
        cache_().put('D_' + m.code + '_' + num, dev, 21600);
      } else if (t.cachedDevice !== t.device) throw userErr_('Has entrat des d\'un altre dispositiu. Torna a entrar.', 'DEVICE');
      if (sh.getRange(row, cm.map._Final).getValue() !== '') throw userErr_('Ja has enviat el qüestionari.', 'DONE');
      var col = key.charAt(0) === 'P' ? cm.map[key + '_1'] : cm.map[key];
      sh.getRange(row, col, 1, out.length).setValues([out]);
      var pr = Math.max(Number(sh.getRange(row, cm.map._Progres).getValue()) || 0, Math.min(keys.length, Number(progress) || pos + 1));
      sh.getRange(row, cm.map._Darrer, 1, 3).setValues([[now_(), '', pr]]);
    });
    return ok_();
  });
}
function stFinish(token) {
  return api_(function () {
    var t = checkToken_(token), m = t.m, r = roster_(m), row = null;
    r.forEach(function (s, i) { if (s.num === t.num) row = i + 2; });
    var cm = colMap_(m), sh = sessionSheet_(m);
    withLock_(function () {
      var dev = String(sh.getRange(row, cm.map._Dispositiu).getValue() || '');
      if (dev !== t.device) throw userErr_('Has entrat des d\'un altre dispositiu.', 'DEVICE');
      sh.getRange(row, cm.map._Final).setValue(now_());
    });
    return ok_();
  });
}
/** Consulta lleugera per al mode sincronitzat. */
function stState(code) {
  return api_(function () {
    code = cleanCode_(code);
    var it = cache_().get('I_' + code);
    var m = readMeta_(code);
    if (!m) return fail_('', 'NOCODE');
    return ok_({ open: isOpen_(m), item: Number(it || m.item) });
  });
}
