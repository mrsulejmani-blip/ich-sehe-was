/* ================= Ich packe meinen Koffer =================
   Ein Gerät (der «Chef») führt den Spielstand S und schickt ihn allen.
   Die anderen schicken nur, wer sie sind, ob sie bereit sind und was sie antworten.
   Geht der Chef weg, übernimmt automatisch der Nächste. */
let L = lad('spr', null) ?? (/^sq/.test(navigator.language) ? 1 : /^en/.test(navigator.language) ? 2 : 0);
const t = (k, x) => { const s = TX[k][L]; return x == null ? s : s.replace('%s', x); };
const app = document.getElementById('app'), $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', CODE_N = 5;
const saeubern = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
const codeOk = c => c.length === CODE_N && [...c].every(x => ABC.includes(x));
const TIERE = ['katze', 'hase', 'frosch', 'eule', 'ente', 'teddy', 'fisch', 'vogel', 'krabbe', 'schnecke', 'kaefer', 'falter', 'roboter', 'gespenst', 'schneemann'];
const ZWEIT = { katze: 'o', hase: 'u', teddy: 'u' };
const farbe = id => ZWEIT[id] || F[id].col[0];
const av = (a, cls = '') => bild(TIERE[a] || TIERE[0], farbe(TIERE[a] || TIERE[0]), 'av ' + cls);
const X = '<svg viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';
const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.6-5A9 9 0 1 1 8 19.6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M8.5 8c.3-1 1.500-1 1.900 0l.5 1.300-.8 1.200c.6 1.300 1.500 2.200 2.800 2.800l1.200-.9 1.400.6c.9.4.9 1.500 0 2-3 1.700-8.200-3.400-7-7z" fill="currentColor"/></svg>';

/* ---------- Ton ---------- */
let tonAn = lad('ton', 1), lesen = lad('lesen', 0), AC = null;
function ton(f, d = .15, form = 'triangle', nach = 0, laut = .16) { if (!tonAn) return; try { AC ??= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); const o = AC.createOscillator(), g = AC.createGain(), z = AC.currentTime + nach; o.type = form; o.frequency.value = f; g.gain.setValueAtTime(laut, z); g.gain.exponentialRampToValueAtTime(.001, z + d); o.connect(g).connect(AC.destination); o.start(z); o.stop(z + d); } catch {} }
const klang = { klick: () => ton(520, .06), gut: () => { ton(660, .1); ton(990, .16, 'triangle', .07); }, schlecht: () => { ton(190, .2, 'square', 0, .07); ton(130, .35, 'square', .14, .07); }, tick: () => ton(880, .06, 'sine'), dran: () => [659, 880, 1175].forEach((f, i) => ton(f, .2, 'triangle', i * .1)), rein: () => { ton(300, .12); ton(450, .2, 'triangle', .1); }, tipp: () => ton(740, .1), sieg: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => ton(f, .22, 'triangle', i * .13)) };
const sag = s => { if (!lesen) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = ['de-DE', 'sq-AL', 'en-GB'][L]; if (L === 1 && !speechSynthesis.getVoices().some(v => /^sq/.test(v.lang))) return; speechSynthesis.speak(u); } catch {} };
function konfetti(n = 70) { const c = ['#ffd23a', '#f0503a', '#fff', '#2f6bff', '#ff93bb']; for (let i = 0; i < n; i++) { const e = document.createElement('i'); e.className = 'konfetti'; e.style.cssText = `left:${Math.random() * 100}vw;background:${c[i % 5]};animation-duration:${2 + Math.random() * 2.2}s;animation-delay:${Math.random() * .8}s`; document.body.append(e); setTimeout(() => e.remove(), 5200); } }

/* ---------- Wörter vergleichen ---------- */
const putz = s => String(s).normalize('NFC').replace(/[.!?«»"„“”]+/g, ' ').replace(/^\s*(ich\s+packe\s+(in\s+)?mein\S*\s+koffer\s+)?(und\s+)?(ich\s+)?(nehme\s+)?/i, '').replace(/\s+mit\s*$/i, '').replace(/\s+/g, ' ').trim();
const ARTIKEL = /^(einen|eine|einem|ein|den|der|die|das|meinen|meine|mein|një|nje|the|an|a|some|my)\s+(?=\S)/i;
const ohneArt = s => putz(s).replace(ARTIKEL, '').trim();
const norm = s => ohneArt(s).toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]/gu, '').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/ph/g, 'f').replace(/ie/g, 'i').replace(/ck/g, 'k').replace(/tz/g, 'z').replace(/dt/g, 't').replace(/([aeiou])h/g, '$1').replace(/y/g, 'i').replace(/(.)\1+/g, '$1');
const abstand = (a, b) => { let v = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(n[j - 1] + 1, v[j] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = n; } return v[b.length]; };
const gleich = (a, b) => { const x = norm(a), y = norm(b); if (!x || !y) return false; if (x === y) return true; const n = Math.max(x.length, y.length); if (n <= 4 || x[0] !== y[0]) return false; return abstand(x, y) <= (n <= 8 ? 1 : 2); };
const FIGWORT = {}; FIG.forEach(f => [f[1], f[2], f[3]].forEach(w => { FIGWORT[norm(w)] ??= f[0]; }));
Object.assign(FIGWORT, { [norm('Hut')]: 'muetze', [norm('Schuhe')]: 'schuh', [norm('Socken')]: 'socke', [norm('Karotte')]: 'ruebli', [norm('Eis')]: 'glace', [norm('Kuchen')]: 'torte', [norm('Schirm')]: 'schirm', [norm('Kappe')]: 'muetze', [norm('Shirt')]: 'shirt', [norm('Hemd')]: 'shirt', [norm('Sonnenbrille')]: 'brille', [norm('Teddybär')]: 'teddy', [norm('Bär')]: 'teddy', [norm('Fussball')]: 'ball', [norm('Buntstift')]: 'stift', [norm('Bleistift')]: 'stift', [norm('Tannenbaum')]: 'tanne', [norm('Becher')]: 'tasse' });
const artikelVon = id => ({ der: 'einen', die: 'eine', das: 'ein' })[F[id].n[0].split(' ')[0]] || '';
const figName = id => L ? F[id].n[L] : F[id].n[0].replace(/^\S+ /, '');
const dingText = d => d.b && d.f ? (L ? figName(d.b) : `${artikelVon(d.b)} ${figName(d.b)}`) : (L || !d.a ? d.w : `${d.a} ${d.w}`);
const marke = w => `<svg viewBox="-6 -8 112 112" aria-hidden="true"><g stroke="#0f2b33" stroke-width="4" stroke-linejoin="round"><path d="M50 14q-6-20 14-18" fill="none"/><path d="M28 12h44l14 20v62H14V32z" fill="#ffd23a"/><circle cx="50" cy="27" r="6" fill="#fff"/></g><text x="50" y="78" text-anchor="middle" font-family="Titan,sans-serif" font-size="40" fill="#0f2b33">${esc([...w][0]?.toUpperCase() || '?')}</text></svg>`;
const dingBild = d => d.b ? bild(d.b, farbe(d.b)) : marke(d.w);
const dingListe = D => `<div class="dinge">${D.map((d, i) => `<div class="ding">${dingBild(d)}${i + 1}. ${esc(d.b && d.f ? figName(d.b) : d.w)}</div>`).join('')}</div>`;

/* ---------- Koffer ---------- */
function koffer(offen, dinge = [], zahl = '') {
  const st = 'stroke="#0f2b33" stroke-width="7" stroke-linejoin="round"';
  if (!offen) return `<svg class="koffer" viewBox="0 0 400 300" aria-hidden="true"><path d="M146 56V30q0-18 18-18h72q18 0 18 18v26" fill="none" stroke="#0f2b33" stroke-width="26"/><path d="M146 56V30q0-18 18-18h72q18 0 18 18v26" fill="none" stroke="#ffd23a" stroke-width="12"/><rect x="14" y="52" width="372" height="236" rx="34" fill="#f0503a" ${st}/><path d="M18 168h364" stroke="#0f2b33" stroke-width="7"/><path d="M18 176h364v78q0 30-32 30H50q-32 0-32-30z" fill="#c93523"/><rect x="70" y="52" width="34" height="236" fill="#ffd23a" ${st}/><rect x="296" y="52" width="34" height="236" fill="#ffd23a" ${st}/><rect x="60" y="150" width="54" height="38" rx="8" fill="#fff" ${st}/><rect x="286" y="150" width="54" height="38" rx="8" fill="#fff" ${st}/><circle cx="200" cy="170" r="56" fill="#fffaf0" ${st}/><text x="200" y="194" text-anchor="middle" font-family="Titan,sans-serif" font-size="66" fill="#0f2b33">${zahl}</text></svg>`;
  const n = dinge.slice(-7), b = 310 / Math.max(3, n.length);
  return `<svg class="koffer" viewBox="0 0 400 400" aria-hidden="true"><path d="M26 236V60q0-34 34-34h280q34 0 34 34v176z" fill="#c93523" ${st}/><path d="M48 236V72q0-24 24-24h256q24 0 24 24v164z" fill="#ffe9b0" stroke="#0f2b33" stroke-width="5"/><g stroke="#f7d588" stroke-width="9"><path d="M96 52v180M148 52v180M200 52v180M252 52v180M304 52v180"/></g>${n.map((d, i) => { const g = Math.min(1.7, b / 56), x = 200 + (i - (n.length - 1) / 2) * b - 50 * g, y = 186 + (i % 2 ? -62 : 0) - 50 * g; return `<svg x="${x}" y="${y}" width="${112 * g}" height="${112 * g}" viewBox="-6 -8 112 112"><g transform="rotate(${[-9, 7, -4, 10][i % 4]} 50 50)">${dingBild(d).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`; }).join('')}<path d="M10 232h380v106q0 40-40 40H50q-40 0-40-40z" fill="#f0503a" ${st}/><path d="M14 236h372v18H14z" fill="#ffd23a" stroke="#0f2b33" stroke-width="5"/><path d="M152 300v-8q0-14 14-14h68q14 0 14 14v8" fill="none" stroke="#0f2b33" stroke-width="22"/><path d="M152 300v-8q0-14 14-14h68q14 0 14 14v8" fill="none" stroke="#ffd23a" stroke-width="9"/><rect x="62" y="262" width="44" height="40" rx="8" fill="#fff" stroke="#0f2b33" stroke-width="6"/><rect x="294" y="262" width="44" height="40" rx="8" fill="#fff" stroke="#0f2b33" stroke-width="6"/></svg>`;
}

/* ---------- Startseiten ---------- */
const ich = { n: lad('name', ''), a: lad('figur', Math.floor(Math.random() * TIERE.length)) };
let LV = null, uhr = 0, schirm = '', einCode = '';
const kopf = ti => `<div class="kopf"><button class="kn x" data-a="heim" aria-label="${t('zurueck')}"><svg viewBox="0 0 20 20"><path d="M13 3L6 10l7 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h2>${ti}</h2></div>`;
const ichFeld = () => `<label class="sp" style="gap:6px"><h3>${t('name')}</h3><input id="name" class="feld" maxlength="14" autocomplete="given-name" enterkeyhint="done" value="${esc(ich.n)}"></label><p class="fehler" id="f0" role="alert"></p><h3>${t('figur')}</h3><div class="tiere">${TIERE.map((x, i) => `<button type="button" data-a="figur" data-v="${i}" aria-pressed="${i === ich.a}" aria-label="${esc(figName(x))}">${bild(x, farbe(x))}</button>`).join('')}</div>`;
const SEITEN = {
  start: () => `<div class="start"><div class="bild">${koffer(true, ['ball', 'teddy', 'banane', 'brille', 'ente'].map(b => ({ b })))}</div><h1>${t('titel')}</h1><div class="knoepfe"><p class="satz" style="color:var(--auf)">${t('unter')}</p><button class="kn haupt" data-a="geh" data-v="neu">${t('neu')}</button><button class="kn voll" data-a="geh" data-v="code">${t('mitcode')}</button></div><div class="fusszeile"><button class="kn klein" data-a="geh" data-v="regeln">${t('regeln')}</button><button class="kn klein" data-a="ton">${t(tonAn ? 'tonan' : 'tonaus')}</button>${['Deutsch', 'Shqip', 'English'].map((x, i) => `<button class="kn klein" data-a="spr" data-v="${i}" aria-pressed="${L === i}">${x}</button>`).join('')}</div></div>`,
  neu: () => `${kopf(t('neu'))}<form class="karte sp" data-f="neu" style="width:min(100%,520px);margin:0 auto">${ichFeld()}<button class="kn haupt">${t('oeffnen')}</button></form>`,
  code: () => `${kopf(einCode ? t('eingeladen') : t('mitcode'))}<form class="karte sp" data-f="rein" style="width:min(100%,520px);margin:0 auto"><label class="sp" style="gap:6px"><h3>${t('code')}</h3><input id="code" class="feld code" maxlength="8" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="ABC23" value="${esc(einCode)}"></label><p class="fehler" id="f1" role="alert"></p>${ichFeld()}<button class="kn haupt">${t('rein')}</button></form>`,
  regeln: () => `${kopf(t('regeln'))}<div class="karte sp" style="width:min(100%,560px);margin:0 auto">${['r1', 'r2', 'r3', 'r4', 'r5'].map((k, i) => `<div class="rz">${bild(['ball', 'banane', 'zug', 'kaktus', 'krone'][i], farbe(['ball', 'banane', 'zug', 'kaktus', 'krone'][i]), 'av')}<span style="font-weight:700">${t(k)}</span></div>`).join('')}</div>`,
  verbinden: () => `<div class="voll-mitte"><div class="wippe" style="width:200px">${koffer(false, [], '…')}</div><h2>${t('verbinde')}</h2></div>`
};
function geh(s) { schirm = s; scrollTo(0, 0); app.innerHTML = SEITEN[s](); }

/* ---------- Lobby auf und zu ---------- */
const binChef = () => LV?.S?.chef === MEINE_ID, jetztR = () => Date.now() + (LV?.off || 0);
const neuerCode = () => [...crypto.getRandomValues(new Uint32Array(CODE_N))].map(x => ABC[x % ABC.length]).join('');
const link = () => location.origin + location.pathname + '#' + LV.code;
function lobbyAuf(code, neu) {
  geh('verbinden'); const alt = lad('lobby', null), wieder = !neu && alt && alt.code === code && Date.now() - alt.zeit < 7200000 ? alt : null;
  LV = { code, da: {}, off: wieder?.off || 0, off0: !wieder, rtt: 1e9, n: 0, start: Date.now(), M: { n: ich.n, a: ich.a, be: 0, z: null }, S: null, key: '', sZeit: Date.now(), wv: -1, letzterTakt: Date.now() };
  if (neu) LV.S = { v: 1, term: 1, chef: MEINE_ID, o: 0, opt: lad('opt', { art: 'wort', zeit: 30, leben: 1 }), sp: {}, ph: 'lobby', gspl: 0, D: [], z: 0, dran: null, k: 0, gez: 0, siege: {}, ban: {}, t0: Date.now() };
  else if (wieder?.S?.chef === MEINE_ID) { LV.S = wieder.S; LV.S.v += 20; LV.S.t0 = Math.max(LV.S.t0, jetztR() - 1000); }
  if (LV.S) daRein(MEINE_ID, LV.M);
  try { history.replaceState(null, '', '#' + code); } catch {}
  Netz.auf(code, nachricht).catch(() => {}); clearInterval(uhr); uhr = setInterval(takt, 100); wach();
}
const wach = () => { try { navigator.wakeLock?.request('screen').then(w => LV ? (LV.wach = w) : w.release()).catch(() => {}); } catch {} };
document.addEventListener('visibilitychange', () => { if (LV && !document.hidden) { wach(); LV.n = 0; LV.daZeit = 0; } });
function lobbyZu(still) {
  if (!LV) return; clearInterval(uhr); if (Netz.da() && !still) { const lauf = Netz.lauf; Netz.send({ t: 'weg' }).then(() => setTimeout(() => { if (!LV && Netz.lauf === lauf) Netz.zu(); }, 400)); } else Netz.zu();
  try { LV.wach?.release(); } catch {} LV = null; mer('lobby', null); $('#netzweg').hidden = true; $('.frage')?.remove(); try { history.replaceState(null, '', location.pathname); } catch {}
}
const merken = () => { if (LV?.S) mer('lobby', { code: LV.code, off: LV.off, zeit: Date.now(), S: LV.S }); };

function nachricht(m) {
  if (!LV) return; const S = LV.S;
  if (m.t === 'stand') {
    const n = m.S; if (S && (n.term < S.term || (n.term === S.term && (n.chef === S.chef ? n.v < S.v : n.chef > S.chef)))) return;
    if (LV.off0) { LV.off = m.j - Date.now(); LV.off0 = false; }
    if (n.ban[MEINE_ID]) { lobbyZu(true); geh('start'); melde(t('entfernt')); return; }
    LV.S = n; LV.sZeit = Date.now(); if (S) kommtGeht(S, n); merken();
  } else if (m.t === 'da') {
    LV.da[m.v] = { s: m.s, zeit: Date.now() }; if (binChef()) { daRein(m.v, m.s); if (m.c) Netz.send({ t: 'uhr', an: m.v, c: m.c, j: jetztR() }); }
  } else if (m.t === 'uhr' && m.an === MEINE_ID) { const j = Date.now(), r = j - m.c; if (r < LV.rtt + 15) { LV.rtt = r; LV.off = m.j - (m.c + j) / 2; } }
  else if (m.t === 'weg') { delete LV.da[m.v]; if (S && S.chef === m.v) { LV.sZeit = Date.now() - 9000; LV.chefFort = m.v; } else if (binChef()) istFort(m.v); }
}
const sendDa = () => { const u = LV.n < 6 || LV.n % 6 === 0; LV.n++; LV.daZeit = Date.now(); Netz.send({ t: 'da', s: LV.M, ...(u && !binChef() ? { c: Date.now() } : {}) }); if (binChef()) daRein(MEINE_ID, LV.M); };
const ruf = () => { const S = LV.S; S.v++; LV.sZeit = LV.rufZeit = Date.now(); Netz.send({ t: 'stand', S, j: jetztR() }); merken(); };
function kommtGeht(a, n) { for (const i in n.sp) if (!a.sp[i] && i !== MEINE_ID) { melde(t('kam', n.sp[i].n)); klang.tipp(); } for (const i in a.sp) if (!n.sp[i]) melde(t('ging', a.sp[i].n)); }
function melde(s) { let m = $('#meldung'); if (!m) { m = document.createElement('div'); m.id = 'meldung'; m.setAttribute('role', 'status'); document.body.append(m); } m.textContent = s; m.className = ''; void m.offsetWidth; m.className = 'an'; }

/* ---------- Chef: führt das Spiel ---------- */
const MAX = 30, VOR = 4, PACK = 3.4, AUS = 5.200, KARTEN = 24;
const reihe = S => Object.keys(S.sp).sort((a, b) => S.sp[a].o - S.sp[b].o);
const lebt = S => reihe(S).filter(i => !S.sp[i].zu && !S.sp[i].raus);
const pause = S => S.ph === 'lobby' || S.ph === 'ende';
const phase = (ph, extra = {}) => { Object.assign(LV.S, { ph, t0: jetztR() }, extra); ruf(); };
function daRein(id, s) {
  const S = LV.S; if (S.ban[id]) return; let p = S.sp[id], neu = false;
  if (!p) { if (Object.keys(S.sp).length >= MAX) return; p = S.sp[id] = { n: '', a: 0, o: ++S.o, on: 1, be: 0, L: 0, zu: pause(S) || S.ph === 'vor' ? 0 : 1, raus: 0 }; neu = true; if (id !== MEINE_ID) { melde(t('kam', String(s.n).slice(0, 14))); klang.tipp(); } }
  const n = String(s.n || '?').slice(0, 14), a = Math.max(0, Math.min(TIERE.length - 1, s.a | 0)), be = (pause(S) || S.ph === 'vor') && s.be === S.gspl + 1 ? 1 : 0;
  if (p.n !== n || p.a !== a || p.be !== be || !p.on) { Object.assign(p, { n, a, be, on: 1 }); neu = true; }
  const v = S.v; if (s.z) antworten(id, s.z);
  if (neu && S.v === v) ruf();
}
function istFort(id) {
  const S = LV.S, p = S.sp[id]; if (!p) return;
  if (pause(S) || S.ph === 'vor') { delete S.sp[id]; ruf(); return; }
  p.on = 0; if (p.zu || p.raus) { ruf(); return; }
  if (S.ph === 'zug' && S.dran === id) ausscheiden('weg'); else { p.raus = ++S.rn; if (lebt(S).length < 2 && S.ph !== 'aus') ende(); else ruf(); }
}
function spielAn() {
  const S = LV.S, l = reihe(S); S.gspl++; mer('opt', S.opt);
  for (const i of l) Object.assign(S.sp[i], { L: S.opt.leben, raus: 0, zu: 0, be: 0 });
  Object.assign(S, { D: [], rn: 0, fehler: null, letzt: null, karten: mischen(FIG.map(f => f[0]).filter(i => i !== 'gespenst' && i !== 'kaefer'), zahlAus(zufall(4))).slice(0, KARTEN) });
  zug(l[(S.gspl - 1) % l.length]);
}
function zug(id) { phase('zug', { dran: id, z: LV.S.z + 1, k: 0, gez: 0, letzt: null, wegSeit: 0 }); }
function naechster() { const S = LV.S, l = lebt(S); if (l.length < 2 || S.D.length >= (S.opt.art === 'bild' ? KARTEN : 60)) return ende(); const o = S.sp[S.dran]?.o ?? 0; zug(l.find(i => S.sp[i].o > o) || l[0]); }
function ende() { const S = LV.S, l = lebt(S); l.forEach(i => { S.siege[i] = (S.siege[i] || 0) + 1; }); phase('ende', { sieger: l }); }
function ausscheiden(grund, war = null) { const S = LV.S, p = S.sp[S.dran]; if (p) p.raus = ++S.rn; phase('aus', { fehler: { id: S.dran, n: p?.n || '', grund, war, soll: S.k < S.D.length ? S.D[S.k] : null, nr: S.k + 1 } }); }
const passt = (S, e, d) => S.opt.art === 'bild' ? e.b === d.b : gleich(e.w, d.w);
function antworten(id, z) { // z.l = alle Antworten dieses Zuges, der Reihe nach
  const S = LV.S; if (S.ph !== 'zug' || id !== S.dran || z.z !== S.z || !Array.isArray(z.l)) return; let neu = false;
  while (S.ph === 'zug' && S.gez < z.l.length) {
    const e = z.l[S.gez]; S.gez++; neu = true; if (!e) continue;
    const w = String(e.w || '').slice(0, 40);
    if (S.k < S.D.length) {
      const ok = passt(S, e, S.D[S.k]); S.letzt = { nr: S.gez, w, b: e.b, ok: ok ? 1 : 0 }; S.t0 = jetztR();
      if (ok) S.k++;
      else if (--S.sp[id].L <= 0) { ausscheiden(S.D.some(d => passt(S, e, d)) ? 'tausch' : 'falsch', { w, b: e.b }); return; }
    } else {
      if (S.opt.art === 'bild' ? !S.karten.includes(e.b) || S.D.some(d => d.b === e.b) : !norm(w) || S.D.some(d => gleich(d.w, w))) continue;
      S.D.push(S.opt.art === 'bild' ? { b: e.b, f: 1, von: id } : { w, a: ['einen', 'eine', 'ein'].includes(e.a) ? e.a : '', b: FIGWORT[norm(w)] || null, von: id });
      phase('gepackt'); return;
    }
  }
  if (neu) ruf();
}
function chefTakt() {
  const S = LV.S, s = (jetztR() - S.t0) / 1000, j = Date.now(); let neu = false;
  for (const i in S.sp) { if (i === MEINE_ID) continue; const still = j - (LV.da[i]?.zeit ?? LV.start), on = still < 12000 ? 1 : 0; if (S.sp[i].on && !on) { S.sp[i].on = 0; neu = true; } if (still > 60000 && pause(S)) { delete S.sp[i]; neu = true; } }
  const l = Object.values(S.sp), alle = l.length > 1 && l.every(p => p.be);
  if (pause(S) && alle) phase('vor');
  else if (S.ph === 'vor') { if (!alle) phase('lobby'); else if (s >= VOR) spielAn(); }
  else if (S.ph === 'zug') {
    const p = S.sp[S.dran]; if (!p) naechster();
    else if (S.opt.zeit && s > S.opt.zeit + .9) ausscheiden('zeit');
    else if (!S.opt.zeit && !p.on) { S.wegSeit ||= j; if (j - S.wegSeit > 25000) ausscheiden('weg'); } else S.wegSeit = 0;
  }
  else if (S.ph === 'gepackt' && s >= PACK) naechster();
  else if (S.ph === 'aus' && s >= AUS) naechster();
  if (neu || j - (LV.rufZeit || 0) > 1600) ruf();
}
const zahlAus = h => parseInt(h, 16) >>> 0;
function mischen(a, seed) { a = [...a]; let h = seed || 1; for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0; const k = (h ^ (h >>> 13)) >>> 0; const q = k % (i + 1);[a[i], a[q]] = [a[q], a[i]]; } return a; }

/* ---------- Takt auf jedem Handy ---------- */
function takt() {
  if (!LV) return; const j = Date.now(), da = Netz.da();
  if (j - LV.letzterTakt > 3000 || (da && !LV.warDa)) { LV.sZeit = j; for (const i in LV.da) LV.da[i].zeit = j; if (binChef()) LV.start = j; } // Handy war im Hintergrund
  LV.letzterTakt = j; LV.warDa = da; if (da) LV.netzSeit = j;
  const nw = $('#netzweg'), weg = !!LV.S && j - (LV.netzSeit || LV.start) > 4000; if (nw.hidden === weg) { nw.hidden = !weg; nw.textContent = t('netzweg'); }
  const S0 = LV.S, offen = S0?.ph === 'zug' && S0.dran === MEINE_ID && LV.M.z?.z === S0.z && LV.M.z.l.length > S0.gez;
  if (j - (LV.daZeit || 0) > (offen || LV.n < 6 ? 500 : 2500) && da) sendDa();
  if (!LV.S) { if (j - LV.start > 9000) { const k = da ? 'leer' : 'keinnetz'; if (schirm !== k) { schirm = k; app.innerHTML = `<div class="voll-mitte"><div class="wippe" style="width:170px">${koffer(false, [], '?')}</div><h2>${t(k)}</h2><div class="tafel titan" style="font-size:30px">${LV.code}</div><p style="max-width:360px">${t(k + '2')}</p><button class="kn" data-a="heim">${t('zurueck')}</button></div>`; } } return; }
  if (binChef()) chefTakt();
  else if (j - LV.sZeit > 9000 && da) { // Chef weg: der Nächste übernimmt
    const l = reihe(LV.S).filter(i => i !== LV.S.chef && (i === MEINE_ID || j - (LV.da[i]?.zeit || 0) < 7000)), k = l.indexOf(MEINE_ID);
    if (k >= 0 && j - LV.sZeit > 9000 + k * 3000) { const S = LV.S, c = S.chef; S.term++; S.chef = MEINE_ID; for (const i in S.sp) LV.da[i] ??= { zeit: j - (i === c ? 9000 : 0), s: {} }; ruf(); if (LV.chefFort === c) istFort(c); }
  }
  if (LV?.S) malen_();
}

/* ---------- Anzeige ---------- */
const setze = (sel, h) => { const e = $(sel); if (e && e.alt !== h) { e.alt = h; e.innerHTML = h; } };
const nm = id => esc(LV.S.sp[id]?.n || '?');
function malen_() {
  const S = LV.S, s = Math.max(0, (jetztR() - S.t0) / 1000), mein = S.ph === 'zug' && S.dran === MEINE_ID;
  if (mein) { if (LV.M.z?.z !== S.z || LV.M.z.g !== S.gspl) LV.M.z = { z: S.z, g: S.gspl, l: [] }; while (LV.M.z.l.length < S.gez) LV.M.z.l.push(null); }
  const key = S.ph === 'lobby' ? 'lobby' : `${S.ph}/${S.gspl}/${S.z}/${L}`;
  if (key !== LV.key) { const vor = LV.key; LV.key = key; LV.wv = -1; LV.ln = S.letzt?.nr || 0; schirm = 'live'; $('.frage')?.remove(); neuMalen(S, mein, vor); }
  if (LV.wv !== S.v) { LV.wv = S.v; if (S.ph === 'lobby') lobbyNeu(S); if (S.ph === 'ende') endeNeu(S); setze('#wer', werHTML(S)); if (S.ph === 'zug') zugNeu(S, mein); }
  const z = $('#zahl'); if (z) { const x = String(Math.max(1, Math.ceil(VOR - s))); if (z.textContent !== x) { z.textContent = x; klang.tick(); } }
  if (S.ph === 'zug' && S.opt.zeit) { const r = Math.max(0, 1 - s / S.opt.zeit), b = $('.zeit i'); if (b) { b.style.transform = `scaleX(${r})`; b.parentElement.classList.toggle('eng', r < .3); } const u = Math.ceil(S.opt.zeit - s); if (mein && u <= 5 && u > 0 && u !== LV.u) klang.tick(); LV.u = u; }
}
const werHTML = S => reihe(S).filter(i => !S.sp[i].zu).map(i => { const p = S.sp[i]; return `<div class="wr ${S.dran === i && S.ph === 'zug' ? 'dran' : ''} ${p.raus ? 'raus' : ''}">${av(p.a)}${S.opt.leben > 1 && !p.raus ? `<i>${p.L}</i>` : ''}<span>${esc(p.n)}</span></div>`; }).join('');
const leiste = (S, ti) => `<div class="kopf"><button class="kn x" data-a="frag" aria-label="${t('wirklich')}">${X}</button><b class="titan" style="font-size:22px">${ti}</b></div><div class="wer" id="wer"></div>`;
const status = S => { const p = S.sp[MEINE_ID]; return p?.zu ? `<p>${t('schaust')}</p>` : p?.raus ? `<p>${t('bistraus')}</p>` : ''; };
function neuMalen(S, mein, vor) {
  scrollTo(0, 0); const ph = S.ph;
  if (ph === 'lobby') { app.innerHTML = lobbyHTML(); return; }
  if (ph === 'vor') { app.innerHTML = `<div class="voll-mitte"><h2 style="font-size:32px">${t('gleich')}</h2><div class="zahl" id="zahl"></div><div class="wippe" style="width:210px">${koffer(false, [], '')}</div></div>`; return; }
  if (ph === 'zug') {
    if (mein) { klang.dran(); try { navigator.vibrate?.(180); } catch {} }
    const eingabe = S.opt.art === 'bild' ? `<div class="karten">${mischen(S.karten, S.z * 7919 + S.gspl * 31).map(b => `<button data-a="karte" data-v="${b}" aria-label="${esc(figName(b))}">${bild(b, farbe(b))}</button>`).join('')}</div>` : `<form class="sp" data-f="wort"><div class="wahl" id="art" hidden>${['einen', 'eine', 'ein', ''].map(a => `<button type="button" class="kn klein" data-a="art" data-v="${a}" aria-pressed="${a === ''}">${a || '–'}</button>`).join('')}</div><div class="ein"><input id="wort" class="feld" maxlength="400" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="send"><button class="kn">${t('ok')}</button></div></form>`;
    app.innerHTML = `${leiste(S, mein ? t('dudran') : t('istdran', nm(S.dran)))}${S.opt.zeit ? '<div class="zeit"><i></i></div>' : ''}` + (mein
      ? `<section class="karte sp" id="zugk"><p class="leise">${t('anfang')}</p><h2 id="frage"></h2><div class="punkte" id="fort"></div>${eingabe}<p class="fehler" id="f2" role="alert"></p></section>${S.opt.art === 'bild' ? '' : `<div class="buehne klein">${koffer(false, [], S.D.length)}</div>`}`
      : `<div class="buehne"><div class="wippe">${av(S.sp[S.dran]?.a, 'gross')}</div><p class="satz">${t('anfang')}</p><div class="blase" id="blase"></div><div class="punkte" id="fort"></div>${koffer(false, [], S.D.length)}<p><b>${S.D.length}</b> ${t('imkoffer')}</p>${status(S)}</div>`);
    if (mein) { artikelWahl = null; $('#wort')?.focus(); } return;
  }
  if (ph === 'gepackt') {
    const d = S.D.at(-1); klang.rein(); sag(`${S.sp[d.von]?.n}: ${satzVon(d, S.D.length)}`);
    app.innerHTML = `${leiste(S, t('packtein', nm(d.von)))}<div class="buehne"><div class="gross-ding">${dingBild(d)}</div><p class="satz">${esc(satzVon(d, S.D.length)).replace(esc(dingText(d)), x => `<b class="titan" style="font-size:27px;display:block;margin:4px 0">${x}</b>`)}</p>${koffer(false, [], S.D.length)}</div>`; return;
  }
  if (ph === 'aus') {
    const f = S.fehler, ichs = f.id === MEINE_ID; klang.schlecht(); if (ichs) try { navigator.vibrate?.([120, 80, 220]); } catch {}
    const klein = (d, k) => `<div><p class="leise">${t(k)}</p><div class="gross-ding" style="zoom:.7">${dingBild(d)}</div><h3>${esc(d.b && !d.w ? figName(d.b) : d.w)}</h3></div>`;
    app.innerHTML = `${leiste(S, t('g_' + f.grund))}<section class="karte sp mitte"><div class="wackel">${av(S.sp[f.id]?.a ?? 0, 'gross')}</div><h2>${ichs ? t('duraus') : t('scheidet', esc(f.n))}</h2><div style="display:flex;gap:26px;justify-content:center;flex-wrap:wrap">${f.war ? klein({ w: f.war.w || '', b: S.opt.art === 'bild' ? f.war.b : FIGWORT[norm(f.war.w)] }, 'gesagt') : ''}${f.soll ? klein(f.soll, 'richtigw') : ''}</div></section>`; return;
  }
  if (ph === 'ende') {
    const l = S.sieger, ichs = l.includes(MEINE_ID); klang.sieg(); if (vor) konfetti(ichs ? 110 : 60);
    app.innerHTML = `${leiste(S, '')}<div class="seite"><section class="karte sp mitte"><div style="position:relative;padding-top:34px">${l.length === 1 ? `<div style="position:absolute;left:0;right:0;top:-14px;display:grid;place-items:center">${bild('krone', 'g').replace('class=""', 'width="62"')}</div>` : ''}<div class="wippe" style="display:flex">${(l.length ? l.slice(0, 5) : []).map(i => av(S.sp[i]?.a ?? 0, 'gross')).join('')}</div></div><h2 style="font-size:32px">${l.length > 1 ? t('allegew') : !l.length ? t('niemand') : ichs ? t('dugew') : t('gewinnt', nm(l[0]))}</h2><div id="bereitz" class="sp" style="width:100%"></div></section><section class="karte sp"><h3>${t('rangl')}</h3><div class="rang" id="rang"></div></section><section class="karte sp"><h3>${t('warallesdrin')} (${S.D.length})</h3>${dingListe(S.D)}</section></div>`;
    $('#wer').remove(); return;
  }
}
const satzVon = (d, n) => { const x = dingText(d), m = n > 1 ? ['… und ', '… dhe ', '… and '][L] : ''; return L === 1 ? `Po bëj valixhen dhe po marr ${m}${x}.` : L === 2 ? `I packed my suitcase and took ${m}${x}.` : `Ich packe meinen Koffer und nehme ${m}${x} mit.`; };

/* Stand während eines Zuges */
let artikelWahl = null;
const meinK = S => Math.min(S.D.length, S.k + Math.max(0, LV.M.z.l.length - S.gez));
function zugNeu(S, mein) {
  const k = mein ? meinK(S) : S.k, n = S.D.length;
  setze('#fort', n ? S.D.map((_, i) => `<i class="${i < k ? 'ok' : i === k ? 'jetzt' : ''}"></i>`).join('') : '');
  if (S.letzt && S.letzt.nr !== LV.ln) {
    LV.ln = S.letzt.nr; const e = S.letzt; e.ok ? klang.gut() : klang.schlecht();
    if (mein && !e.ok) { $('#f2').textContent = t('einfach'); const z = $('#zugk'); z.classList.remove('wackel'); void z.offsetWidth; z.classList.add('wackel'); }
    const b = $('#blase'); if (b) b.innerHTML = `<b class="${e.ok ? '' : 'falsch'}">${esc(S.opt.art === 'bild' ? figName(e.b) : ohneArt(e.w))}</b>`;
  }
  if (mein) {
    const frei = k >= n, w = $('#wort'), a = $('#art'); setze('#frage', !n ? t('erstes') : frei ? t('neuding') : t('was', k + 1));
    if (w) { w.placeholder = frei ? t('zb') : t('tippe'); w.setAttribute('aria-label', $('#frage').textContent); } if (a) a.hidden = !frei || L !== 0;
  }
}
function schick(liste) { const S = LV.S; LV.M.z.l.push(...liste); $('#f2').textContent = ''; sendDa(); if (LV) { LV.wv = -1; malen_(); } }
function wortWeg() {
  const S = LV?.S, e = $('#wort'); if (!S || S.ph !== 'zug' || S.dran !== MEINE_ID || !e) return; const v = putz(e.value); if (!norm(v)) return;
  const k = meinK(S), n = S.D.length;
  if (k < n) {
    let l = [v]; if (!gleich(v, S.D[k].w)) { const q = v.split(/\s*[,;\n]\s*|\s+(?:und|dhe|and)\s+/i).map(x => x.trim()).filter(x => norm(x)); if (q.length > 1) l = q.slice(0, n - k); }
    e.value = ''; schick(l.map(w => ({ w: w.slice(0, 40) })));
  } else {
    const w = ohneArt(v).slice(0, 30), a = (v.match(/^(einen|eine|ein)\s+\S/i) || [])[1]?.toLowerCase(), b = FIGWORT[norm(w)];
    if (S.D.some(d => gleich(d.w, w))) { $('#f2').textContent = t('schondrin'); klang.schlecht(); e.select(); return; }
    e.value = ''; e.blur(); schick([{ w: w[0].toUpperCase() + w.slice(1), a: a ?? artikelWahl ?? (b && L === 0 && gleich(figName(b), w) ? artikelVon(b) : '') }]);
  }
}
function karteWeg(b) { const S = LV?.S; if (!S || S.ph !== 'zug' || S.dran !== MEINE_ID) return; const k = meinK(S); if (k >= S.D.length && S.D.some(d => d.b === b)) { $('#f2').textContent = t('schondrin'); klang.schlecht(); return; } if (LV.M.z.l.length > S.gez && k >= S.D.length) return; schick([{ b }]); }
app.addEventListener('input', e => { if (e.target.id !== 'wort' || !LV || artikelWahl != null || $('#art')?.hidden !== false) return; const v = e.target.value, m = v.match(/^\s*(einen|eine|ein)\s/i), b = FIGWORT[norm(v)], a = m ? m[1].toLowerCase() : b ? artikelVon(b) : ''; $('#art').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === a)); });

/* ---------- Lobby ---------- */
const qr = tx => { try { const q = qrcode(0, 'M'); q.addData(tx); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg class="qr" viewBox="-3 -3 ${n + 6} ${n + 6}" role="img" aria-label="QR"><rect x="-3" y="-3" width="${n + 6}" height="${n + 6}" fill="#fff"/><path d="${d}" fill="#0f2b33"/></svg>`; } catch { return ''; } };
const waLink = () => 'https://wa.me/?text=' + encodeURIComponent(t('watext') + LV.code + '\n' + link());
const lobbyHTML = () => `<div class="kopf"><h2>${t('lobby')}</h2><button class="kn klein" data-a="heim">${t('raus')}</button></div><div class="seite"><section class="karte sp mitte"><div class="tafel" aria-label="${LV.code}">${[...LV.code].map(c => `<b>${c}</b>`).join('')}</div><a class="kn wa" id="wa" target="_blank" rel="noopener" href="${esc(waLink())}">${WA}${t('wa')}</a><button class="kn voll" data-a="kopieren">${t('kopieren')}</button><details><summary class="leise" style="cursor:pointer;padding:8px">${t('scannen')}</summary><div style="display:grid;place-items:center;padding-top:8px">${qr(link())}</div></details></section><section class="karte sp"><h3>${t('dabei')}</h3><div class="leute" id="leute"></div><div id="bereitz" class="sp"></div></section><section class="karte sp" id="optz"></section></div>`;
const bereitHTML = (S, wort) => { const l = reihe(S), b = LV.M.be === S.gspl + 1, f = l.filter(i => !S.sp[i].be).map(i => S.sp[i].n); return `<button class="kn haupt ${b ? 'bereit' : ''}" data-a="bereit" aria-pressed="false">${b ? '✓ ' + t('bereit') : wort}</button><p class="leise" style="text-align:center">${l.length < 2 ? t('brauchtzwei') : b && f.length ? t('fehlen') + esc(f.join(', ')) : t('alle')}</p>`; };
const leuteZeile = (S, i, mitte = '') => { const p = S.sp[i]; return `<div class="rz ${p.be ? 'fertig' : ''} ${p.on ? '' : 'weg'}">${mitte}${av(p.a)}<span>${esc(p.n)}${i === MEINE_ID ? ` (${t('du')})` : ''}<small>${[i === S.chef && t('chef'), S.siege[i] && `${S.siege[i]} ${t(S.siege[i] === 1 ? 'sieg1' : 'siege')}`].filter(Boolean).join(', ')}</small></span><b class="haken">${p.be ? '✓ ' + t('bereit') : p.on ? t('wartet') : t('kurzweg')}</b>${binChef() && i !== MEINE_ID ? `<button class="kn klein" data-a="kick" data-v="${i}" aria-label="${t('weg')}: ${esc(p.n)}">${LV.kick === i ? t('sicher') : '<svg viewBox="0 0 20 20" width="14"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>'}</button>` : ''}</div>`; };
function lobbyNeu(S) {
  setze('#leute', reihe(S).map(i => leuteZeile(S, i)).join('')); setze('#bereitz', bereitHTML(S, t('bereitja')));
  const c = binChef(), o = S.opt, w = (n, l) => `<div class="wahl">${l.map(([v, x]) => `<button class="kn klein" data-a="opt" data-n="${n}" data-v="${v}" aria-pressed="${String(o[n]) === String(v)}" ${c ? '' : 'disabled'}>${x}</button>`).join('')}</div>`;
  setze('#optz', `<h2>${t('wie')}</h2><h3>${t('art')}</h3>${w('art', [['wort', t('a_wort')], ['bild', t('a_bild')]])}<p class="leise">${t(o.art === 'bild' ? 'artb' : 'artw')}</p><h3>${t('zeit')}</h3>${w('zeit', [[15, '15 s'], [30, '30 s'], [60, '60 s'], [0, t('ohne')]])}<h3>${t('leben')}</h3>${w('leben', [[1, 0], [2, 1], [3, 2]])}<div class="wahl"><button class="kn klein" data-a="ton">${t(tonAn ? 'tonan' : 'tonaus')}</button><button class="kn klein" data-a="lesen" aria-pressed="${!!lesen}">${t('voll')}</button></div>`);
}
function endeNeu(S) {
  const l = reihe(S).filter(i => !S.sp[i].zu).sort((a, b) => (S.sp[a].raus || 999) < (S.sp[b].raus || 999) ? 1 : -1), zu = reihe(S).filter(i => S.sp[i].zu);
  setze('#rang', [...l, ...zu].map((i, k) => leuteZeile(S, i, `<b class="nr">${S.sp[i].zu ? '' : S.sp[i].raus ? k + 1 : 1}</b>`)).join(''));
  setze('#bereitz', bereitHTML(S, t('nochmal')) + (binChef() ? `<button class="kn voll" data-a="zurlobby">${t('zurlobby')}</button>` : ''));
}
function fragen() { const S = LV.S, c = binChef(); $('.frage')?.remove(); const d = document.createElement('div'); d.className = 'frage'; d.innerHTML = `<div class="karte sp" role="dialog" aria-label="${t('wirklich')}"><h2>${t('wirklich')}</h2><button class="kn haupt" data-a="zuf">${t('weiter')}</button><button class="kn voll" data-a="ton">${t(tonAn ? 'tonan' : 'tonaus')}</button>${c && S.ph === 'zug' ? `<button class="kn voll" data-a="zugaus" data-v="${S.z}">${t('zugaus', nm(S.dran))}</button>` : ''}${c && !pause(S) ? `<button class="kn voll" data-a="zurlobby">${t('abbr')}</button>` : ''}<button class="kn voll rot" data-a="heim">${t('raus')}</button></div>`; document.body.append(d); }

/* ---------- Knöpfe ---------- */
const nameOk = () => { const v = $('#name').value.trim(); if (!v) { $('#f0').textContent = t('namefehlt'); $('#name').focus(); klang.schlecht(); return false; } ich.n = v.slice(0, 14); mer('name', ich.n); mer('figur', ich.a); return true; };
const FORM = {
  neu: () => { if (nameOk()) lobbyAuf(neuerCode(), true); },
  rein: () => { const c = saeubern($('#code').value); if (!codeOk(c)) { $('#f1').textContent = t('codefehl'); $('#code').focus(); return; } if (nameOk()) lobbyAuf(c, false); },
  wort: wortWeg
};
const A = {
  geh: v => { if (v === 'code') einCode = ''; geh(v); }, heim: () => { lobbyZu(); einCode = ''; geh('start'); },
  spr: v => { L = +v; mer('spr', L); document.documentElement.lang = ['de', 'sq', 'en'][L]; geh('start'); },
  ton: (v, b) => { tonAn = tonAn ? 0 : 1; mer('ton', tonAn); b.textContent = t(tonAn ? 'tonan' : 'tonaus'); klang.gut(); }, lesen: (v, b) => { lesen = lesen ? 0 : 1; mer('lesen', lesen); b.setAttribute('aria-pressed', !!lesen); },
  figur: (v, b) => { ich.a = +v; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  bereit: () => { const n = LV.S.gspl + 1; LV.M.be = LV.M.be === n ? 0 : n; sendDa(); if (LV.S.sp[MEINE_ID]) LV.S.sp[MEINE_ID].be = LV.M.be ? 1 : 0; LV.wv = -1; malen_(); },
  kopieren: async (v, b) => { try { await navigator.clipboard.writeText(link()); b.textContent = t('kopiert'); } catch { b.textContent = link(); } setTimeout(() => { if (b.isConnected) b.textContent = t('kopieren'); }, 2500); },
  opt: (v, b) => { if (!binChef()) return; const n = b.dataset.n; LV.S.opt[n] = n === 'art' ? v : +v; ruf(); },
  kick: v => { if (LV.kick !== v) { LV.kick = v; LV.wv = -1; setTimeout(() => { if (LV?.kick === v) { LV.kick = null; LV.wv = -1; } }, 3000); return; } LV.S.ban[v] = 1; delete LV.S.sp[v]; ruf(); },
  art: (v, b) => { artikelWahl = v; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#wort').focus(); },
  karte: v => karteWeg(v), frag: () => fragen(), zuf: () => $('.frage')?.remove(),
  zugaus: v => { $('.frage')?.remove(); if (binChef() && LV.S.ph === 'zug' && LV.S.z === +v) ausscheiden('chef'); },
  zurlobby: () => { $('.frage')?.remove(); if (binChef()) phase('lobby', { dran: null }); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; if (!['karte', 'ton'].includes(b.dataset.a)) klang.klick(); A[b.dataset.a](b.dataset.v, b); });
document.addEventListener('submit', e => { e.preventDefault(); FORM[e.target.dataset.f]?.(); });

/* ---------- Los ---------- */
function ausLink() { const h = saeubern(location.hash.slice(1)); if (!codeOk(h) || LV?.code === h) return false; const alt = lad('lobby', null); if (LV) lobbyZu(); einCode = h; if (ich.n && alt?.code === h && Date.now() - alt.zeit < 7200000) lobbyAuf(h, false); else geh('code'); return true; }
document.documentElement.lang = ['de', 'sq', 'en'][L];
if (!ausLink()) geh('start');
addEventListener('hashchange', ausLink);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
