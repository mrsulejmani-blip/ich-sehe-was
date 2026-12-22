/* ================= Live zusammen spielen ================= */
/* Alle Nachrichten sind mit dem Raum-Code verschlüsselt. Der Vermittler sieht keine Namen. */
const LIVE_URL = 'https://mrsulejmani-blip.github.io/ich-sehe-was/albanisch/';
const LIVE_GEHT = !/claude/.test(location.hostname) && !!window.crypto?.subtle && !!window.mqtt;
const VERMITTLER = window.TEST_VERMITTLER || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
Object.assign(TX, {
  name: ['Dein Name', 'Emri yt', 'Your name'], namefehlt: ['Trag zuerst deinen Namen ein.', 'Shkruaj së pari emrin tënd.', 'Enter your name first.'], tier: ['Welches Tier bist du?', 'Cila kafshë je ti?', 'Which animal are you?'],
  beitreten: ['Code eingeben', 'Shkruaj kodin', 'Enter a code'], bei3: ['Tippe den Code ein, den dir jemand geschickt hat.', 'Shkruaje kodin që ta ka dërguar dikush.', 'Type the code someone sent you.'], rein: ['Mitspielen', 'Hyr në lojë', 'Join'], falschcode: ['Der Code hat 6 Zeichen. Schau nochmals genau.', 'Kodi ka 6 shenja. Shikoje edhe një herë.', 'The code has 6 characters. Check it again.'],
  neu: ['Neuer Raum', 'Dhomë e re', 'New room'], neu2: ['Du öffnest den Raum, die anderen kommen mit Link oder Code dazu. Niemand braucht ein Konto.', 'Ti e hap dhomën, të tjerët hyjnë me link ose kod. Askujt s’i duhet llogari.', 'You open the room, the others join by link or code. Nobody needs an account.'], oeffnen: ['Raum öffnen', 'Hap dhomën', 'Open room'],
  verbinde: ['Verbinde…', 'Duke u lidhur…', 'Connecting…'], keinnetz: ['Keine Live-Verbindung', 'S’ka lidhje live', 'No live connection'], keinnetz2: ['Prüfe das Internet und versuch es nochmals.', 'Kontrollo internetin dhe provo sërish.', 'Check your internet and try again.'], nochmals: ['Nochmals versuchen', 'Provo sërish', 'Try again'], leer: ['In diesem Raum ist niemand', 'Në këtë dhomë s’ka askënd', 'Nobody is in this room'], leer2: ['Stimmt der Code? Der andere muss das Spiel offen haben.', 'A është kodi i saktë? Tjetri duhet ta ketë lojën hapur.', 'Is the code right? The other person must have the game open.'], livehier: ['Zusammen spielt ihr hier:', 'Bashkë luani këtu:', 'Play together here:'],
  raumcode: ['Euer Raum-Code', 'Kodi i dhomës', 'Your room code'], senden: ['Einladung senden', 'Dërgo ftesën', 'Send invitation'], einlad: ['Komm, wir spielen «Si thonë te ju?» und lernen Albanisch! Code: ', 'Eja të luajmë «Si thonë te ju?»! Kodi: ', 'Let’s play “Si thonë te ju?” and learn Albanian! Code: '], scannen: ['Oder scannen', 'Ose skano', 'Or scan'], raus: ['Raum verlassen', 'Dil nga dhoma', 'Leave room'],
  dabei: ['Wer ist dabei?', 'Kush është këtu?', 'Who is here?'], kam: ['%s ist beigetreten', '%s u bashkua', '%s joined'], ging: ['%s ist gegangen', '%s doli', '%s left'], du: ['du', 'ti', 'you'], chef: ['hat den Raum geöffnet', 'e hapi dhomën', 'opened the room'], startlive: ['Spiel starten', 'Fillo lojën', 'Start game'], brauchtzwei: ['Es braucht noch jemanden.', 'Duhet edhe dikush.', 'You need one more player.'], wartechef: ['Warte, bis %s startet.', 'Prit derisa %s ta fillojë.', 'Wait for %s to start.'],
  wie: ['Wie spielt ihr?', 'Si luani?', 'How do you play?'], einzeln: ['Jeder für sich', 'Secili për vete', 'Everyone for themselves'], teams: ['In Teams', 'Në ekipe', 'In teams'], t1: ['Blau', 'Blu', 'Blue'], t2: ['Rot', 'Kuq', 'Red'], teamgew: ['Team %s gewinnt!', 'Ekipi %s fitoi!', 'Team %s wins!'],
  los: ['Gleich geht’s los', 'Po fillojmë', 'Get ready'], schnell: ['Wer es zuerst findet, bekommt am meisten Punkte.', 'Kush e gjen i pari, merr më shumë pikë.', 'Whoever finds it first gets the most points.'], niemand: ['Niemand hat es gefunden', 'Askush nuk e gjeti', 'Nobody found it'], warteauf: ['Schau, ob die anderen es auch finden.', 'Shiko a e gjejnë edhe të tjerët.', 'See if the others find it too.'], podest: ['Podest', 'Podiumi', 'Podium'], andere: ['Etwas ändern', 'Ndrysho diçka', 'Change something'], wartenoch: ['Warte, ob %s nochmals startet.', 'Prit nëse %s e nis sërish.', 'Wait for %s to start again.'],
  holen: ['Aufs Handy holen', 'Vendose në telefon', 'Put it on your phone'], holen_ios: ['Auf dem iPhone: Tippe unten auf «Teilen», dann auf «Zum Home-Bildschirm».', 'Në iPhone: prek «Ndaj» poshtë, pastaj «Shto te ekrani bazë».', 'On iPhone: tap “Share”, then “Add to Home Screen”.'], holen_and: ['Auf Android: Tippe oben rechts auf die drei Punkte, dann auf «App installieren» oder «Zum Startbildschirm».', 'Në Android: prek tri pikat lart djathtas, pastaj «Instalo aplikacionin».', 'On Android: tap the three dots, then “Install app”.'], linkweiter: ['Schick den anderen diesen Link. Sie holen es sich genauso.', 'Dërgoju të tjerëve këtë link. E vendosin njësoj.', 'Send the others this link. They install it the same way.'], linksenden: ['Link senden', 'Dërgo linkun', 'Send link']
});
const ABC = 'ABCDEFGHJKMNPQRSTVWXYZ23456789', saeubern = s => s.toUpperCase().replace(/[^A-Z0-9]/g, ''), codeOk = c => c.length === 6 && [...c].every(x => ABC.includes(x));
const zufall = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
const MEINE_ID = lad('id', null) || (() => { const i = zufall(6); mer('id', i); return i; })();
const PLATZ = [100, 75, 60, 50, 40, 30], VORZ = 3.2, AUFZ = 11;

/* ---------- Verbindung ---------- */
const enc = new TextEncoder(), dekod = new TextDecoder();
const Netz = {
  cl: [], gesehen: new Set(), key: null, thema: '',
  async auf(code, hoere) {
    this.zu(); const lauf = this.lauf = {};
    const roh = await crypto.subtle.importKey('raw', enc.encode('si-thone|' + code), 'PBKDF2', false, ['deriveBits']);
    const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('si-thone/raum/1'), iterations: 250000 }, roh, 384));
    const key = await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    if (this.lauf !== lauf) return; this.key = key; this.thema = 'sithone1/' + [...b.slice(32)].map(x => x.toString(16).padStart(2, '0')).join('');
    this.cl = VERMITTLER.map(u => {
      const c = mqtt.connect(u, { clientId: 'sit' + zufall(9), clean: true, keepalive: 25, reconnectPeriod: 2500, connectTimeout: 9000 });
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
let LV = null, einCode = '';
const raumZeit = () => Date.now() + (LV?.off || 0), binChef = () => LV?.S?.chef === MEINE_ID, runKey = Q => `${Q.gspl}/${Q.i}`;
const spName = id => LV.S.sp[id]?.n || '?';
const adresse = h => { try { history.replaceState(null, '', location.pathname + (h ? '#' + h : '')); } catch {} };
function raumAuf(code, neu) {
  geh('verbinden'); const alt = lad('raum', null), wieder = alt && alt.code === code && Date.now() - alt.zeit < 7200000 ? alt : null;
  LV = { code, da: {}, off: wieder?.off || 0, off0: !wieder, rtt: 1e9, n: 0, start: Date.now(), M: { n: ichName, a: ichA, tm: 0 }, S: null, key: '', sZeit: Date.now(), wv: -1 };
  if (neu) LV.S = { v: 1, term: 1, chef: MEINE_ID, o: 0, opt: { th: opt.th, d: opt.d, N: opt.N, team: 0 }, sp: {}, ph: 'lobby', gspl: 0, i: 0, pkt: {}, fund: {}, fehl: {} };
  else if (wieder?.S?.chef === MEINE_ID) { LV.S = wieder.S; LV.S.v += 20; }
  if (LV.S) daRein(MEINE_ID, LV.M);
  adresse(code); Netz.auf(code, nachricht).catch(() => {}); clearInterval(uhr); uhr = setInterval(liveTakt, 100); wach();
}
const wach = () => { try { navigator.wakeLock?.request('screen').then(w => LV ? (LV.wach = w) : w.release()).catch(() => {}); } catch {} };
document.addEventListener('visibilitychange', () => { if (LV && !document.hidden) { wach(); LV.n = 0; } });
function raumZu() { if (!LV) return; if (Netz.da()) Netz.send({ t: 'weg' }).then(() => setTimeout(() => { if (!LV) Netz.zu(); }, 400)); else Netz.zu(); try { LV.wach?.release(); } catch {} LV = null; mer('raum', null); adresse(''); }
const merkRaum = () => { if (LV?.S) mer('raum', { code: LV.code, off: LV.off, zeit: Date.now(), S: LV.S }); };
function nachricht(m) {
  if (!LV) return; const Q = LV.S;
  if (m.t === 'stand') { const n = m.S; if (Q && (n.term < Q.term || (n.term === Q.term && (n.chef === Q.chef ? n.v < Q.v : n.chef > Q.chef)))) return; if (LV.off0) { LV.off = m.j - Date.now(); LV.off0 = false; } LV.S = n; LV.sZeit = Date.now(); wechsel(Q, n); merkRaum(); }
  else if (m.t === 'da') { LV.da[m.v] = { s: m.s, zeit: Date.now() }; if (binChef()) { daRein(m.v, m.s); if (m.c) Netz.send({ t: 'uhr', an: m.v, c: m.c, j: raumZeit() }); } }
  else if (m.t === 'uhr' && m.an === MEINE_ID) { const j = Date.now(), r = j - m.c; if (r < LV.rtt + 15) { LV.rtt = r; LV.off = m.j - (m.c + j) / 2; } }
  else if (m.t === 'weg') { delete LV.da[m.v]; if (Q && Q.chef === m.v) LV.sZeit = Date.now() - 9000; else if (binChef() && Q.sp[m.v]) { if (Q.ph === 'lobby') delete Q.sp[m.v]; else Q.sp[m.v].on = 0; ruf(); } }
}
const sendDa = () => { const u = LV.n < 6 || LV.n % 6 === 0; LV.n++; LV.daZeit = Date.now(); Netz.send({ t: 'da', s: LV.M, ...(u && !binChef() ? { c: Date.now() } : {}) }); if (binChef()) daRein(MEINE_ID, LV.M); };
const ruf = () => { const Q = LV.S; Q.v++; LV.sZeit = LV.rufZeit = Date.now(); Netz.send({ t: 'stand', S: Q, j: raumZeit() }); merkRaum(); };
function wechsel(alt, n) { if (!alt) { klang.los(); return; } for (const id in n.sp) if (!alt.sp[id] && id !== MEINE_ID) melde(t('kam', n.sp[id].n)); for (const id in alt.sp) if (!n.sp[id]) melde(t('ging', alt.sp[id].n)); for (const id in n.fund) if (!alt.fund[id] && id !== MEINE_ID && alt.i === n.i) klang.tipp(); }
function melde(s) { klang.tipp(); let m = document.getElementById('meldung'); if (!m) { m = document.createElement('div'); m.id = 'meldung'; m.setAttribute('role', 'status'); document.body.append(m); } m.textContent = s; m.className = ''; void m.offsetWidth; m.className = 'an'; }

/* ---------- Raumchef ---------- */
function daRein(id, s) {
  const Q = LV.S; let neu = false, p = Q.sp[id];
  if (!p) { if (Object.keys(Q.sp).length >= 12) return; const z = [1, 2].map(k => Object.values(Q.sp).filter(x => x.t === k).length); p = Q.sp[id] = { n: '', a: 0, t: z[1] < z[0] ? 2 : 1, o: ++Q.o, on: 1 }; neu = true; if (id !== MEINE_ID) melde(t('kam', String(s.n).slice(0, 14))); }
  const n = String(s.n || '?').slice(0, 14), a = Math.max(0, Math.min(11, s.a | 0));
  if (p.n !== n || p.a !== a || (s.tm && p.t !== s.tm) || !p.on) { p.n = n; p.a = a; if (s.tm === 1 || s.tm === 2) p.t = s.tm; p.on = 1; neu = true; }
  if (Q.ph === 'los' && s.r === runKey(Q)) { if (s.ms != null && Q.fund[id] == null) { Q.fund[id] = Math.max(0, Math.round(s.ms)); neu = true; } if ((s.f || 0) !== (Q.fehl[id] || 0)) Q.fehl[id] = s.f | 0; }
  if (neu) ruf();
}
const phase = (ph, extra = {}) => { Object.assign(LV.S, { ph, t0: raumZeit() + (ph === 'vor' ? 250 : 0) }, extra); ruf(); };
const online = Q => Object.keys(Q.sp).filter(i => Q.sp[i].on).sort((a, b) => Q.sp[a].o - Q.sp[b].o);
const rundeAn = i => { Object.assign(LV.S, { i, fund: {}, fehl: {}, rang: null }); phase('vor'); };
function spielAn() { const Q = LV.S; Object.assign(Q, { gspl: Q.gspl + 1, seed: zufall(6), pkt: {} }); for (const id in Q.sp) if (!Q.sp[id].on) delete Q.sp[id]; rundeAn(0); }
function auswerten() { const Q = LV.S, l = Object.entries(Q.fund).sort((a, b) => a[1] - b[1]); Q.rang = l.map(([id, ms], k) => { const p = Math.max(10, PLATZ[Math.min(k, 5)] - 5 * (Q.fehl[id] || 0)); Q.pkt[id] = (Q.pkt[id] || 0) + p; return { id, ms, p }; }); phase('auf'); }
function chefTakt() {
  const Q = LV.S, s = (raumZeit() - Q.t0) / 1000, j = Date.now(); let neu = false;
  for (const id in Q.sp) { const on = id === MEINE_ID || j - (LV.da[id]?.zeit ?? LV.start) < 12000 ? 1 : 0; if (Q.sp[id].on && !on) { Q.sp[id].on = 0; neu = true; } }
  if (Q.ph === 'vor' && s >= VORZ) phase('los');
  else if (Q.ph === 'los') { const r = online(Q), alle = r.length && r.every(i => Q.fund[i] != null); if (alle && !LV.fertig) LV.fertig = j + 1000; if (!alle) LV.fertig = 0; if (s >= ZEIT[Q.opt.d] + .4 || (LV.fertig && j > LV.fertig)) { LV.fertig = 0; auswerten(); } }
  else if (Q.ph === 'auf' && s >= AUFZ) Q.i + 1 >= Q.opt.N ? phase('ende') : rundeAn(Q.i + 1);
  else if (neu || j - (LV.rufZeit || 0) > 1600) ruf();
}

/* ---------- Takt auf jedem Handy ---------- */
function liveTakt() {
  if (!LV) return; const j = Date.now();
  if (j - (LV.daZeit || 0) > (LV.n < 6 ? 500 : 2500) && Netz.da()) sendDa();
  if (!LV.S) { if (j - LV.start > (Netz.da() ? 9000 : 13000) && schirm !== 'nix') { schirm = 'nix'; nixMal(Netz.da()); } return; }
  if (binChef()) chefTakt();
  else if (j - LV.sZeit > 9000 && Netz.da()) { const Q = LV.S, l = Object.keys(Q.sp).filter(i => i !== Q.chef && (i === MEINE_ID || j - (LV.da[i]?.zeit || 0) < 7000)).sort((a, b) => Q.sp[a].o - Q.sp[b].o), k = l.indexOf(MEINE_ID); if (k >= 0 && j - LV.sZeit > 9000 + k * 3000) { if (Q.sp[Q.chef]) Q.sp[Q.chef].on = 0; Q.term++; Q.chef = MEINE_ID; for (const i of l) LV.da[i] ??= { zeit: j, s: {} }; ruf(); } }
  const Q = LV.S, s = Math.max(0, (raumZeit() - Q.t0) / 1000); schirm = 'live';
  if (Q.seed && LV.plan !== Q.seed) { LV.plan = Q.seed; LV.R = baueRunden(Q.seed, Q.opt); }
  if (Q.ph === 'los' && LV.M.r !== runKey(Q)) LV.M = { ...LV.M, r: runKey(Q), ms: null, f: 0 };
  const key = [Q.ph, Q.ph === 'lobby' ? 0 : runKey(Q)].join();
  if (key !== LV.key) { LV.key = key; LV.wv = Q.v; malLive(Q); }
  else if (LV.wv !== Q.v) { LV.wv = Q.v; setze('#wer', werHTML(Q)); if (Q.ph === 'lobby') lobbyNeu(Q); if (Q.ph === 'ende') setze('#chefz', chefEnde(Q)); }
  const z = $('#zahl'); if (z && Q.ph === 'vor') { const x = String(Math.max(1, Math.ceil(VORZ - s))); if (z.textContent !== x) { z.textContent = x; klang.tick(); } }
  if (Q.ph === 'los') { const P = ZEIT[Q.opt.d], b = $('.zeit'); if (b) b.style.transform = `scaleX(${Math.max(0, 1 - s / P)})`; if (LV.M.ms == null) { const h = s > P * .6 ? 3 : s > P * .33 ? 1 : 0; if (h !== LV.hin) { LV.hin = h; if (h) klang.tipp(); const e = $('#hinz'); if (e) e.innerHTML = frage(LV.R[Q.i], h); } } }
}
/* Nur neu zeichnen, wenn sich etwas geändert hat: sonst geht ein Tippen verloren */
const setze = (sel, h) => { const e = $(sel); if (e && e.alt !== h) { e.alt = h; e.innerHTML = h; } };
const reihe2 = Q => Object.keys(Q.sp).sort((a, b) => Q.sp[a].o - Q.sp[b].o);
const werHTML = Q => { const l = Object.entries(Q.fund).sort((a, b) => a[1] - b[1]).map(x => x[0]); return reihe2(Q).map(id => { const p = Q.sp[id], k = l.indexOf(id); return `<div class="wr ${p.on ? '' : 'weg'} ${k >= 0 ? 'hat' : ''}">${av(p.a, Q.opt.team ? p.t : 0)}${k >= 0 ? `<b class="pl">${k + 1}</b>` : ''}<span>${esc(p.n)}</span></div>`; }).join(''); };
function malLive(Q) {
  scrollTo(0, 0); const r = LV.R?.[Q.i], pk = Q.pkt[MEINE_ID] || 0; app.className = 'sch-spiel';
  if (Q.ph === 'lobby') { app.className = 'sch-raum'; app.innerHTML = lobbyHTML(); lobbyNeu(Q); }
  if (Q.ph === 'vor') { LV.hin = 0; app.innerHTML = `<div class="spiel such">${leiste(Q.i, Q.opt.N, pk)}<div class="hinweis" style="text-align:center"><div class="gross">${t('los')}</div><p>${t('schnell')}</p></div><div class="buehne"><div class="zaehler riesig" id="zahl">3</div></div><div class="fuss wer" id="wer">${werHTML(Q)}</div></div>`; }
  if (Q.ph === 'los') { klang.los(); const hab = LV.M.ms != null; LV.hin = 0; app.innerHTML = `<div class="spiel such">${leiste(Q.i, Q.opt.N, pk)}<div class="hinweis" id="hin"><div id="hinz">${hab ? habHTML() : frage(r)}</div><i class="zeit"></i></div><div class="buehne"><div class="rahmen ${hab ? 'zeig' : ''}" id="rahmen">${szSVG(r, hab)}</div></div><div class="fuss wer" id="wer">${werHTML(Q)}</div></div>`; if (stimmen.has(r.w.std)) abspielen(r.w.std); }
  if (Q.ph === 'auf') { const ich = Q.rang.find(x => x.id === MEINE_ID); merke(r.w, !!ich); LV.w = [...(LV.w || []).filter(x => x[0] !== r.w.std), [r.w.std, !!ich]]; if (ich && Q.rang[0].id === MEINE_ID) { klang.sieg(); konfetti(innerWidth / 2, innerHeight / 3, 40); }
    app.innerHTML = `<div class="auf"><div class="aufk ${ich ? '' : 'nix'}">${bild(r.w.bild, r.dinge[r.ziel].k)}<div><p>${ich ? `${t('gefunden')} +${ich.p}` : t('zeitum')}</p><h1>${esc(sinn(r.w))}</h1></div></div><section class="aufu sp"><div class="liste karte">${Q.rang.length ? Q.rang.map((x, k) => Q.sp[x.id] ? `<div class="rz"><b class="nr">${k + 1}</b>${av(Q.sp[x.id].a, Q.opt.team ? Q.sp[x.id].t : 0)}<span class="fuell">${esc(Q.sp[x.id].n)}<small>${(x.ms / 1000).toFixed(1).replace('.', L === 2 ? '.' : ',')} s</small></span><b>+${x.p}</b></div>` : '').join('') : `<b>${t('niemand')}</b>`}</div>${karteWort(r.w, r.ort)}</section></div>`; }
  if (Q.ph === 'ende') { klang.sieg(); konfetti(innerWidth / 2, innerHeight / 3, 70); app.innerHTML = endeHTML(Q); }
}
const habHTML = () => `<div style="text-align:center"><div class="gross">${t('gefunden')}</div><p>${t('warteauf')}</p></div>`;
function liveTipp(i, x, y) { const Q = LV?.S; if (!Q || Q.ph !== 'los' || LV.M.ms != null || Date.now() < (LV.sperre || 0)) return; const r = LV.R[Q.i]; if (i === r.ziel) { LV.M.ms = Math.max(0, raumZeit() - Q.t0); sendDa(); klang.gut(); konfetti(x, y); $('#hinz').innerHTML = habHTML(); $('#rahmen').innerHTML = szSVG(r, true); $('#rahmen').classList.add('zeig'); } else { LV.M.f = (LV.M.f || 0) + 1; LV.sperre = Date.now() + 700; daneben(); sendDa(); } }
const qr = tx => { try { const q = qrcode(0, 'M'); q.addData(tx); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg class="qr" viewBox="-3 -3 ${n + 6} ${n + 6}" role="img" aria-label="QR"><rect x="-3" y="-3" width="${n + 6}" height="${n + 6}" fill="#fff"/><path d="${d}" fill="#1d1420"/></svg>`; } catch { return ''; } };
const einladLink = () => location.origin + location.pathname + '#' + LV.code;
const lobbyHTML = () => `<div class="kopf"><h2>${t('raumcode')}</h2><button class="kn klein" data-a="raus">${t('raus')}</button></div><div class="seite"><section class="karte sp mitte"><div class="tafel" style="width:100%" aria-label="${LV.code}">${[...LV.code].map(c => `<b>${c}</b>`).join('')}</div><button class="kn haupt breit" data-a="einladen">${t('senden')}</button><p class="leise">${t('scannen')}</p>${qr(einladLink())}</section><div class="sp" style="gap:16px"><section class="karte sp"><h3>${t('dabei')}</h3><div id="leute" class="leute"></div><div id="startz" class="sp"></div></section><section class="karte sp" id="optz"></section></div></div>`;
function lobbyNeu(Q) {
  const c = binChef(), o = Q.opt, zwei = online(Q).length > 1, w = (n, werte, akt) => `<div class="wahl">${werte.map(([v, x]) => `<button class="kn klein" data-a="lopt" data-n="${n}" data-v="${v}" aria-pressed="${String(akt) === String(v)}">${x}</button>`).join('')}</div>`;
  setze('#leute', reihe2(Q).map(id => { const p = Q.sp[id]; return `<div class="rz ${p.on ? '' : 'weg'}">${av(p.a, o.team ? p.t : 0)}<span class="fuell">${esc(p.n)}${id === MEINE_ID ? ` (${t('du')})` : ''}<small>${id === Q.chef ? t('chef') : ''}</small></span>${id === MEINE_ID && o.team ? `<div class="wahl tw">${[1, 2].map(k => `<button class="kn klein" data-a="meinteam" data-v="${k}" aria-pressed="${p.t === k}">${t('t' + k)}</button>`).join('')}</div>` : ''}</div>`; }).join(''));
  setze('#startz', c ? `<button class="kn haupt" data-a="lstart" ${zwei ? '' : 'disabled'}>${t('startlive')}</button>${zwei ? '' : `<p class="leise">${t('brauchtzwei')}</p>`}` : `<p>${t('wartechef', esc(spName(Q.chef)))}</p>`);
  setze('#optz', c ? `<h3>${t('thema')}</h3>${w('th', ['alle', 'tier', 'essen', 'haus'].map(k => [k, t('t_' + k)]), o.th)}<h3>${t('wie')}</h3>${w('team', [[0, t('einzeln')], [1, t('teams')]], o.team)}<h3>${t('stufe')}</h3>${w('d', [0, 1, 2].map(i => [i, t('s' + i)]), o.d)}<h3>${t('runden')}</h3>${w('N', [5, 8, 12].map(i => [i, i]), o.N)}` : `<p>${t('t_' + o.th)}, ${t('s' + o.d)}, ${o.N} ${t('runden')}, ${t(o.team ? 'teams' : 'einzeln')}</p>`);
}
const chefEnde = Q => binChef() ? `<button class="kn haupt breit" data-a="lstart">${t('nochmal')}</button><button class="kn breit" data-a="llobby">${t('andere')}</button>` : `<p>${t('wartenoch', esc(spName(Q.chef)))}</p>`;
function endeHTML(Q) {
  const l = Object.keys(Q.sp).sort((a, b) => (Q.pkt[b] || 0) - (Q.pkt[a] || 0) || Q.sp[a].o - Q.sp[b].o), po = [l[1], l[0], l[2]], h = [92, 132, 64]; let team = '';
  if (Q.opt.team) { const m = [1, 2].map(k => { const q = l.filter(i => Q.sp[i].t === k); return q.length ? Math.round(q.reduce((s, i) => s + (Q.pkt[i] || 0), 0) / q.length) : 0; }); team = `<h2>${m[0] === m[1] ? t('gleich') : t('teamgew', t(m[0] > m[1] ? 't1' : 't2'))}</h2><p>${t('t1')} Ø ${m[0]}, ${t('t2')} Ø ${m[1]}</p>`; }
  const w = LV.w || []; LV.w = [];
  return `<div class="kopf"><h2>${t('podest')}</h2><button class="kn klein" data-a="raus">${t('raus')}</button></div><div class="seite"><section class="karte sp mitte">${team}<div class="podest">${po.map((id, k) => id ? `<div>${av(Q.sp[id].a, Q.opt.team ? Q.sp[id].t : 0, k === 1 ? 'gross' : '')}<b>${esc(Q.sp[id].n)}</b><i style="height:${h[k]}px">${[2, 1, 3][k]}</i></div>` : '<div></div>').join('')}</div>${rangHTML(l.map(id => ({ ...Q.sp[id], t: Q.opt.team ? Q.sp[id].t : 0, p: Q.pkt[id] || 0 })))}<div id="chefz" class="sp breit">${chefEnde(Q)}</div></section><section class="karte sp"><h3>${t('deinew')}</h3><div class="ueb">${w.map(([s, ok]) => `<div class="${ok ? 'ok' : ''}"><b lang="sq">${esc(s)}</b><small>${esc(sinn(WS[s]))}</small></div>`).join('')}</div></section></div>`;
}
function nixMal(netz) { app.className = ''; app.innerHTML = `<div class="kopf"><h2>${LV.code}</h2></div><section class="karte sp mitte mittig"><h2>${t(netz ? 'leer' : 'keinnetz')}</h2><p>${t(netz ? 'leer2' : 'keinnetz2')}</p><button class="kn haupt breit" data-a="lnoch">${t('nochmals')}</button><button class="kn breit" data-a="geh" data-v="raum">${t('zurueck')}</button></section>`; }
const raumFelder = () => { const n = $('#name'), c = $('#code'); if (n) { ichName = n.value.trim().slice(0, 14); mer('name', ichName); } if (c) einCode = saeubern(c.value); };
Object.assign(S, {
  verbinden: () => `<section class="karte sp mitte mittig voll"><div class="wippe">${av(ichA, 0, 'gross')}</div><h2>${t('verbinde')}</h2></section>`,
  raum: () => `${kopf(t('zusammen'))}<div class="seite"><section class="karte sp"><label class="sp" style="gap:6px"><h3>${t('name')}</h3><input id="name" class="feld" maxlength="14" autocomplete="given-name" value="${esc(ichName)}"></label><p class="fehler" id="f0" role="alert"></p><h3>${t('tier')}</h3><div class="tiere">${AV.map((x, i) => `<button class="tier" data-a="tier" data-v="${i}" aria-pressed="${i === ichA}" aria-label="${esc(wortName(x[0]))}">${bild(...x)}</button>`).join('')}</div></section><div class="sp" style="gap:16px">${LIVE_GEHT ? `<section class="karte sp"><div><h3>${t('neu')}</h3><p class="leise">${t('neu2')}</p></div><button class="kn haupt" data-a="lneu">${t('oeffnen')}</button></section><section class="karte sp"><div><h3>${t('beitreten')}</h3><p class="leise">${t('bei3')}</p></div><input id="code" class="feld code" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC234" aria-label="${t('beitreten')}" value="${esc(einCode)}"><p class="fehler" id="f1" role="alert"></p><button class="kn" data-a="rein">${t('rein')}</button></section>` : `<section class="karte sp"><h3>${t('livehier')}</h3><a href="${LIVE_URL}" style="color:inherit;font-weight:700;overflow-wrap:anywhere">${LIVE_URL}</a></section>`}</div></div>`,
  holen: () => `${kopf(t('holen'))}<div class="seite"><section class="karte sp"><p>${t('holen_ios')}</p><p>${t('holen_and')}</p></section><section class="karte sp mitte"><p>${t('linkweiter')}</p><b style="overflow-wrap:anywhere">${LIVE_URL}</b><button class="kn haupt" data-a="linksenden">${t('linksenden')}</button>${qr(LIVE_URL)}</section></div>`
});
const nameOk = () => { raumFelder(); if (ichName) return true; $('#f0').textContent = t('namefehlt'); $('#name')?.focus(); klang.schlecht(); return false; };
Object.assign(A, {
  tier: v => { raumFelder(); ichA = +v; mer('tier', ichA); const y = scrollY; app.innerHTML = S.raum(); scrollTo(0, y); },
  lneu: () => { if (nameOk()) raumAuf([...crypto.getRandomValues(new Uint32Array(6))].map(x => ABC[x % 30]).join(''), true); },
  rein: () => { if (!nameOk()) return; if (!codeOk(einCode)) { $('#f1').textContent = t('falschcode'); klang.schlecht(); return; } raumAuf(einCode, false); },
  lnoch: () => { const c = LV.code; Netz.zu(); LV = null; raumAuf(c, false); }, raus: () => geh('start'),
  einladen: (v, b) => teilen(t('einlad') + LV.code, einladLink(), b), linksenden: (v, b) => teilen(t('titel'), LIVE_URL, b),
  meinteam: v => { LV.M.tm = +v; sendDa(); if (binChef()) lobbyNeu(LV.S); }, lopt: (v, b) => { const n = b.dataset.n; LV.S.opt[n] = n === 'th' ? v : +v; ruf(); lobbyNeu(LV.S); LV.wv = LV.S.v; }, lstart: () => spielAn(), llobby: () => phase('lobby', { seed: null, fund: {} }),
  holen: () => { if (window.EINBAU) { EINBAU.prompt(); window.EINBAU = null; } else geh('holen'); }
});
window.EINBAU = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.EINBAU = e; });

/* ---------- Start ---------- */
document.documentElement.lang = ['de', 'sq', 'en'][L];
{ const h = saeubern(decodeURIComponent(location.hash.slice(1))), alt = lad('raum', null);
  if (LIVE_GEHT && codeOk(h)) { einCode = h; if (ichName && alt?.code === h && Date.now() - alt.zeit < 7200000) raumAuf(h, false); else { geh('raum'); adresse(h); $(ichName ? '[data-a=rein]' : '#name')?.focus(); } } else geh('start'); }
addEventListener('hashchange', () => { const h = saeubern(location.hash.slice(1)); if (LIVE_GEHT && codeOk(h) && LV?.code !== h) { geh('start'); einCode = h; geh('raum'); } });
if ('serviceWorker' in navigator && location.protocol === 'https:' && LIVE_GEHT) navigator.serviceWorker.register('sw.js').catch(() => {});
