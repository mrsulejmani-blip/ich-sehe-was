/* ================= Live zusammen spielen ================= */
/* Alle Nachrichten sind mit dem Raum-Code verschlüsselt. Der Vermittler sieht weder Namen noch Fotos. */
const LIVE_URL = 'https://mrsulejmani-blip.github.io/ich-sehe-was/';
const LIVE_GEHT = !/claude/.test(location.hostname) && !!window.crypto?.subtle;
const VERMITTLER = window.TEST_VERMITTLER || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
Object.assign(TX, {
  name: ['Dein Name', 'Emri yt', 'Your name'], namefehlt: ['Trag zuerst deinen Namen ein.', 'Shkruaj së pari emrin tënd.', 'Enter your name first.'],
  bei3: ['Tippe den Code ein, den dir jemand geschickt hat.', 'Shkruaje kodin që ta ka dërguar dikush.', 'Type the code someone sent you.'],
  neu2: ['Du öffnest den Raum, die anderen kommen mit Link oder Code dazu.', 'Ti e hap dhomën, të tjerët hyjnë me link ose kod.', 'You open the room, the others join by link or code.'],
  verbinde: ['Verbinde…', 'Duke u lidhur…', 'Connecting…'], keinnetz: ['Keine Live-Verbindung', 'S’ka lidhje live', 'No live connection'], keinnetz2: ['Prüfe das Internet und versuch es nochmals.', 'Kontrollo internetin dhe provo sërish.', 'Check your internet and try again.'], nochmals: ['Nochmals versuchen', 'Provo sërish', 'Try again'],
  leer: ['In diesem Raum ist niemand', 'Në këtë dhomë s’ka askënd', 'Nobody is in this room'], leer2: ['Stimmt der Code? Der andere muss das Spiel offen haben.', 'A është kodi i saktë? Tjetri duhet ta ketë lojën hapur.', 'Is the code right? The other person must have the game open.'],
  ohnelive: ['Ohne Live-Verbindung spielen', 'Luaj pa lidhje live', 'Play without a live connection'], ohne2: ['Alle Handys laufen nach der Uhr. Punkte lest ihr euch am Schluss vor.', 'Të gjithë telefonat ecin sipas orës. Pikët i lexoni në fund.', 'All phones follow the clock. You read out scores at the end.'],
  livehier: ['Live mit Namen und Foto spielt ihr hier:', 'Live me emra dhe foto luani këtu:', 'Play live with names and photos here:'],
  senden: ['Einladung senden', 'Dërgo ftesën', 'Send invitation'], einlad2: ['Komm, wir spielen «Ich sehe was»! Du brauchst kein Konto. Code: ', 'Eja të luajmë «Unë shoh diçka»! S’të duhet llogari. Kodi: ', 'Let’s play I spy! No account needed. Code: '], scannen: ['Oder scannen', 'Ose skano', 'Or scan'],
  dabei: ['Wer ist dabei?', 'Kush është këtu?', 'Who is here?'], kam: ['%s ist beigetreten', '%s u bashkua', '%s joined'], ging: ['%s ist gegangen', '%s doli', '%s left'], du: ['du', 'ti', 'you'], chef: ['hat den Raum geöffnet', 'e hapi dhomën', 'opened the room'],
  startlive: ['Spiel starten', 'Fillo lojën', 'Start game'], brauchtzwei: ['Es braucht noch jemanden.', 'Duhet edhe dikush.', 'You need one more player.'], wartechef: ['Warte, bis %s startet.', 'Prit derisa %s ta fillojë.', 'Wait for %s to start.'],
  was2: ['Was spielt ihr?', 'Çka luani?', 'What do you play?'], o_foto: ['Mit Foto', 'Me foto', 'With a photo'], o_bild: ['Mit Zeichnungen', 'Me vizatime', 'With drawings'], fotoerkl: ['Einer fotografiert seine Umgebung und sucht heimlich etwas aus. Die anderen tippen darauf oder schreiben das Wort.', 'Njëri fotografon rrethinën dhe zgjedh fshehtas diçka. Të tjerët e prekin ose e shkruajnë fjalën.', 'One person photographs what is around them and secretly picks something. The others tap it or type the word.'], bilderkl: ['Alle suchen gleichzeitig im selben Bild.', 'Të gjithë kërkojnë njëkohësisht në të njëjtën figurë.', 'Everyone searches the same picture at once.'],
  wie: ['Wie spielt ihr?', 'Si luani?', 'How do you play?'], einzeln: ['Jeder für sich', 'Secili për vete', 'Everyone for themselves'], teams: ['In Teams', 'Në ekipe', 'In teams'], werfoto: ['Wer macht das Foto?', 'Kush e bën foton?', 'Who takes the photo?'], reihum: ['Reihum alle', 'Të gjithë me radhë', 'Everyone in turn'], nurich: ['Nur ich', 'Vetëm unë', 'Only me'],
  dudran: ['Du bist dran', 'Je ti në radhë', 'Your turn'], machfoto: ['Mach ein Foto von deiner Umgebung', 'Bëj një foto të rrethinës', 'Take a photo of what is around you'], fotonicht: ['Am besten ohne Leute auf dem Bild.', 'Më mirë pa njerëz në foto.', 'Best without people in it.'], kamera: ['Foto machen', 'Bëj foto', 'Take photo'], galerie: ['Aus der Galerie', 'Nga galeria', 'From gallery'], altesfoto: ['Letztes Foto nochmals', 'Foto e fundit sërish', 'Use last photo again'], fotofehl: ['Dieses Bild konnte ich nicht öffnen. Nimm ein anderes.', 'Këtë foto s’e hapa dot. Merr një tjetër.', 'I could not open that picture. Try another.'],
  tippfoto: ['Tippe auf das, was du siehst', 'Prek atë që sheh', 'Tap what you see'], groesse: ['Kreis', 'Rrethi', 'Circle'], g0: ['Klein', 'I vogël', 'Small'], g1: ['Mittel', 'Mesatar', 'Medium'], g2: ['Gross', 'I madh', 'Large'], wasist: ['Was ist es?', 'Çka është?', 'What is it?'], zb: ['z. B. Tasse', 'p.sh. filxhan', 'e.g. cup'], auch: ['Gilt auch (mit Komma)', 'Vlen edhe (me presje)', 'Also accept (use commas)'], zb2: ['z. B. Becher, Kaffeetasse', 'p.sh. gotë, kupë', 'e.g. mug, beaker'], dieFarbe: ['Und das ist …', 'Dhe ajo është …', 'And it is …'], abschicken: ['Abschicken', 'Dërgo', 'Send'], neuesfoto: ['Anderes Foto', 'Foto tjetër', 'Another photo'], wortfehlt: ['Schreib noch, was es ist.', 'Shkruaj edhe çka është.', 'Type what it is.'],
  machtfoto: ['%s macht ein Foto und sucht etwas aus', '%s po bën foto dhe zgjedh diçka', '%s is taking a photo and picking something'], fotokommt: ['Das Foto kommt', 'Fotoja po vjen', 'The photo is coming'], fotovon: ['Foto von %s', 'Fotoja e %s', 'Photo by %s'], b_foto: ['Tippe auf das Richtige oder schreib das Wort. Schnell sein zählt!', 'Prek të saktën ose shkruaj fjalën. Shpejtësia vlen!', 'Tap the right thing or type the word. Be quick!'],
  schreib: ['Oder schreib das Wort', 'Ose shkruaj fjalën', 'Or type the word'], raten: ['Raten', 'Gjej', 'Guess'], buchstaben: ['Buchstaben', 'shkronja', 'letters'], deins: ['Dein Gegenstand', 'Sendi yt', 'Your thing'], schau: ['Schau, wer es findet', 'Shiko kush e gjen', 'Watch who finds it'], platz: ['Platz', 'Vendi', 'Place'], sek: ['s', 's', 's'], niemand2: ['Niemand hat es gefunden', 'Askush nuk e gjeti', 'Nobody found it'], fuerfoto: ['fürs Foto', 'për foton', 'for the photo'],
  schnellster: ['Schnellster Treffer', 'Gjetja më e shpejtë', 'Fastest find'], andere: ['Etwas anderes spielen', 'Luaj diçka tjetër', 'Play something else'], wartenoch: ['Warte, was %s als Nächstes startet.', 'Prit çka nis %s më pas.', 'Wait for %s to start the next game.'], runweg: ['Runde überspringen', 'Kapërce raundin', 'Skip round'], zumende: ['Zum Podest', 'Te podiumi', 'Go to podium'], teamgew: ['Team %s gewinnt', 'Ekipi %s fitoi', 'Team %s wins'], gleich: ['Unentschieden', 'Barazim', 'It’s a tie'],
  holen: ['Aufs Handy holen', 'Vendose në telefon', 'Put it on your phone'], holen_ios: ['Auf dem iPhone: Tippe unten auf «Teilen», dann auf «Zum Home-Bildschirm».', 'Në iPhone: prek «Ndaj» poshtë, pastaj «Shto te ekrani bazë».', 'On iPhone: tap “Share”, then “Add to Home Screen”.'], holen_and: ['Auf Android: Tippe oben rechts auf die drei Punkte, dann auf «App installieren» oder «Zum Startbildschirm».', 'Në Android: prek tri pikat lart djathtas, pastaj «Instalo aplikacionin».', 'On Android: tap the three dots, then “Install app”.'], linkweiter: ['Schick den anderen diesen Link. Sie holen es sich genauso.', 'Dërgoju të tjerëve këtë link. E vendosin njësoj.', 'Send the others this link. They install it the same way.'], linksenden: ['Link senden', 'Dërgo linkun', 'Send link']
});
let ichName = lad('name', '');
const MEINE_ID = lad('id', null) || (() => { const i = [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(36).padStart(2, '0')).join('').slice(0, 12); mer('id', i); return i; })();
const PLATZ = [100, 75, 60, 50, 40, 30], RADIUS = [.07, .11, .17], FOTO_P = 75, LADEN = 15000;

/* ---------- Verbindung ---------- */
const enc = new TextEncoder(), dekod = new TextDecoder(), zufall = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
const Netz = {
  cl: [], gesehen: new Set(), key: null, thema: '',
  async auf(code, hoere) {
    this.zu(); const lauf = this.lauf = {};
    const roh = await crypto.subtle.importKey('raw', enc.encode('ich-sehe-was|' + code), 'PBKDF2', false, ['deriveBits']);
    const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('ich-sehe-was/raum/1'), iterations: 250000 }, roh, 384));
    const key = await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    if (this.lauf !== lauf) return; this.key = key; this.thema = 'isw1/' + [...b.slice(32)].map(x => x.toString(16).padStart(2, '0')).join('');
    this.cl = VERMITTLER.map(u => {
      const c = mqtt.connect(u, { clientId: 'isw' + zufall(9), clean: true, keepalive: 25, reconnectPeriod: 2500, connectTimeout: 9000 });
      c.on('connect', () => c.subscribe(this.thema)); c.on('error', () => {});
      c.on('message', async (_, d) => { try { const x = new Uint8Array(d), k = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: x.slice(0, 12) }, key, x.slice(12)), m = JSON.parse(dekod.decode(k)); if (this.lauf !== lauf || this.gesehen.has(m.m) || m.v === MEINE_ID) return; this.gesehen.add(m.m); if (this.gesehen.size > 4000) this.gesehen = new Set([...this.gesehen].slice(-1500)); hoere(m); } catch {} });
      return c;
    });
  },
  da() { return this.cl.some(c => c.connected); },
  async send(o) { if (!this.key || !this.cl.length) return; const iv = crypto.getRandomValues(new Uint8Array(12)), k = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, enc.encode(JSON.stringify({ ...o, m: zufall(6), v: MEINE_ID })))), p = new Uint8Array(12 + k.length); p.set(iv); p.set(k, 12); this.cl.forEach(c => { if (c.connected) c.publish(this.thema, p, { qos: 0 }); }); },
  zu() { this.lauf = null; this.cl.forEach(c => { try { c.end(); } catch {} }); this.cl = []; this.key = null; }
};

/* ---------- Raum ---------- */
let LV = null;
const raumZeit = () => Date.now() + (LV?.off || 0), binChef = () => LV?.S?.chef === MEINE_ID, runKey = S => `${S.gspl}/${S.i}/${S.maler || ''}`;
const neuerCode = () => [...crypto.getRandomValues(new Uint32Array(6))].map(x => ABC[x % 30]).join('');
const spName = id => LV.S.sp[id]?.n || '?';
function raumAuf(code, neu) {
  geh('verbinden'); const alt = lad('lraum', null), wieder = alt && alt.code === code && Date.now() - alt.zeit < 7200000 ? alt : null;
  LV = { code, da: {}, off: wieder?.off || 0, off0: !wieder, rtt: 1e9, n: 0, fotos: {}, raten: [], start: Date.now(), M: { n: ichName, a: ich.a, tm: 0 }, S: null, key: '', sZeit: Date.now(), wv: -1 };
  if (neu) LV.S = { v: 1, term: 1, chef: MEINE_ID, o: 0, opt: lad('lopt', { art: 'foto', team: 0, d: 0, N: 5, foto: 'alle' }), sp: {}, ph: 'lobby', gspl: 0, i: 0, pkt: {}, fund: {}, fehl: {} };
  else if (wieder?.S?.chef === MEINE_ID) { LV.S = wieder.S; LV.S.v += 20; }
  if (LV.S) daRein(MEINE_ID, LV.M);
  try { history.replaceState(null, '', '#' + code); } catch {}
  Netz.auf(code, nachricht).catch(() => {}); clearInterval(uhr); uhr = setInterval(liveTakt, 100); wachBleiben();
}
const wachBleiben = () => { try { navigator.wakeLock?.request('screen').then(w => LV ? (LV.wach = w) : w.release()).catch(() => {}); } catch {} };
document.addEventListener('visibilitychange', () => { if (LV && !document.hidden) { wachBleiben(); LV.n = 0; } });
function raumZu() { if (!LV) return; if (Netz.da()) Netz.send({ t: 'weg' }).then(() => setTimeout(() => { if (!LV) Netz.zu(); }, 400)); else Netz.zu(); try { LV.wach?.release(); } catch {} LV = null; mer('lraum', null); try { history.replaceState(null, '', location.pathname); } catch {} }
const merkRaum = () => { if (LV?.S) mer('lraum', { code: LV.code, off: LV.off, zeit: Date.now(), S: LV.S }); };

function nachricht(m) {
  if (!LV) return; const S = LV.S;
  if (m.t === 'stand') {
    const n = m.S; if (S && (n.term < S.term || (n.term === S.term && (n.chef === S.chef ? n.v < S.v : n.chef > S.chef)))) return;
    if (LV.off0) { LV.off = m.j - Date.now(); LV.off0 = false; }
    const alt = S; LV.S = n; LV.sZeit = Date.now(); wechsel(alt, n); merkRaum();
  } else if (m.t === 'da') {
    LV.da[m.v] = { s: m.s, zeit: Date.now() }; if (binChef()) { daRein(m.v, m.s); if (m.c) Netz.send({ t: 'uhr', an: m.v, c: m.c, j: raumZeit() }); }
  } else if (m.t === 'uhr' && m.an === MEINE_ID) { const j = Date.now(), r = j - m.c; if (r < LV.rtt + 15) { LV.rtt = r; LV.off = m.j - (m.c + j) / 2; } }
  else if (m.t === 'weg') { delete LV.da[m.v]; if (S && S.chef === m.v) LV.sZeit = Date.now() - 9000; else if (binChef() && S.sp[m.v]) { if (S.ph === 'lobby') delete S.sp[m.v]; else S.sp[m.v].on = 0; ruf(); } }
  else if (m.t === 'rat') { LV.raten.push({ id: m.v, w: String(m.w).slice(0, 30) }); ratenMal(); }
  else if (m.t === 'foto') fotoTeil(m);
  else if (m.t === 'will' && LV.fotos[m.p]?.b) fotoSenden(m.p, m.f);
}
const sendDa = () => { const u = LV.n < 6 || LV.n % 6 === 0; LV.n++; LV.daZeit = Date.now(); Netz.send({ t: 'da', s: LV.M, ...(u && !binChef() ? { c: Date.now() } : {}) }); if (binChef()) daRein(MEINE_ID, LV.M); };
const ruf = () => { const S = LV.S; S.v++; LV.sZeit = LV.rufZeit = Date.now(); Netz.send({ t: 'stand', S, j: raumZeit() }); merkRaum(); };

/* Was sich zwischen zwei Ständen geändert hat: Beitritt, neue Runde */
function wechsel(alt, n) {
  if (!alt) klang.los();
  if (alt) { for (const id in n.sp) if (!alt.sp[id] && id !== MEINE_ID) melde(t('kam').replace('%s', n.sp[id].n)); for (const id in alt.sp) if (!n.sp[id]) melde(t('ging').replace('%s', alt.sp[id].n)); }
  for (const id in n.fund) if (alt && !alt.fund[id] && id !== MEINE_ID && alt.i === n.i) klang.tipp();
}
function melde(s) { klang.tipp(); let m = document.getElementById('meldung'); if (!m) { m = document.createElement('div'); m.id = 'meldung'; m.setAttribute('role', 'status'); document.body.append(m); } m.textContent = s; m.className = ''; void m.offsetWidth; m.className = 'an'; }

/* ---------- Raumchef: führt das Spiel ---------- */
function daRein(id, s) {
  const S = LV.S; let neu = false; let p = S.sp[id];
  if (!p) { if (Object.keys(S.sp).length >= 12) return; const z = [1, 2].map(k => Object.values(S.sp).filter(x => x.t === k).length); p = S.sp[id] = { n: '', a: 0, t: z[1] < z[0] ? 2 : 1, o: ++S.o, on: 1 }; neu = true; if (id !== MEINE_ID) melde(t('kam').replace('%s', String(s.n).slice(0, 14))); }
  const n = String(s.n || '?').slice(0, 14), a = Math.max(0, Math.min(11, s.a | 0));
  if (p.n !== n || p.a !== a || (s.tm && p.t !== s.tm) || !p.on) { p.n = n; p.a = a; if (s.tm) p.t = s.tm; p.on = 1; neu = true; }
  if (S.ph === 'los' && s.r === runKey(S) && id !== S.maler) { if (s.ms != null && S.fund[id] == null) { S.fund[id] = Math.max(0, Math.round(s.ms)); neu = true; } if ((s.f || 0) !== (S.fehl[id] || 0)) S.fehl[id] = s.f; }
  if (S.ph === 'wahl' && id === S.maler && s.ge && s.ge.key === runKey(S)) { S.ge = s.ge; phase('laden'); return; }
  if (neu) ruf();
}
const phase = (ph, extra = {}) => { const S = LV.S; Object.assign(S, { ph, t0: raumZeit() + (ph === 'vor' ? 250 : 0) }, extra); ruf(); };
const dauer = S => S.opt.art === 'foto' ? FOTO_P : STUFEN[S.opt.d].P;
const online = S => Object.keys(S.sp).filter(i => S.sp[i].on).sort((a, b) => S.sp[a].o - S.sp[b].o);
function naechsterMaler(S) { const l = online(S); if (S.opt.foto === 'ich') return S.sp[S.besitzer]?.on ? S.besitzer : l[0]; const o = S.sp[S.maler]?.o ?? 0; return l.find(i => S.sp[i].o > o) || l[0]; }
function rundeAn(i) { const S = LV.S; Object.assign(S, { i, fund: {}, fehl: {}, rang: null, ge: null }); if (S.opt.art === 'foto') { S.maler = naechsterMaler(S); phase('wahl'); } else phase('vor'); }
function spielAn() { const S = LV.S; mer('lopt', S.opt); Object.assign(S, { gspl: S.gspl + 1, seed: zufall(6), pkt: {}, best: null, maler: null, besitzer: MEINE_ID, treffer: {} }); for (const id in S.sp) if (!S.sp[id].on) delete S.sp[id]; if (S.opt.art === 'foto' && S.opt.foto === 'alle') S.sp[MEINE_ID] && (S.maler = Object.keys(S.sp).sort((a, b) => S.sp[b].o - S.sp[a].o)[0]); rundeAn(0); }
function auswerten() {
  const S = LV.S, dop = S.opt.art === 'bild' && S.i === S.opt.N - 1 ? 2 : 1, l = Object.entries(S.fund).sort((a, b) => a[1] - b[1]);
  S.rang = l.map(([id, ms], k) => { const p = Math.max(10, PLATZ[Math.min(k, 5)] - 5 * (S.fehl[id] || 0)) * dop; S.pkt[id] = (S.pkt[id] || 0) + p; S.treffer[id] = (S.treffer[id] || 0) + 1; if (!S.best || ms < S.best.ms) S.best = { id, ms }; return { id, ms, p }; });
  if (S.maler && l.length) { const p = Math.min(60, 20 * l.length); S.pkt[S.maler] = (S.pkt[S.maler] || 0) + p; S.rang.push({ id: S.maler, p, foto: 1 }); }
  phase('auf');
}
function chefTakt() {
  const S = LV.S, j = raumZeit(), s = (j - S.t0) / 1000, jetz = Date.now(); let neu = false;
  for (const id in S.sp) { const on = id === MEINE_ID || jetz - (LV.da[id]?.zeit ?? LV.start) < 12000 ? 1 : 0; if (S.sp[id].on && !on) { S.sp[id].on = 0; neu = true; } }
  if (S.ph === 'vor' && s >= IN) phase('los');
  else if (S.ph === 'los') { const r = online(S).filter(i => i !== S.maler), alle = r.length && r.every(i => S.fund[i] != null); if (alle && !LV.fertig) LV.fertig = jetz + 1400; if (!alle) LV.fertig = 0; if (s >= dauer(S) + .4 || (LV.fertig && jetz > LV.fertig)) { LV.fertig = 0; auswerten(); } }
  else if (S.ph === 'laden') { if (s * 1000 > LADEN || online(S).every(i => i === S.maler || (i === MEINE_ID ? LV.M : LV.da[i]?.s)?.hf === S.ge.pid)) phase('vor'); }
  else if (S.ph === 'wahl' && !S.sp[S.maler]?.on) { S.maler = naechsterMaler(S); phase('wahl'); }
  else if (S.ph === 'auf' && s >= 9) S.i + 1 >= S.opt.N ? phase('ende') : rundeAn(S.i + 1);
  else if (neu || jetz - (LV.rufZeit || 0) > 1600) ruf();
}

/* ---------- Takt auf jedem Handy ---------- */
function liveTakt() {
  if (!LV) return; const j = Date.now();
  if (j - (LV.daZeit || 0) > (LV.n < 6 ? 500 : 2500) && Netz.da()) sendDa();
  if (!LV.S) { if (j - LV.start > (Netz.da() ? 9000 : 13000) && schirm !== 'nix') { schirm = 'nix'; nixMal(Netz.da()); } return; }
  if (schirm === 'nix') schirm = 'live';
  if (binChef()) chefTakt();
  else if (j - LV.sZeit > 9000 && Netz.da()) { // Chef weg: der Nächste übernimmt
    const l = Object.keys(LV.S.sp).filter(i => i !== LV.S.chef && (i === MEINE_ID || j - (LV.da[i]?.zeit || 0) < 7000)).sort((a, b) => LV.S.sp[a].o - LV.S.sp[b].o), k = l.indexOf(MEINE_ID);
    if (k >= 0 && j - LV.sZeit > 9000 + k * 3000) { const S = LV.S; if (S.sp[S.chef]) S.sp[S.chef].on = 0; S.term++; S.chef = MEINE_ID; for (const i of l) LV.da[i] ??= { zeit: j, s: {} }; ruf(); }
  }
  const S = LV.S, g = S.ge; if (g && !LV.fotos[g.pid]?.url && j - (LV.willZeit || 0) > 2500 && ['laden', 'vor', 'los'].includes(S.ph)) { LV.willZeit = j; const f = LV.fotos[g.pid]; if (S.maler !== MEINE_ID && (f || j - LV.sPh > 1500)) Netz.send({ t: 'will', p: g.pid, f: f ? f.t.map((x, i) => x ? -1 : i).filter(i => i >= 0) : null }); }
  liveBild();
}
function liveBild() {
  const S = LV.S, s = Math.max(0, (raumZeit() - S.t0) / 1000), foto = S.opt.art === 'foto';
  if (!foto && S.seed && LV.plan !== S.seed) { LV.plan = S.seed; LV.runden = baueSpiel(S.seed, S.opt.d, S.opt.N); }
  const r = foto ? null : LV.runden?.[S.i], teil = r?.art === 'fehlt' && S.ph === 'los' ? (s < MERK ? 'm' : 'w') : '', key = [S.ph, S.ph === 'lobby' ? 0 : runKey(S), teil].join();
  if (S.ph === 'los' && LV.M.r !== runKey(S)) { LV.M = { ...LV.M, r: runKey(S), ms: null, f: 0 }; LV.raten = []; }
  if (key !== LV.key) { LV.key = key; LV.sPh = Date.now(); LV.wv = S.v; schirm = 'live'; $('#frage')?.remove(); malLive(S, r, teil, s); }
  else if (LV.wv !== S.v) { LV.wv = S.v; setze('#wer', werHTML(S)); if (S.ph === 'lobby') lobbyNeu(S); if (S.ph === 'ende') setze('#chefz', chefEnde(S)); }
  const z = $('#zahl'); if (z && S.ph === 'vor') { const x = String(Math.max(1, Math.ceil(IN - s))); if (z.textContent !== x) { z.textContent = x; klang.tick(); } }
  if (S.ph === 'los') { const P = dauer(S), b = $('.zeit'); if (b) b.style.transform = `scaleX(${Math.max(0, 1 - s / P)})`;
    if (LV.M.ms == null && !(foto && S.maler === MEINE_ID)) { const h = foto ? fotoHin(s) : hinweise(r, S.opt.d).filter(x => s >= x[0]).length; if (h !== LV.hin) { const war = LV.hin; LV.hin = h; const e = $('#hin'); if (e) { e.innerHTML = foto ? fotoHinHTML(S.ge, h) : hinHTML(r, s, S.opt.d); if (war) klang.tipp(); if (foto) { if (!war) sag(`${t('satz')} ${farbName(S.ge.k)}`); } else { const a = hinweise(r, S.opt.d)[h - 1], g = geheim(r); if (a) sag(war || r.art === 'fehlt' ? hinText(a[1], g) : r.art === 'raetsel' ? `${t('satzr')} ${F[g.id].r[L]}` : `${t('satz')} ${farbName(g.k)}`); } } } }
    const f = foto && LV.fotos[S.ge.pid]; if (foto && !$('#foto') && f?.url) { const ra = $('#rahmen'); ra.outerHTML = fotoRahmen(S.ge, S.maler === MEINE_ID); } else if (foto && !f?.url && $('#lad')) $('#lad').textContent = f ? Math.round(f.t.filter(Boolean).length / f.t.length * 100) + ' %' : '…'; }
}

/* Nur neu zeichnen, wenn sich wirklich etwas geändert hat: sonst geht ein Tippen verloren */
const setze = (sel, h) => { const e = $(sel); if (e && e.alt !== h) { e.alt = h; e.innerHTML = h; } };

/* ---------- Schirme ---------- */
const fuell = (k, id) => t(k).replace('%s', esc(spName(id)));
const werHTML = S => { const l = Object.entries(S.fund).sort((a, b) => a[1] - b[1]).map(x => x[0]); return Object.keys(S.sp).sort((a, b) => S.sp[a].o - S.sp[b].o).map(id => { const p = S.sp[id], k = l.indexOf(id); return `<div class="wr ${p.on ? '' : 'weg'} ${k >= 0 ? 'hat' : ''}">${av(p.a, S.opt.team ? p.t : 0)}${k >= 0 ? `<b class="pl">${k + 1}</b>` : id === S.maler ? '<b class="pl ka"><svg viewBox="0 0 24 24"><path d="M3 7h4l2-3h6l2 3h4v13H3z" fill="#fff"/><circle cx="12" cy="13" r="4" fill="#2a1420"/></svg></b>' : ''}<span>${esc(p.n)}</span></div>`; }).join(''); };
const leisteL = S => `<div class="leiste"><button class="zu" data-a="frag" aria-label="${t('raus')}">${X}</button><b class="fuell">${t('runde')} ${S.i + 1} / ${S.opt.N}</b><span class="punkte">${S.pkt[MEINE_ID] || 0}</span></div>`;
const deckL = (S, sym, ti, tx, fin) => `<div class="spiel">${leisteL(S)}<div class="hinweis"><div class="gr">${ti}</div></div><div class="buehne"><div class="rahmen" style="background:#6a4558"><div class="deck">${sym}<h2>${ti}</h2><p>${tx}</p>${fin ? `<h3 style="color:#ffe04a">${t('finale')}</h3>` : ''}<div class="zaehler" id="zahl" style="font-size:84px">${IN}</div></div></div></div><div class="fuss wer" id="wer">${werHTML(S)}</div></div>`;
const KAM = `<svg class="sym" viewBox="0 0 100 100"><g stroke="#2a1420" stroke-width="4" stroke-linejoin="round"><path d="M10 28h18l8-13h28l8 13h18q4 0 4 5v46q0 6-5 6H11q-5 0-5-6V33q0-5 4-5z" fill="#ff93bb"/><circle cx="50" cy="54" r="22" fill="#fff"/><circle cx="50" cy="54" r="13" fill="#2f86ea"/></g><circle cx="45" cy="49" r="4" fill="#fff"/></svg>`;
function malLive(S, r, teil, s) {
  scrollTo(0, 0); const ph = S.ph;
  if (ph === 'lobby') { app.innerHTML = lobbyHTML(S); lobbyNeu(S); return; }
  if (ph === 'wahl') { ruhe(); if (S.maler === MEINE_ID) { klang.los(); W = { schritt: 'foto', letztes: W?.pid && LV.fotos[W.pid]?.url ? W.pid : null }; wahlMal(); } else app.innerHTML = warteL(S, fuell('machtfoto', S.maler)); return; }
  if (ph === 'laden') { if (S.maler !== MEINE_ID || !$('.warte')) app.innerHTML = warteL(S, t('fotokommt')); return; }
  if (ph === 'vor') { ruhe(); LV.hin = 0; app.innerHTML = r ? deckL(S, SYM[r.art], t('a_' + r.art), t('b_' + r.art), r.finale) : deckL(S, KAM, fuell('fotovon', S.maler), S.maler === MEINE_ID ? t('schau') : t('b_foto')); return; }
  if (ph === 'los') {
    if (teil !== 'w') klang.los(); LV.hin = 0; const hab = LV.M.ms != null;
    if (r) app.innerHTML = `<div class="spiel">${leisteL(S)}<div class="hinweis"><div id="hin">${hab ? gefundenHTML(S) : hinHTML(r, s, S.opt.d)}</div><i class="zeit"></i></div><div class="buehne"><div class="rahmen ${r.art === 'lampe' && !hab ? 'licht' : ''}" id="rahmen">${szSVG(r, { ohne: teil === 'w' ? r.geheim : -1 })}${r.art === 'lampe' && !hab ? '<div class="nacht"></div>' : ''}</div></div><div class="fuss">${teil === 'w' && !hab ? kartenHTML(r) : ''}<div class="wer" id="wer">${werHTML(S)}</div></div></div>`;
    else { const ichM = S.maler === MEINE_ID, g = S.ge, f = LV.fotos[g.pid]; app.innerHTML = `<div class="spiel ${ichM ? '' : 'fotospiel'}">${leisteL(S)}<div class="hinweis"><div id="hin">${ichM ? `<div class="satz">${t('deins')}</div><div class="gr">${esc(g.w[0])}</div><div class="tipp">${t('schau')}</div>` : hab ? gefundenHTML(S) : fotoHinHTML(g, 0)}</div><i class="zeit"></i></div>${ichM ? '' : `<form class="zeile rat" data-f="raten"><input id="ratwort" class="feld" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="${t('schreib')}" aria-label="${t('schreib')}" ${hab ? 'disabled' : ''}><button class="kn blau" ${hab ? 'disabled' : ''}>${t('raten')}</button></form>`}<div class="buehne">${f?.url ? fotoRahmen(g, ichM || hab) : `<div class="rahmen" id="rahmen" style="background:#6a4558"><div class="deck"><h2>${t('fotokommt')}</h2><div class="zaehler" id="lad" style="font-size:60px">…</div></div></div>`}</div><div class="fuss"><div id="raten" class="raten"></div><div class="wer" id="wer">${werHTML(S)}</div></div></div>`; ratenMal(); }
    return;
  }
  if (ph === 'auf') {
    ruhe(); const g = S.ge, d = r && geheim(r), wort = r ? nameArt(d.id) : g.w[0], ichR = S.rang.find(x => x.id === MEINE_ID); sag(`${t('eswar')} ${wort}`);
    if (ichR && !ichR.foto) { klang.gut(); if (S.rang[0].id === MEINE_ID) { klang.sieg(); konfetti(innerWidth / 2, innerHeight / 3, 40); } }
    app.innerHTML = `<div class="spiel aufl">${leisteL(S)}<div class="hinweis"><div class="satz">${t('eswar')}</div><div class="gr">${esc(wort)}</div>${r ? `<div class="tipp">${esc(F[d.id].r[L])}</div>` : ''}</div><div class="buehne">${r ? `<div class="rahmen zeig">${szSVG(r, { zeig: r.geheim })}</div>` : LV.fotos[g.pid]?.url ? fotoRahmen(g, true) : ''}</div><div class="fuss"><div class="karte liste">${rangHTML(S)}</div></div></div>`; return;
  }
  if (ph === 'ende') { ruhe(); klang.sieg(); konfetti(innerWidth / 2, innerHeight / 3, 70); app.innerHTML = endeHTML(S); }
}
const zeitS = ms => (ms / 1000).toFixed(1).replace('.', L === 2 ? '.' : ',') + ' ' + t('sek');
const gefundenHTML = S => `<div class="gr">${t('gefunden')}</div><div class="tipp">${zeitS(LV.M.ms)}</div>`;
const rangHTML = S => { const fr = S.rang.filter(x => !x.foto).length; return (fr ? '' : `<p><b>${t('niemand2')}</b></p>`) + S.rang.map((x, k) => { const p = S.sp[x.id]; return p ? `<div class="rz ${x.id === MEINE_ID ? 'ich' : ''}"><b class="nr">${x.foto ? '' : k + 1}</b>${av(p.a, S.opt.team ? p.t : 0)}<span class="fuell">${esc(p.n)}<small>${x.foto ? t('fuerfoto') : zeitS(x.ms)}</small></span><b>+${x.p}</b></div>` : ''; }).join(''); };
const warteL = (S, tx) => `<div class="kopf"><button class="zu" data-a="frag" aria-label="${t('raus')}">${X}</button><b class="fuell">${t('runde')} ${S.i + 1} / ${S.opt.N}</b></div><section class="karte sp mitte warte" style="margin:auto;width:min(100%,520px)"><div class="wippe">${av(S.sp[S.maler]?.a ?? 0, 0, 'gross')}</div><h2>${tx}</h2><div class="wer" id="wer">${werHTML(S)}</div></section>`;
const einladLink = () => location.origin + location.pathname + '#' + LV.code;
const qr = tx => { try { const q = qrcode(0, 'M'); q.addData(tx); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg class="qr" viewBox="-3 -3 ${n + 6} ${n + 6}" role="img" aria-label="QR"><rect x="-3" y="-3" width="${n + 6}" height="${n + 6}" fill="#fff"/><path d="${d}" fill="#2a1420"/></svg>`; } catch { return ''; } };
const lobbyHTML = S => `<div class="kopf"><h2>${t('raumcode')}</h2><button class="kn klein" data-a="raus">${t('raus')}</button></div><div class="seite"><div class="sp" style="gap:16px"><section class="karte sp mitte"><div class="tafel" style="width:100%" aria-label="${LV.code}">${[...LV.code].map(c => `<b>${c}</b>`).join('')}</div><button class="kn blau" data-a="einladen" style="width:100%">${t('senden')}</button><p class="leise">${t('scannen')}</p>${qr(einladLink())}</section></div><div class="sp" style="gap:16px"><section class="karte sp"><h3>${t('dabei')}</h3><div id="leute" class="leute"></div><div id="startz" class="sp"></div></section><section class="karte sp" id="optz"></section></div></div>`;
function lobbyNeu(S) {
  const l = Object.keys(S.sp).sort((a, b) => S.sp[a].o - S.sp[b].o), c = binChef(), o = S.opt;
  setze('#leute', l.map(id => { const p = S.sp[id]; return `<div class="rz ${p.on ? '' : 'weg'}">${av(p.a, o.team ? p.t : 0)}<span class="fuell">${esc(p.n)}${id === MEINE_ID ? ` (${t('du')})` : ''}<small>${id === S.chef ? t('chef') : ''}</small></span>${id === MEINE_ID && o.team ? `<div class="wahl tw">${[1, 2].map(k => `<button class="kn klein" data-a="meinteam" data-v="${k}" aria-pressed="${p.t === k}">${t('t' + k)}</button>`).join('')}</div>` : ''}</div>`; }).join(''));
  const zwei = online(S).length > 1; setze('#startz', c ? `<button class="kn haupt" data-a="lstart" ${zwei ? '' : 'disabled'}>${t('startlive')}</button>${zwei ? '' : `<p class="leise">${t('brauchtzwei')}</p>`}` : `<p>${fuell('wartechef', S.chef)}</p>`);
  const w = (n, werte, akt) => `<div class="wahl">${werte.map(([v, x]) => `<button class="kn klein" data-a="lopt" data-n="${n}" data-v="${v}" aria-pressed="${String(akt) === String(v)}">${x}</button>`).join('')}</div>`;
  setze('#optz', c ? `<h3>${t('was2')}</h3>${w('art', [['foto', t('o_foto')], ['bild', t('o_bild')]], o.art)}<p class="leise">${t(o.art === 'foto' ? 'fotoerkl' : 'bilderkl')}</p><h3>${t('wie')}</h3>${w('team', [[0, t('einzeln')], [1, t('teams')]], o.team)}${o.art === 'foto' ? `<h3>${t('werfoto')}</h3>${w('foto', [['alle', t('reihum')], ['ich', t('nurich')]], o.foto)}` : `<h3>${t('stufe')}</h3>${w('d', [0, 1, 2].map(i => [i, t('s' + i)]), o.d)}`}<h3>${t('runden')}</h3>${w('N', [3, 5, 8, 12].map(i => [i, i]), o.N)}` : `<h3>${t(o.art === 'foto' ? 'o_foto' : 'o_bild')}</h3><p>${t(o.art === 'foto' ? 'fotoerkl' : 'bilderkl')}</p><p class="leise">${t(o.team ? 'teams' : 'einzeln')}, ${o.N} ${t('runden')}</p>`);
}
const chefEnde = S => binChef() ? `<button class="kn haupt" data-a="lstart" style="width:100%">${t('nochmal')}</button><button class="kn blau" data-a="llobby" style="width:100%">${t('andere')}</button>` : `<p>${fuell('wartenoch', S.chef)}</p>`;
function endeHTML(S) {
  const l = Object.keys(S.sp).sort((a, b) => (S.pkt[b] || 0) - (S.pkt[a] || 0) || S.sp[a].o - S.sp[b].o), po = [l[1], l[0], l[2]], h = [92, 132, 64];
  let team = ''; if (S.opt.team) { const m = [1, 2].map(k => { const q = l.filter(i => S.sp[i].t === k); return q.length ? Math.round(q.reduce((s, i) => s + (S.pkt[i] || 0), 0) / q.length) : 0; }); team = `<h2>${m[0] === m[1] ? t('gleich') : t('teamgew').replace('%s', t(m[0] > m[1] ? 't1' : 't2'))}</h2><p>${t('t1')} Ø ${m[0]}, ${t('t2')} Ø ${m[1]}</p>`; }
  return `<div class="kopf"><h2>${t('podest')}</h2><button class="kn klein" data-a="raus">${t('raus')}</button></div><div class="seite"><section class="karte sp mitte">${team}<div class="podest">${po.map((id, k) => id ? `<div>${av(S.sp[id].a, S.opt.team ? S.sp[id].t : 0, k === 1 ? 'gross' : '')}<b>${esc(S.sp[id].n)}</b><i style="height:${h[k]}px">${[2, 1, 3][k]}</i></div>` : '<div></div>').join('')}</div>${S.best && S.sp[S.best.id] ? `<p><b>${t('schnellster')}:</b> ${esc(spName(S.best.id))}, ${zeitS(S.best.ms)}</p>` : ''}</section><section class="karte sp"><div class="rang">${l.map(id => `<div>${av(S.sp[id].a, S.opt.team ? S.sp[id].t : 0)}<div class="bal"><i style="width:${Math.max(4, (S.pkt[id] || 0) / Math.max(1, S.pkt[l[0]] || 0) * 100)}%"></i><span>${esc(S.sp[id].n)}</span></div><b>${S.pkt[id] || 0}</b></div>`).join('')}</div><div id="chefz" class="sp">${chefEnde(S)}</div></section></div>`;
}
function nixMal(netz) { app.innerHTML = `${kopf(LV.code, 'raum')}<section class="karte sp mitte" style="margin:auto;width:min(100%,460px)"><h2>${t(netz ? 'leer' : 'keinnetz')}</h2><p>${t(netz ? 'leer2' : 'keinnetz2')}</p><button class="kn haupt" data-a="lnoch" style="width:100%">${t('nochmals')}</button><button class="kn" data-a="geh" data-v="raum" style="width:100%">${t('zurueck')}</button></section>`; }
Object.assign(S, {
  verbinden: () => `<section class="karte sp mitte" style="margin:auto;width:min(100%,400px)"><div class="wippe">${av(ich.a, 0, 'gross')}</div><h2>${t('verbinde')}</h2></section>`,
  raum: () => `${kopf(t('zusammen'))}<div class="seite"><section class="karte sp"><label class="sp" style="gap:6px"><h3>${t('name')}</h3><input id="name" class="feld" maxlength="14" autocomplete="given-name" value="${esc(ichName)}"></label><p class="fehler" id="f0" role="alert"></p><h3>${t('wer')}</h3>${tiere(i => i === ich.a, 'tier')}</section><div class="sp" style="gap:16px">${LIVE_GEHT ? `<section class="karte sp"><div><h3>${t('beitreten')}</h3><p class="leise">${t('bei3')}</p></div><input id="code" class="feld code" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC234" aria-label="${t('beitreten')}" value="${esc(einCode)}"><p class="fehler" id="f1" role="alert"></p><button class="kn blau" data-a="rein">${t('rein')}</button></section><section class="karte sp"><div><h3>${t('neu')}</h3><p class="leise">${t('neu2')}</p></div><button class="kn haupt" data-a="lneu">${t('oeffnen')}</button></section>` : `<section class="karte sp"><h3>${t('livehier')}</h3><a href="${LIVE_URL}" style="color:inherit;font-weight:700;overflow-wrap:anywhere">${LIVE_URL}</a></section>`}<button class="kn" data-a="geh" data-v="ohne">${t('ohnelive')}</button></div></div>`,
  ohne: () => `${kopf(t('ohnelive'), 'raum')}<p style="margin-bottom:14px">${t('ohne2')}</p><div class="seite"><section class="karte sp"><h3>${t('wer')}</h3>${tiere(i => i === ich.a, 'tier')}<h3>${t('team')}</h3>${wahl('team', [t('t0'), t('t1'), t('t2')], ich.t)}</section><div class="sp" style="gap:16px"><section class="karte sp"><h3>${t('beitreten')}</h3><input id="code" class="feld code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE" aria-label="${t('beitreten')}"><p class="fehler" id="f1" role="alert"></p><button class="kn blau" data-a="rein">${t('rein')}</button></section><section class="karte sp"><h3>${t('neu')}</h3><span class="leise">${t('stufe')}</span>${wahl('d', [t('s0'), t('s1'), t('s2')], opt.d)}<span class="leise">${t('runden')}</span>${wahl('r', RUNDEN, opt.r)}<span class="leise">${t('startin')}</span>${wahl('m', [1, 2, 5].map(m => m + ' ' + t('min')), opt.m)}<button class="kn haupt" data-a="oeffnen">${t('oeffnen')}</button></section></div></div>`,
  holen: () => `${kopf(t('holen'))}<div class="seite"><section class="karte sp"><p>${t('holen_ios')}</p><p>${t('holen_and')}</p></section><section class="karte sp mitte"><p>${t('linkweiter')}</p><b style="overflow-wrap:anywhere">${LIVE_URL}</b><button class="kn blau" data-a="linksenden">${t('linksenden')}</button>${qr(LIVE_URL)}</section></div>`
});
let einCode = '', W = null;

/* ---------- Foto wählen, antippen, benennen ---------- */
async function fotoLaden(datei) {
  let b; try { b = await createImageBitmap(datei, { imageOrientation: 'from-image' }); } catch { b = await new Promise((ok, nein) => { const i = new Image(); i.onload = () => ok(i); i.onerror = nein; i.src = URL.createObjectURL(datei); }); }
  const bw = b.width, bh = b.height, f = Math.min(1, 1100 / Math.max(bw, bh)), c = document.createElement('canvas'); c.width = Math.round(bw * f); c.height = Math.round(bh * f); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); // neu gezeichnet: Ort und Kameradaten sind weg
  let blob; for (const q of [.76, .62, .48, .36]) { blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', q)); if (blob.size < 230000) break; }
  const pid = zufall(5); LV.fotos[pid] = { url: URL.createObjectURL(blob), b: new Uint8Array(await blob.arrayBuffer()), w: c.width, h: c.height, c }; return pid;
}
function fotoSenden(pid, nur) { const f = LV.fotos[pid], T = 18000, n = Math.ceil(f.b.length / T); (nur || [...Array(n).keys()]).forEach((i, k) => setTimeout(() => { if (!LV) return; let s = ''; for (const x of f.b.subarray(i * T, i * T + T)) s += String.fromCharCode(x); Netz.send({ t: 'foto', p: pid, i, n, w: f.w, h: f.h, d: btoa(s) }); }, k * 40)); }
function fotoTeil(m) { let f = LV.fotos[m.p]; if (f?.url || !(m.n > 0 && m.n < 40)) return; f = LV.fotos[m.p] ??= { t: Array(m.n).fill(null), w: m.w, h: m.h }; f.t[m.i] = Uint8Array.from(atob(m.d), c => c.charCodeAt(0)); LV.willZeit = Date.now(); if (f.t.every(Boolean)) { f.url = URL.createObjectURL(new Blob(f.t, { type: 'image/jpeg' })); f.t = [1]; LV.M.hf = m.p; sendDa(); } }
const fotoRahmen = (g, zeig, id = 'foto') => { const f = LV.fotos[g.pid]; return `<div class="rahmen foto" id="${id}" style="--v:${f.w / f.h};aspect-ratio:${f.w}/${f.h}"><img src="${f.url}" alt="" draggable="false">${zeig && g.x != null ? `<i class="kreis" style="left:${g.x * 100}%;top:${g.y * 100}%;width:${g.r * 200}%"></i>` : ''}</div>`; };
function farbeAn(f, x, y) { // Farbe am angetippten Ort vorschlagen
  try { const q = Math.round(f.w * .035), d = f.c.getContext('2d').getImageData(Math.max(0, x * f.w - q / 2), Math.max(0, y * f.h - q / 2), q, q).data; let r = 0, g = 0, b = 0, n = d.length / 4; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; } r /= n * 255; g /= n * 255; b /= n * 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn, s = mx ? c / mx : 0; if (mx < .22) return 's'; if (s < .16) return mx > .78 ? 'w' : 'a'; const h = 60 * (mx === r ? ((g - b) / c + 6) % 6 : mx === g ? (b - r) / c + 2 : (r - g) / c + 4); if (h < 45 && h > 8 && mx < .68) return 'u'; return h < 14 || h > 345 ? (s < .5 && mx > .7 ? 'p' : 'r') : h < 42 ? 'o' : h < 68 ? 'g' : h < 170 ? 'n' : h < 255 ? 'b' : h < 295 ? 'l' : 'p'; } catch { return 'r'; }
}
function wahlMal() {
  const kp = `<div class="kopf"><button class="zu" data-a="frag" aria-label="${t('raus')}">${X}</button><b class="fuell">${t('dudran')}</b></div>`;
  if (W.schritt === 'foto') app.innerHTML = `${kp}<section class="karte sp mitte" style="margin:auto;width:min(100%,520px)"><div style="width:120px">${KAM.replace('class="sym"', '')}</div><h2>${t('machfoto')}</h2><p class="leise">${t('fotonicht')}</p><label class="kn haupt fknopf">${t('kamera')}<input id="kam" type="file" accept="image/*" capture="environment"></label><label class="kn fknopf">${t('galerie')}<input id="gal" type="file" accept="image/*"></label>${W.letztes ? `<button class="kn blau" data-a="walt" style="width:100%">${t('altesfoto')}</button>` : ''}<p class="fehler" id="f3" role="alert"></p></section>`;
  if (W.schritt === 'punkt') app.innerHTML = `<div class="spiel">${`<div class="leiste"><button class="zu" data-a="frag" aria-label="${t('raus')}">${X}</button><b class="fuell">${t('dudran')}</b><button class="kn klein" data-a="wneu">${t('neuesfoto')}</button></div>`}<div class="hinweis" style="min-height:64px"><div class="gr" style="font-size:22px">${t('tippfoto')}</div></div><div class="buehne">${fotoRahmen(W, W.x != null, 'wfoto')}</div><div class="fuss">${W.x == null ? '' : `<div class="zeile" style="flex-wrap:nowrap"><div class="wahl fuell">${[0, 1, 2].map(i => `<button class="kn klein" data-a="wgr" data-v="${i}" aria-pressed="${W.gr === i}">${t('g' + i)}</button>`).join('')}</div><button class="kn haupt" style="font-size:19px;min-height:52px" data-a="wweiter">${t('weiter')}</button></div>`}</div></div>`;
  if (W.schritt === 'wort') { app.innerHTML = `${kp}<div class="seite"><form class="karte sp" data-f="wort"><label class="sp" style="gap:6px"><h3>${t('wasist')}</h3><input id="wort" class="feld" maxlength="30" autocomplete="off" placeholder="${t('zb')}" value="${esc(W.w || '')}"></label><label class="sp" style="gap:6px"><span class="leise">${t('auch')}</span><input id="wort2" class="feld" maxlength="80" autocomplete="off" placeholder="${t('zb2')}" value="${esc(W.w2 || '')}"></label><h3>${t('dieFarbe')}</h3><div class="farben">${Object.keys(FARBEN).map(f => `<button type="button" class="${'rnblus'.includes(f) ? 'hell' : ''}" style="background:${FARBEN[f][0]}" data-a="wfarbe" data-v="${f}" aria-pressed="${W.k === f}">${farbName(f)}</button>`).join('')}</div><p class="fehler" id="f3" role="alert"></p><button class="kn haupt">${t('abschicken')}</button><button type="button" class="kn klein" data-a="wzur">${t('zurueck')}</button></form><div class="nurpc">${fotoRahmen(W, true, 'wfoto2')}</div></div>`; if (matchMedia('(pointer:fine)').matches) $('#wort').focus(); }
}

/* ---------- Raten: antippen oder schreiben ---------- */
const norm = s => { s = s.toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').trim().replace(/^(der|die|das|ein|eine|einen|the|a|an|nje) +/, '').replace(/ +/g, ''); return s.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/ph/g, 'f').replace(/ie/g, 'i').replace(/ck/g, 'k').replace(/tz/g, 'z').replace(/dt/g, 't').replace(/([aeiou])h/g, '$1').replace(/y/g, 'i').replace(/(.)\1+/g, '$1'); };
const abstand = (a, b) => { let v = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(n[j - 1] + 1, v[j] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = n; } return v[b.length]; };
const stimmt = (rat, woerter) => { const r = norm(rat); return !!r && woerter.some(w => { const x = norm(w); if (!x) return false; if (x === r) return true; const k = Math.min(x.length, r.length); if (k >= 4 && (x.endsWith(r) || r.endsWith(x))) return true; if (x.length < 8 && r[0] !== x[0]) return false; return abstand(r, x) <= (x.length <= 4 ? 0 : x.length <= 7 ? 1 : 2) && r.length > 3; }); };
const fotoHin = s => s < 22 ? 1 : s < 42 ? 2 : 3;
const fotoHinHTML = (g, h) => farbeHTML(g.k) + (h > 2 ? `<div class="tipp">${esc(g.w[0][0].toUpperCase() + g.w[0].slice(1).replace(/[^\s-]/g, ' _'))} (${g.w[0].replace(/[\s-]/g, '').length} ${t('buchstaben')})</div>` : h > 1 ? `<div class="tipp">${t('buchst')} ${esc(g.w[0][0].toUpperCase())}</div>` : '');
const ratenMal = () => { const e = $('#raten'); if (e) e.innerHTML = LV.raten.slice(-2).map(x => `<span><b>${esc(spName(x.id))}:</b> ${esc(x.w)}</span>`).join(''); };
function liveTreffer(x, y) {
  const S = LV.S, foto = S.opt.art === 'foto', r = foto ? null : LV.runden[S.i], s = raumZeit() - S.t0; if (S.ph !== 'los' || LV.M.ms != null) return;
  LV.M.ms = Math.max(0, s - (r?.art === 'fehlt' ? MERK * 1000 : 0)); LV.M.r = runKey(S); sendDa(); klang.gut(); ruhe(); konfetti(x, y);
  $('#hin').innerHTML = gefundenHTML(S); $('.nacht')?.remove(); $('#rahmen')?.classList.remove('licht');
  if (foto) { const f = $('#foto'); if (f) f.outerHTML = fotoRahmen(S.ge, true); app.querySelectorAll('.rat input,.rat button').forEach(e => { e.disabled = true; }); document.activeElement?.blur?.(); }
  else { const g = geheim(r); if (!sticker.includes(g.id)) { sticker.push(g.id); mer('sticker', sticker); } if (r.art === 'fehlt') { $('#rahmen').innerHTML = szSVG(r, { zeig: r.geheim }); $('.karten')?.remove(); } }
}
function liveDaneben() { LV.M.f = (LV.M.f || 0) + 1; LV.sperre = Date.now() + 700; klang.schlecht(); const ra = $('#foto') || $('#rahmen'); if (ra) { ra.classList.remove('nass'); void ra.offsetWidth; ra.classList.add('nass'); } sendDa(); }
function liveTipp(i, x, y) { const S = LV.S; if (S.ph !== 'los' || S.opt.art !== 'bild' || LV.M.ms != null || Date.now() < (LV.sperre || 0)) return; const r = LV.runden[S.i]; if (r.art === 'fehlt') return; i === r.geheim ? liveTreffer(x, y) : liveDaneben(); }
function fotoTipp(e, ra) {
  const b = ra.getBoundingClientRect(), x = (e.clientX - b.left - 3) / (b.width - 6), y = (e.clientY - b.top - 3) / (b.height - 6);
  if (ra.id === 'wfoto') { const f = LV.fotos[W.pid]; W.x = Math.min(1, Math.max(0, x)); W.y = Math.min(1, Math.max(0, y)); W.gr ??= 1; W.r = RADIUS[W.gr]; W.k = f.c ? farbeAn(f, W.x, W.y) : W.k || 'r'; klang.klick(); wahlMal(); return; }
  const S = LV.S, g = S.ge; if (ra.id !== 'foto' || S.ph !== 'los' || S.maler === MEINE_ID || LV.M.ms != null || Date.now() < (LV.sperre || 0)) return; const f = LV.fotos[g.pid];
  if (Math.hypot(x - g.x, (y - g.y) * f.h / f.w) <= g.r * 1.2) liveTreffer(e.clientX, e.clientY); else { const k = document.createElement('i'); k.className = 'fehlkreuz'; k.style.left = x * 100 + '%'; k.style.top = y * 100 + '%'; k.innerHTML = X; ra.append(k); setTimeout(() => k.remove(), 900); liveDaneben(); }
}

/* ---------- Knöpfe ---------- */
const teilen = async (text, url, b) => { try { if (navigator.share && !matchMedia('(pointer:fine)').matches) { await navigator.share({ text, url }); return; } } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(text + ' ' + url); const a = b.textContent; b.textContent = t('kopiert'); setTimeout(() => { if (b.isConnected) b.textContent = a; }, 1600); } catch {} };
const nameOk = () => { const v = ($('#name')?.value ?? ichName).trim(); if (!v) { $('#f0').textContent = t('namefehlt'); $('#name')?.focus(); klang.schlecht(); return false; } ichName = v.slice(0, 14); mer('name', ichName); return true; };
Object.assign(A, {
  lneu: () => { if (nameOk()) raumAuf(neuerCode(), true); }, lnoch: () => { const c = LV.code; Netz.zu(); LV = null; raumAuf(c, false); },
  einladen: (v, b) => teilen(t('einlad2') + LV.code, einladLink(), b), linksenden: (v, b) => teilen(t('titel'), LIVE_URL, b),
  meinteam: v => { LV.M.tm = +v; sendDa(); if (binChef()) lobbyNeu(LV.S); },
  lopt: (v, b) => { const o = LV.S.opt, n = b.dataset.n; o[n] = ['team', 'd', 'N'].includes(n) ? +v : v; ruf(); lobbyNeu(LV.S); LV.wv = LV.S.v; }, lstart: () => spielAn(), llobby: () => phase('lobby', { seed: null, ge: null, maler: null, fund: {} }),
  lskip: () => { const S = LV.S; $('#frage')?.remove(); if (S.ph === 'los') auswerten(); else S.i + 1 >= S.opt.N ? phase('ende') : rundeAn(S.i + 1); }, lende: () => phase('ende'),
  wneu: () => { W = { schritt: 'foto', letztes: W.pid }; wahlMal(); }, walt: () => { W = { schritt: 'punkt', pid: W.letztes }; wahlMal(); }, wgr: v => { W.gr = +v; W.r = RADIUS[W.gr]; wahlMal(); }, wweiter: () => { W.schritt = 'wort'; wahlMal(); }, wzur: () => { W.w = $('#wort').value; W.w2 = $('#wort2').value; W.schritt = 'punkt'; wahlMal(); },
  wfarbe: (v, b) => { W.k = v; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  holen: () => { if (window.EINBAU) { EINBAU.prompt(); EINBAU = null; } else geh('holen'); }
});
window.EINBAU = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.EINBAU = e; });
app.addEventListener('change', async e => { if (!['kam', 'gal'].includes(e.target.id) || !e.target.files[0]) return; try { const p = await fotoLaden(e.target.files[0]); W = { schritt: 'punkt', pid: p }; wahlMal(); } catch { $('#f3').textContent = t('fotofehl'); } });
const FORM = {
  raten: () => { const e = $('#ratwort'), v = e.value.trim(), S = LV.S; if (!v || S.ph !== 'los' || LV.M.ms != null) return; if (stimmt(v, S.ge.w)) { const b = e.getBoundingClientRect(); liveTreffer(b.left + b.width / 2, b.top + 120); } else { LV.raten.push({ id: MEINE_ID, w: v }); ratenMal(); Netz.send({ t: 'rat', w: v }); liveDaneben(); e.value = ''; } },
  wort: () => { W.w = $('#wort').value.trim(); W.w2 = $('#wort2').value; if (!norm(W.w)) { $('#f3').textContent = t('wortfehlt'); return; } const S = LV.S; if (S.ph !== 'wahl' || S.maler !== MEINE_ID) return; LV.M.hf = W.pid; LV.M.ge = { key: runKey(S), pid: W.pid, x: W.x, y: W.y, r: W.r, k: W.k, w: [W.w, ...W.w2.split(/[,;]/).map(x => x.trim()).filter(Boolean)].slice(0, 6) }; app.innerHTML = warteL(S, t('fotokommt')); if (!LV.fotos[W.pid].weg) { LV.fotos[W.pid].weg = 1; fotoSenden(W.pid); } sendDa(); }
};
