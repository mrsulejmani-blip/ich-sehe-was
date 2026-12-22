
/* ================= Texte ================= */
const TX = {
titel: ['Ich sehe was, was du nicht siehst', 'Unë shoh diçka që ti nuk e sheh', 'I spy with my little eye'],
zusammen: ['Zusammen spielen', 'Luajmë bashkë', 'Play together'], zus2: ['Jeder mit seinem Handy', 'Secili me telefonin e vet', 'Everyone on their own phone'],
eins: ['Ein Handy', 'Një telefon', 'One phone'], allein: ['Allein', 'Vetëm', 'Solo'], album: ['Album', 'Albumi', 'Album'], hilfe: ['So geht’s', 'Si luhet', 'How to play'],
zurueck: ['Zurück', 'Prapa', 'Back'], ton: ['Ton', 'Zëri', 'Sound'], an: ['an', 'po', 'on'], aus: ['aus', 'jo', 'off'],
wer: ['Welches Tier bist du?', 'Cila kafshë je ti?', 'Which animal are you?'], wer2: ['Jeder nimmt ein anderes Tier.', 'Secili merr një kafshë tjetër.', 'Everyone picks a different animal.'],
team: ['Dein Team', 'Ekipi yt', 'Your team'], t0: ['Ohne', 'Pa ekip', 'None'], t1: ['Blau', 'Blu', 'Blue'], t2: ['Rot', 'Kuq', 'Red'],
beitreten: ['Code eingeben', 'Shkruaj kodin', 'Enter a code'], bei2: ['Jemand hat schon einen Raum? Tippe seinen Code ein.', 'Dikush e ka hapur dhomën? Shkruaje kodin e tij.', 'Someone already opened a room? Type their code.'], rein: ['Mitspielen', 'Hyr në lojë', 'Join'],
neu: ['Neuer Raum', 'Dhomë e re', 'New room'], oeffnen: ['Raum öffnen', 'Hap dhomën', 'Open room'],
stufe: ['Wie schwer?', 'Sa e vështirë?', 'How hard?'], s0: ['Leicht', 'Lehtë', 'Easy'], s1: ['Mittel', 'Mesatare', 'Medium'], s2: ['Schwer', 'Vështirë', 'Hard'],
runden: ['Runden', 'Raunde', 'Rounds'], startin: ['Start in', 'Fillon pas', 'Starts in'], min: ['Min.', 'min.', 'min'],
falschcode: ['Diesen Code gibt es nicht. Schau nochmals genau.', 'Ky kod nuk ekziston. Shikoje edhe një herë.', 'That code does not exist. Check it again.'],
raumcode: ['Euer Raum-Code', 'Kodi i dhomës', 'Your room code'], sagcode: ['Alle tippen diesen Code ein. Dann startet das Spiel überall gleichzeitig.', 'Të gjithë e shkruajnë këtë kod. Pastaj loja fillon njëkohësisht te të gjithë.', 'Everyone types this code. The game then starts on every phone at once.'],
kopieren: ['Einladung kopieren', 'Kopjo ftesën', 'Copy invitation'], kopiert: ['Kopiert', 'U kopjua', 'Copied'],
einlad: ['Komm, wir spielen «Ich sehe was»! Öffne das Spiel, tippe auf «Zusammen spielen» und gib den Code ein: ', 'Eja të luajmë «Unë shoh diçka»! Hape lojën, shtyp «Luajmë bashkë» dhe shkruaj kodin: ', 'Let’s play I spy! Open the game, tap “Play together” and enter the code: '],
uhr: ['Zeigen eure Handys nicht dieselbe Zahl? Hier angleichen:', 'Nuk tregojnë telefonat të njëjtin numër? Rregulloje këtu:', 'Phones showing different numbers? Adjust here:'],
los: ['Los geht’s in', 'Fillojmë pas', 'Starting in'], raus: ['Raum verlassen', 'Dil nga dhoma', 'Leave room'],
runde: ['Runde', 'Raundi', 'Round'], finale: ['Finale: doppelte Punkte', 'Finalja: pikë të dyfishta', 'Final round: double points'],
a_farbe: ['Farbe', 'Ngjyra', 'Colour'], a_raetsel: ['Rätsel', 'Gjëegjëza', 'Riddle'], a_lampe: ['Taschenlampe', 'Elektriku i dorës', 'Torch'], a_fehlt: ['Was fehlt?', 'Çka mungon?', 'What is missing?'],
b_farbe: ['Finde den Gegenstand und tippe ihn an.', 'Gjeje sendin dhe preke.', 'Find the thing and tap it.'], b_raetsel: ['Löse das Rätsel und tippe das Richtige an.', 'Zgjidhe gjëegjëzën dhe preke të saktën.', 'Solve the riddle and tap the answer.'], b_lampe: ['Es ist dunkel. Zieh das Licht mit dem Finger, dann tippe.', 'Është errësirë. Lëvize dritën me gisht, pastaj prek.', 'It is dark. Drag the light, then tap.'], b_fehlt: ['Merk dir das Bild. Dann verschwindet etwas.', 'Mbaje mend figurën. Pastaj diçka zhduket.', 'Remember the picture. Then something disappears.'],
satz: ['Ich sehe was, was du nicht siehst, und das ist', 'Unë shoh diçka që ti nuk e sheh, dhe ajo është', 'I spy with my little eye something that is'], satzr: ['Ich sehe was, was du nicht siehst:', 'Unë shoh diçka që ti nuk e sheh:', 'I spy with my little eye:'],
merken: ['Gut merken!', 'Mbaje mend mirë!', 'Remember it all!'], wasfehlt: ['Was ist verschwunden?', 'Çka u zhduk?', 'What disappeared?'],
c_essen: ['Man kann es essen', 'Mund ta hash', 'You can eat it'], c_tier: ['Es ist ein Tier', 'Është një kafshë', 'It is an animal'], c_spiel: ['Man kann damit spielen', 'Mund të luash me të', 'You can play with it'], c_fahr: ['Man kann damit reisen', 'Me të mund të udhëtosh', 'You can travel in it'], c_zieh: ['Man kann es anziehen oder tragen', 'Mund ta veshësh ose ta mbash', 'You can wear it'], c_haus: ['Man braucht es zu Hause', 'Përdoret në shtëpi', 'You use it at home'], c_natur: ['Es kommt aus der Natur', 'Vjen nga natyra', 'It comes from nature'], c_fest: ['Es passt zu einem Fest', 'Shkon me festë', 'It belongs to a party'], c_musik: ['Es macht Musik oder Töne', 'Bën muzikë ose tinguj', 'It makes music or sounds'],
buchst: ['Es beginnt mit', 'Fillon me', 'It begins with'], farbtipp: ['Die Farbe ist', 'Ngjyra është', 'The colour is'],
suchen: ['Tippe im Bild darauf', 'Preke në figurë', 'Tap it in the picture'], falsch: ['Das ist es nicht', 'Nuk është kjo', 'Not that one'], gefunden: ['Gefunden!', 'E gjete!', 'Found it!'], warte: ['Schau zu, ob es die anderen auch schaffen.', 'Shiko a e gjejnë edhe të tjerët.', 'See if the others find it too.'],
eswar: ['Es war', 'Ishte', 'It was'], leider: ['Diesmal nicht gefunden', 'Këtë herë jo', 'Not found this time'], weiter: ['Weiter', 'Vazhdo', 'Next'], serie: ['in Serie', 'radhazi', 'in a row'],
geschafft: ['Geschafft!', 'Përfunduam!', 'Well done!'], deinep: ['Punkte', 'Pikë', 'points'], pcode: ['Dein Punkte-Code', 'Kodi yt i pikëve', 'Your score code'], ptext: ['Lies ihn den anderen vor. Wer alle Codes eintippt, sieht das Podest.', 'Lexoja të tjerëve. Kush i shkruan të gjithë kodet, e sheh podiumin.', 'Read it out. Whoever types in all codes sees the podium.'],
podest: ['Podest', 'Podiumi', 'Podium'], pein: ['Code der anderen', 'Kodi i të tjerëve', 'Someone’s code'], dazu: ['Dazu', 'Shto', 'Add'], pfalsch: ['Der Code passt nicht zu diesem Spiel.', 'Kodi nuk i takon kësaj loje.', 'That code is not from this game.'], pdoppelt: ['Dieses Tier ist schon auf dem Podest. Ich nehme den neuen Code.', 'Kjo kafshë është tashmë në podium. E marr kodin e ri.', 'That animal was already there. Using the new code.'],
naechstes: ['Nächstes Spiel in', 'Loja tjetër pas', 'Next game in'], nochmal: ['Nochmals', 'Edhe një herë', 'Play again'], start: ['Zum Start', 'Te fillimi', 'Home'], rekord: ['Dein Rekord', 'Rekordi yt', 'Your best'], neurek: ['Neuer Rekord!', 'Rekord i ri!', 'New best!'], fuehrt: ['Team %s liegt vorne', 'Ekipi %s prin', 'Team %s is ahead'],
sp: ['Wer spielt mit?', 'Kush luan?', 'Who is playing?'], sp2: ['Tippt alle Tiere an, die mitspielen, mindestens zwei.', 'Prekni kafshët që luajnë, së paku dy.', 'Tap every animal that plays, at least two.'], was: ['Was spielt ihr?', 'Çka luani?', 'What do you play?'],
m_bild: ['Im Bild', 'Në figurë', 'In a picture'], m_zimmer: ['Im echten Zimmer', 'Në dhomën e vërtetë', 'In the real room'], mb: ['Einer sucht im Bild heimlich etwas aus, die anderen finden es.', 'Njëri zgjedh fshehtas diçka në figurë, të tjerët e gjejnë.', 'One secretly picks something, the others find it.'], mz: ['Einer denkt an etwas im Zimmer und wählt die Farbe. Die anderen raten laut.', 'Njëri mendon diçka në dhomë dhe zgjedh ngjyrën. Të tjerët gjejnë me zë.', 'One thinks of something in the room and picks its colour. The others guess aloud.'],
starten: ['Starten', 'Fillo', 'Start'], gib: ['Gib das Handy an', 'Jepja telefonin', 'Pass the phone to'], nurdu: ['Nur du darfst schauen!', 'Vetëm ti mund të shikosh!', 'Only you may look!'], bereit: ['Ich bin es', 'Jam unë', 'That’s me'],
tippgeheim: ['Tippe heimlich etwas an', 'Prek fshehtas diçka', 'Secretly tap something'], nimm: ['Das nehme ich', 'Këtë e marr', 'I pick this'], anders: ['Etwas anderes', 'Diçka tjetër', 'Something else'], handymitte: ['Jetzt Handy in die Mitte legen', 'Tani vëre telefonin në mes', 'Now put the phone in the middle'],
farbe: ['Welche Farbe hat dein Gegenstand?', 'Çfarë ngjyre ka sendi yt?', 'What colour is your thing?'], farbe2: ['Such dir im Zimmer etwas aus, das alle sehen können.', 'Zgjedh diçka në dhomë që e shohin të gjithë.', 'Pick something in the room everyone can see.'],
ratet: ['Alle raten laut', 'Të gjithë gjejnë me zë', 'Everyone guess aloud'], mehrtipp: ['Noch ein Tipp', 'Edhe një ndihmë', 'Another hint'], erraten: ['Erraten!', 'U gjet!', 'Got it!'], niemand: ['Niemand', 'Askush', 'Nobody'], werhat: ['Wer hat es gefunden?', 'Kush e gjeti?', 'Who found it?'], ziel: ['Wer zuerst 10 Punkte hat, gewinnt.', 'Kush i mbërrin i pari 10 pikë, fiton.', 'First to 10 points wins.'], gewinnt: ['gewinnt!', 'fitoi!', 'wins!'],
gesammelt: ['gesammelt', 'të mbledhura', 'collected'], albumtext: ['Jeder Gegenstand, den du findest, klebt hier als Sticker.', 'Çdo send që gjen, ngjitet këtu.', 'Everything you find sticks here.'],
vorlesen: ['Vorlesen', 'Lexo me zë', 'Read aloud'], abbrechen: ['Spiel verlassen?', 'Ta lëmë lojën?', 'Leave the game?'], ja: ['Ja, verlassen', 'Po, dil', 'Yes, leave'], nein: ['Weiterspielen', 'Vazhdo lojën', 'Keep playing']
};
const HILFE = [
['Einer öffnet einen Raum und schickt die Einladung. Die anderen tippen auf den Link oder geben den Code ein. Niemand braucht ein Konto.', 'Im Warteraum seht ihr live, wer dabei ist. Wer den Raum geöffnet hat, startet das Spiel.', 'Mit Foto: Wer dran ist, fotografiert seine Umgebung, tippt heimlich etwas an und schreibt, was es ist. Die anderen tippen im Foto darauf oder schreiben das Wort. Kleine Tippfehler zählen trotzdem.', 'Mit Zeichnungen: Alle suchen gleichzeitig im selben Bild.', 'Der Schnellste bekommt 100 Punkte, der Zweite 75, der Dritte 60, dann 50, 40 und 30. Jeder Fehlversuch kostet 5. Wer das Foto gemacht hat, bekommt 20 Punkte pro Person, die es findet, höchstens 60.', 'Fotos und Namen werden verschlüsselt geschickt und nirgends gespeichert. Der Ort wird aus dem Foto entfernt.'],
['Njëri hap dhomën dhe dërgon ftesën. Të tjerët prekin linkun ose shkruajnë kodin. Askujt nuk i duhet llogari.', 'Në dhomën e pritjes shihni live kush është këtu. Kush e hapi dhomën, e fillon lojën.', 'Me foto: Ai që e ka radhën fotografon rrethinën, prek fshehtas diçka dhe shkruan çka është. Të tjerët e prekin në foto ose e shkruajnë fjalën. Gabimet e vogla nuk prishin punë.', 'Me vizatime: Të gjithë kërkojnë njëkohësisht në të njëjtën figurë.', 'Më i shpejti merr 100 pikë, i dyti 75, i treti 60, pastaj 50, 40 dhe 30. Çdo gabim kushton 5. Kush e bëri foton merr 20 pikë për secilin që e gjen, më së shumti 60.', 'Fotot dhe emrat dërgohen të koduar dhe nuk ruhen askund. Vendi hiqet nga fotoja.'],
['One person opens a room and sends the invitation. The others tap the link or type the code. Nobody needs an account.', 'In the lobby you see live who has joined. Whoever opened the room starts the game.', 'With a photo: the person whose turn it is photographs what is around them, secretly taps something and types what it is. The others tap it in the photo or type the word. Small typos still count.', 'With drawings: everyone searches the same picture at once.', 'The fastest gets 100 points, second 75, third 60, then 50, 40 and 30. Each wrong try costs 5. Whoever took the photo gets 20 points per person who finds it, up to 60.', 'Photos and names are sent encrypted and are not stored anywhere. The location is removed from the photo.']];
const ZTIPPS = [['Ist es gross oder klein?', 'Ist es oben oder unten?', 'Ist es weich oder hart?', 'Braucht es Strom?', 'Wozu braucht man es?', 'Mit welchem Buchstaben beginnt es?'], ['A është e madhe apo e vogël?', 'A është lart apo poshtë?', 'A është e butë apo e fortë?', 'A i duhet rrymë?', 'Për çka përdoret?', 'Me cilën shkronjë fillon?'], ['Is it big or small?', 'Is it high up or low down?', 'Is it soft or hard?', 'Does it need power?', 'What is it for?', 'Which letter does it start with?']];

/* ================= Zustand ================= */
const AV = [['katze','o'],['ente','g'],['frosch','n'],['hase','w'],['eule','u'],['teddy','u'],['fisch','b'],['vogel','r'],['krabbe','r'],['schnecke','l'],['falter','p'],['kaefer','r']];
const lad = (k, v) => { try { const x = localStorage.getItem('isw.' + k); return x == null ? v : JSON.parse(x); } catch { return v; } };
const mer = (k, v) => { try { localStorage.setItem('isw.' + k, JSON.stringify(v)); } catch {} };
let L = lad('sprache', 0), TON = lad('ton', true), LESE = lad('lesen', true), ich = lad('ich', { a: 0, t: 0 }), sticker = lad('sticker', []), versatz = lad('versatz', 0);
const opt = lad('opt', { d: 0, r: 0, m: 1 });
const t = k => TX[k] ? TX[k][L] : k, esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const app = document.getElementById('app'), $ = s => app.querySelector(s);
const jetzt = () => Date.now() + versatz * 500;
const nameArt = id => F[id].n[L], nameKurz = id => L === 0 ? F[id].n[0].replace(/^(der|die|das) /, '') : F[id].n[L];
const tierName = i => nameKurz(AV[i][0]);
const av = (i, team = 0, cls = '') => `<span class="av t${team} ${cls}">${bild(...AV[i])}</span>`;
let schirm = 'start', G = null, R1 = null, uhr = 0;

/* ================= Ton und Stimme ================= */
let ac;
const ton = (f, d = .12, art = 'triangle', w = 0, v = .16) => { if (!TON) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), z = ac.currentTime + w; o.type = art; o.frequency.setValueAtTime(f, z); g.gain.setValueAtTime(v, z); g.gain.exponentialRampToValueAtTime(.001, z + d); o.connect(g).connect(ac.destination); o.start(z); o.stop(z + d + .02); } catch {} };
const klang = { klick: () => ton(520, .06), gut: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, .2, 'triangle', i * .08)), schlecht: () => { ton(190, .16, 'square', 0, .07); ton(140, .2, 'square', .1, .07); }, tick: () => ton(880, .05, 'sine', 0, .1), los: () => ton(1175, .3), tipp: () => { ton(700, .08); ton(930, .12, 'triangle', .08); }, sieg: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => ton(f, .22, 'triangle', i * .13)) };
const sag = s => { if (!LESE) return; try { const y = window.speechSynthesis; if (!y) return; y.cancel(); const lc = ['de', 'sq', 'en'][L], v = y.getVoices().find(v => v.lang.toLowerCase().startsWith(lc)); if (!v && L === 1) return; const u = new SpeechSynthesisUtterance(s); u.lang = ['de-DE', 'sq-AL', 'en-GB'][L]; if (v) u.voice = v; u.rate = .95; y.speak(u); } catch {} };
const ruhe = () => { try { speechSynthesis.cancel(); } catch {} };
const konfetti = (x, y, n = 26) => { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; for (let i = 0; i < n; i++) { const e = document.createElement('i'), w = Math.random() * 6.3, s = 70 + Math.random() * 190; e.className = 'konf'; e.style.cssText = `left:${x}px;top:${y}px;background:${['#ffe04a', '#8fd8ff', '#7fd36b', '#ff93bb', '#ffffff', '#e6392c'][i % 6]};--dx:${Math.cos(w) * s}px;--dy:${Math.sin(w) * s + 130}px;--dr:${Math.random() * 720}deg`; document.body.append(e); setTimeout(() => e.remove(), 1600); } };

/* ================= Raum-Code: Startzeit + Einstellungen in 5 Zeichen ================= */
const ABC = 'ABCDEFGHJKMNPQRSTVWXYZ23456789'; // 30 Zeichen ohne I, L, O, U, 0, 1
const B5 = 24300000, MUL = 7368787, ADD = 1234567, TAG = 5760, SLOT = 15000;
const inv = (a, m) => { let [x, y, u, v] = [BigInt(a), BigInt(m), 1n, 0n]; while (y) { const q = x / y; [x, y] = [y, x - q * y]; [u, v] = [v, u - q * v]; } return Number((u % BigInt(m) + BigInt(m)) % BigInt(m)); };
const MINV = inv(MUL, B5), mulmod = (a, b, m) => Number(BigInt(a) * BigInt(b) % BigInt(m));
const zuCode = (n, l) => { let s = ''; for (let i = 0; i < l; i++) { s = ABC[n % 30] + s; n = Math.floor(n / 30); } return s; };
const vonCode = s => { let n = 0; for (const c of s) { const i = ABC.indexOf(c); if (i < 0) return -1; n = n * 30 + i; } return n; };
const saeubern = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
const pruef = (a, m) => mische('p' + a) % m;
const RUNDEN = [5, 8, 12];
function raumMachen(minuten, d, r) {
  const ep = Math.ceil((jetzt() + minuten * 60000) / SLOT), roh = ((ep % TAG) * 9 + d * 3 + r) * 18 + Math.floor(Math.random() * 18);
  return zuCode((mulmod(roh * 26 + pruef(roh, 26), MUL, B5) + ADD) % B5, 5);
}
function raumLesen(code) {
  if (code.length !== 5) return null; const n = vonCode(code); if (n < 0) return null;
  const v = mulmod((n - ADD + B5) % B5, MINV, B5), roh = Math.floor(v / 26); if (v % 26 !== pruef(roh, 26)) return null;
  const cfg = Math.floor(roh / 18), slot = Math.floor(cfg / 9), e = cfg % 9; if (slot >= TAG) return null;
  const ns = Math.floor(jetzt() / SLOT) + 40; let ep = ns - ((ns - slot) % TAG + TAG) % TAG;
  return { code, T0: ep * SLOT, d: Math.floor(e / 3), r: e % 3 };
}
const punkteCode = (code, cy, sum, a, tm) => { const roh = Math.min(1699, Math.round(sum / 10)) * 36 + a * 3 + tm; return zuCode((roh * 13 + pruef(code + cy + '|' + roh, 13) + mische(code + cy) % 700000) % 810000, 4); };
const punkteLesen = (code, cy, s) => { if (s.length !== 4) return null; const n = vonCode(s); if (n < 0) return null; const v = (n - mische(code + cy) % 700000 + 810000) % 810000, roh = Math.floor(v / 13); if (roh >= 61200 || v % 13 !== pruef(code + cy + '|' + roh, 13)) return null; return { p: Math.floor(roh / 36) * 10, a: Math.floor(roh % 36 / 3), t: roh % 3 }; };

/* ================= Spieluhr: alles folgt aus Startzeit und jetziger Zeit ================= */
const IN = 4, AUF = 7, MERK = 7, POD = 150;
function spielStart(o) {
  G = { ...o, N: RUNDEN[o.r], P: STUFEN[o.d].P, cy: -1, plan: null, res: {}, falsch: 0, key: '' };
  G.D = IN + G.P + AUF; G.C = G.solo ? Infinity : G.N * G.D + POD;
}
function lage() {
  const s = (jetzt() - G.T0) / 1000; if (s < 0) return { ph: 'warten', cy: 0, rest: -s };
  const cy = G.solo ? 0 : Math.floor(s / G.C), u = G.solo ? s : s - cy * G.C;
  if (u >= G.N * G.D) return { ph: 'ende', cy, rest: G.solo ? 0 : G.C - u };
  const i = Math.floor(u / G.D), v = u - i * G.D;
  if (v < IN) return { ph: 'vor', cy, i, rest: IN - v };
  if (v < IN + G.P) return { ph: 'los', cy, i, z: v - IN, rest: IN + G.P - v };
  return { ph: 'auf', cy, i, rest: G.D - v };
}
const planen = cy => { if (G.cy === cy) return; G.cy = cy; G.plan = baueSpiel((G.solo ? G.seed : G.code) + '/' + cy, G.d, G.N); G.res = {}; G.codes = null; if (!G.solo) { const m = lad('lauf', null); if (m && m.code === G.code && m.T0 === G.T0 && m.cy === cy) { G.res = m.res; G.codes = m.codes; } } };
const sichern = () => { if (!G.solo) mer('lauf', { code: G.code, T0: G.T0, cy: G.cy, res: G.res, codes: G.codes }); };
const summe = () => Object.values(G.res).reduce((a, b) => a + b, 0);

/* ================= Hinweise ================= */
const geheim = r => r.dinge[r.geheim];
function hinweise(r, d) { // [Sekunde, Art]
  if (r.art === 'raetsel') return [[0, 'r'], [d ? 12 : 9, 'f'], [d === 2 ? 18 : 16, 'b']];
  if (r.art === 'fehlt') return [[MERK + 7, 'f'], [MERK + 12, 'b']];
  return [[0, 'f'], [[7, 9, 11][d], 'c'], [[14, 16, 17][d], 'r'], ...(d < 2 ? [[21, 'b']] : [])];
}
const farbName = k => FARBEN[k][2 + L];
const hinText = (a, g) => a === 'f' ? `${t('farbtipp')} ${farbName(g.k)}` : a === 'c' ? t('c_' + F[g.id].cat) : a === 'r' ? F[g.id].r[L] : `${t('buchst')} ${nameKurz(g.id)[0].toUpperCase()}`;
function hinHTML(r, z, d) {
  const g = geheim(r), h = hinweise(r, d).filter(x => z >= x[0]);
  if (r.art === 'fehlt') return `<div class="gr">${z < MERK ? t('merken') : t('wasfehlt')}</div>` + h.map(x => `<div class="tipp">${esc(hinText(x[1], g))}</div>`).join('');
  const erst = r.art === 'raetsel' ? `<div class="satz">${t('satzr')}</div><div class="gr" style="font-size:23px">${esc(F[g.id].r[L])}</div>` : farbeHTML(g.k);
  return erst + h.slice(1).slice(-2).map(x => `<div class="tipp">${esc(hinText(x[1], g))}</div>`).join('');
}
const farbeHTML = k => `<div class="satz">${t('satz')}</div><div class="gr"><i class="klecks" style="background:${FARBEN[k][0]}"></i>${farbName(k)}</div>`;

/* ================= Bild ================= */
const szSVG = (r, o = {}) => `<svg viewBox="0 0 400 520" role="img" aria-label="${r.szene.n[L]}">${r.szene.bg}${r.dinge.map((d, i) => o.ohne === i ? '' : `<g class="ding ${o.zeig === i ? 'da' : ''}" data-i="${i}" transform="translate(${d.x} ${d.y})">${o.zeig === i ? `<circle class="ring" cx="0" cy="${-46 * d.s}" r="${62 * d.s}"/>` : ''}<g class="huepf"><g transform="scale(${d.s}) rotate(${d.w} 0 -46) translate(-50 -96)"><rect x="-6" y="-4" width="112" height="106" fill="transparent"/>${malen(d.id, d.k)}</g></g></g>`).join('')}</svg>`;
const SYM = {
  farbe: `<svg class="sym" viewBox="0 0 100 100"><g stroke="#2a1420" stroke-width="4"><circle cx="36" cy="38" r="26" fill="#e6392c"/><circle cx="66" cy="42" r="24" fill="#ffd23a"/><circle cx="50" cy="68" r="25" fill="#2f86ea"/></g></svg>`,
  raetsel: `<svg class="sym" viewBox="0 0 100 100"><path d="M8 12h84v58H54L34 92V70H8z" fill="#8fd8ff" stroke="#2a1420" stroke-width="4" stroke-linejoin="round"/><path d="M38 34q0-12 12-12t12 11q0 7-12 13v5" fill="none" stroke="#2a1420" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="61" r="4.5" fill="#2a1420"/></svg>`,
  lampe: `<svg class="sym" viewBox="0 0 100 100"><path d="M52 46L98 4v80z" fill="#ffe04a"/><g transform="rotate(-8 40 52)" stroke="#2a1420" stroke-width="4" stroke-linejoin="round"><path d="M4 44h34l16-12v44L38 64H4z" fill="#e6392c"/><path d="M54 30h8v48h-8z" fill="#fff"/><path d="M16 50h12v8H16z" fill="#fff"/></g></svg>`,
  fehlt: `<svg class="sym" viewBox="0 0 100 100"><g stroke="#2a1420" stroke-width="4"><rect x="8" y="8" width="38" height="38" rx="8" fill="#7fd36b"/><rect x="54" y="8" width="38" height="38" rx="8" fill="#ff93bb"/><rect x="8" y="54" width="38" height="38" rx="8" fill="#ffd23a"/><rect x="54" y="54" width="38" height="38" rx="8" fill="none" stroke="#fff" stroke-dasharray="7 7"/></g></svg>`
};
const X = `<svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`;
const kopf = (ti, zu = 'start') => `<div class="kopf"><h2>${ti}</h2><button class="kn klein" data-a="geh" data-v="${zu}">${t('zurueck')}</button></div>`;
const wahl = (name, werte, akt) => `<div class="wahl">${werte.map((w, i) => `<button class="kn klein" data-a="opt" data-n="${name}" data-v="${i}" aria-pressed="${akt === i}">${w}</button>`).join('')}</div>`;

/* ================= Schirme ================= */
const S = {
start: () => `<div class="start"><div class="oben"><div class="zeile">${['Deutsch', 'Shqip', 'English'].map((n, i) => `<button class="kn klein" style="${i === L ? 'background:var(--himmel)' : ''}" data-a="sprache" data-v="${i}" aria-pressed="${i === L}">${n}</button>`).join('')}</div><claude-share></claude-share></div>
${lupe()}
<h1>${t('titel')}</h1>
<div class="knoepfe"><button class="kn haupt" data-a="geh" data-v="raum">${t('zusammen')}<br><small style="font-size:15px;font-weight:700">${t('zus2')}</small></button><button class="kn blau" data-a="geh" data-v="eins">${t('eins')}</button><button class="kn blau" data-a="geh" data-v="solo">${t('allein')}</button><button class="kn" data-a="geh" data-v="album">${t('album')} ${sticker.length}/${FIG.length}</button><button class="kn" data-a="geh" data-v="hilfe">${t('hilfe')}</button>${LIVE_GEHT && !matchMedia('(display-mode:standalone)').matches && !navigator.standalone ? `<button class="kn klein" style="grid-column:1/-1" data-a="holen">${t('holen')}</button>` : ''}</div></div>`,

solo: () => `${kopf(t('allein'))}<section class="karte sp"><h3>${t('stufe')}</h3>${wahl('d', [t('s0'), t('s1'), t('s2')], opt.d)}<h3>${t('runden')}</h3>${wahl('r', RUNDEN, opt.r)}<p class="leise">${t('rekord')}: <b>${lad('rek' + opt.d + opt.r, 0)}</b></p><button class="kn haupt" data-a="solo">${t('starten')}</button></section>`,

album: () => `${kopf(t('album'))}<section class="karte sp"><p>${t('albumtext')}</p><div class="balken"><i style="width:${sticker.length / FIG.length * 100}%"></i></div><p><b>${sticker.length} / ${FIG.length}</b> ${t('gesammelt')}</p><div class="album">${FIG.map(f => { const da = sticker.includes(f[0]); return `<div class="${da ? '' : 'zu2'}">${bild(f[0], f[5][0])}${da ? esc(nameKurz(f[0])) : '?'}</div>`; }).join('')}</div></section>`,

hilfe: () => `${kopf(t('hilfe'))}<section class="karte sp"><ol class="schritte">${HILFE[L].map(x => `<li>${x}</li>`).join('')}</ol><div class="zeile"><button class="kn klein" data-a="ton">${t('ton')}: ${t(TON ? 'an' : 'aus')}</button><button class="kn klein" data-a="lesen">${t('vorlesen')}: ${t(LESE ? 'an' : 'aus')}</button></div></section>
<div class="seite" style="margin-top:16px">${['farbe', 'raetsel', 'lampe', 'fehlt'].map(a => `<section class="karte zeile" style="flex-wrap:nowrap"><div style="width:72px;flex:none;background:#6a4558;border-radius:16px;padding:8px">${SYM[a].replace('class="sym"', 'style="width:100%;display:block"')}</div><div><h3>${t('a_' + a)}</h3><p>${t('b_' + a)}</p></div></section>`).join('')}</div>`,

eins: () => { const E1 = R1 || (R1 = { ph: 'wahl', sp: lad('spieler', [0, 1]), modus: 0 }); return `${kopf(t('eins'))}<div class="seite"><section class="karte sp"><div><h3>${t('sp')}</h3><p class="leise">${t('sp2')}</p></div>${tiere(i => E1.sp.includes(i), 'spieler')}</section><section class="karte sp"><h3>${t('was')}</h3>${wahl('modus', [t('m_bild'), t('m_zimmer')], E1.modus)}<p>${t(E1.modus ? 'mz' : 'mb')}</p>${E1.modus ? '' : `<span class="leise">${t('stufe')}</span>${wahl('d', [t('s0'), t('s1'), t('s2')], opt.d)}`}<p class="leise">${t('ziel')}</p><button class="kn haupt" data-a="einsstart" ${E1.sp.length < 2 ? 'disabled' : ''}>${t('starten')}</button></section></div>`; }
};
const tiere = (an, a) => `<div class="tiere">${AV.map((x, i) => `<button class="tier" data-a="${a}" data-v="${i}" aria-pressed="${an(i)}" aria-label="${esc(tierName(i))}">${bild(...x)}</button>`).join('')}</div>`;
const lupe = () => { const q = (id, k, x, y, s, v = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="ding" style="animation-delay:-${v}s">${malen(id, k)}</g></g>`;
  return `<svg class="lupe" viewBox="0 0 420 330" aria-hidden="true">${q('ballon', 'g', 8, 6, .8, 1)}${q('rakete', 'w', 330, 0, .8, 2)}${q('hase', 'w', 0, 116, .86, 3)}${q('auto', 'b', 4, 232, .9, 0)}${q('eule', 'l', 334, 100, .8, 2.5)}${q('krone', 'g', 118, 256, .66, 1.5)}
<g stroke="#2a1420" stroke-width="7" stroke-linejoin="round"><path d="M296 214l24-20 80 86q10 16-4 28t-28 2z" fill="#ffe04a"/><path d="M302 238l22-20" fill="none"/><circle cx="210" cy="134" r="122" fill="#fff"/><circle cx="210" cy="134" r="102" fill="#8fd8ff"/></g>
<clipPath id="au"><path d="M118 138q92-104 184 0-92 92-184 0z"/></clipPath><path d="M118 138q92-104 184 0-92 92-184 0z" fill="#fff"/><g clip-path="url(#au)"><g id="iris"><circle cx="210" cy="134" r="43" fill="#2f9e6e" stroke="#2a1420" stroke-width="6"/><circle cx="210" cy="134" r="21" fill="#2a1420"/><circle cx="225" cy="117" r="10" fill="#fff"/></g><rect class="lid" x="110" y="76" width="200" height="120" fill="#ffb59f"/></g><path d="M118 138q92-104 184 0-92 92-184 0z" fill="none" stroke="#2a1420" stroke-width="7" stroke-linejoin="round"/><path d="M146 96l-14-18M180 76l-8-20M240 76l8-20M274 96l14-18" stroke="#2a1420" stroke-width="7" stroke-linecap="round"/><path d="M128 92q14-32 44-46" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/></svg>`; };
addEventListener('pointermove', e => { const i = document.getElementById('iris'); if (!i) return; const b = i.closest('svg').getBoundingClientRect(), dx = e.clientX - b.left - b.width / 2, dy = e.clientY - b.top - b.height * .4, l = Math.hypot(dx, dy) || 1, m = Math.min(1, l / 180); i.setAttribute('transform', `translate(${dx / l * 32 * m} ${dy / l * 15 * m})`); });

function geh(s) { ruhe(); clearInterval(uhr); G = null; raumZu(); if (s !== 'eins') R1 = null; schirm = s; app.innerHTML = S[s](); scrollTo(0, 0); }
const neu = () => { const c = document.getElementById('code')?.value, nm = document.getElementById('name')?.value; if (nm != null) { ichName = nm; mer('name', nm.trim().slice(0, 14)); } app.innerHTML = S[schirm](); if (c) document.getElementById('code').value = c; };

/* ================= Gemeinsames Spiel und Allein ================= */
function laufen(o) { ruhe(); spielStart(o); schirm = 'spiel'; if (!G.solo) { mer('raum', G.code); try { history.replaceState(null, '', '#raum-' + G.code); } catch {} } clearInterval(uhr); uhr = setInterval(takt, 100); takt(); try { navigator.wakeLock?.request('screen').then(w => G ? G.wach = w : w.release()).catch(() => {}); } catch {} }
const hinaus = () => { try { G?.wach?.release(); } catch {} mer('raum', null); try { history.replaceState(null, '', '#'); } catch {} geh('start'); };
function takt() {
  if (!G) return; const p = lage(); if (p.ph !== 'warten') planen(p.cy); const r = p.i != null ? G.plan[p.i] : null;
  const teil = r && r.art === 'fehlt' && p.ph === 'los' ? (p.z < MERK ? 'm' : 'w') : '', key = [p.ph, p.cy, p.i, teil].join();
  if (key !== G.key) { const vorher = G.key; G.key = key; malSpiel(p, r, teil, vorher); }
  const z = $('#zahl'); if (z) { const s = p.ph === 'ende' ? mmss(p.rest) : p.ph === 'warten' ? (p.rest > 90 ? mmss(p.rest) : Math.ceil(p.rest)) : Math.ceil(p.rest); if (z.textContent !== String(s)) { z.textContent = s; if ((p.ph === 'warten' && p.rest < 5) || (p.ph === 'vor' && p.rest < 3)) klang.tick(); } }
  if (p.ph === 'los') {
    const b = $('.zeit'); if (b) b.style.transform = `scaleX(${p.rest / G.P})`;
    const n = hinweise(r, G.d).filter(x => p.z >= x[0]).length;
    if (n !== G.hin && G.res[p.i] == null) { const war = G.hin; G.hin = n; $('#hin').innerHTML = hinHTML(r, p.z, G.d); const a = hinweise(r, G.d)[n - 1]; if (a) { if (war) klang.tipp(); const g = geheim(r); sag(war || r.art === 'fehlt' ? hinText(a[1], g) : r.art === 'raetsel' ? `${t('satzr')} ${F[g.id].r[L]}` : `${t('satz')} ${farbName(g.k)}`); } }
  }
}
const mmss = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const leiste = p => `<div class="leiste"><button class="zu" data-a="frag" aria-label="${t('raus')}">${X}</button><div class="pfad" aria-label="${t('runde')} ${p.i + 1}/${G.N}">${G.plan.map((_, i) => `<i class="${i === p.i ? 'jetzt' : i < p.i ? (G.res[i] > 0 ? 'ok' : 'nix') : ''}"></i>`).join('')}</div><span class="punkte" id="pkt">${summe()}</span></div>`;
function malSpiel(p, r, teil, vorher) {
  scrollTo(0, 0);
  if (p.ph === 'warten') { app.innerHTML = warteHTML(); return; }
  if (p.ph === 'ende') { ende(p); return; }
  if (p.ph === 'vor') {
    G.hin = 0; G.falsch = 0; ruhe();
    app.innerHTML = `<div class="spiel">${leiste(p)}<div class="hinweis"><div class="gr">${t('runde')} ${p.i + 1} / ${G.N}</div><div class="satz">${r.szene.n[L]}</div></div><div class="buehne"><div class="rahmen"><svg viewBox="0 0 400 520">${r.szene.bg}</svg><div class="deck">${SYM[r.art]}<h2>${t('a_' + r.art)}</h2><p>${t('b_' + r.art)}</p>${r.finale ? `<h3 style="color:#ffe04a">${t('finale')}</h3>` : ''}<div class="zaehler" id="zahl" style="font-size:84px">${Math.ceil(p.rest)}</div></div></div></div><div class="fuss"></div></div>`;
    return;
  }
  const g = geheim(r), hab = G.res[p.i];
  if (p.ph === 'los') {
    if (!teil || teil === 'm') { G.hin = 0; klang.los(); } if (teil === 'w') { G.hin = 0; klang.tipp(); if (hab == null) sag(t('wasfehlt')); }
    if (G.falschR !== p.i + '/' + p.cy) { G.falsch = 0; G.falschR = p.i + '/' + p.cy; }
    app.innerHTML = `<div class="spiel">${leiste(p)}<div class="hinweis"><div id="hin">${hinHTML(r, p.z, G.d)}</div><i class="zeit"></i></div><div class="buehne"><div class="rahmen ${r.art === 'lampe' && hab == null ? 'licht' : ''}" id="rahmen">${szSVG(r, { ohne: teil === 'w' ? r.geheim : -1 })}${r.art === 'lampe' && hab == null ? '<div class="nacht"></div>' : ''}</div></div><div class="fuss" id="fuss">${teil === 'w' && hab == null ? kartenHTML(r) : hab != null ? t('warte') : teil === 'm' ? '' : t('suchen')}</div></div>`;
    return;
  }
  // Auflösung
  if (hab == null) { G.res[p.i] = 0; sichern(); }
  ruhe(); const ok = G.res[p.i] > 0; sag(`${t('eswar')} ${nameArt(g.id)}`);
  app.innerHTML = `<div class="spiel">${leiste(p)}<div class="hinweis"><div class="satz">${ok ? t('gefunden') + ' +' + G.res[p.i] : t('leider')}</div><div class="gr">${t('eswar')} ${esc(nameArt(g.id))}</div><div class="tipp">${esc(F[g.id].r[L])}</div></div><div class="buehne"><div class="rahmen zeig">${szSVG(r, { zeig: r.geheim })}</div></div><div class="fuss">${G.solo ? `<button class="kn haupt" data-a="weiter">${t('weiter')}</button>` : `<span>${t('weiter')}: <span id="zahl">${Math.ceil(p.rest)}</span></span>`}</div></div>`;
}
const kartenHTML = r => `<div class="karten">${r.karten.map((k, i) => `<button data-a="karte" data-v="${i}" aria-label="${esc(nameKurz(k.id))}">${bild(k.id, k.k)}</button>`).join('')}</div>`;
const warteHTML = () => `${kopf(t('raumcode'), 'raus')}<div class="seite"><section class="karte sp mitte"><div class="tafel" style="width:100%" aria-label="${G.code}">${[...G.code].map(c => `<b>${c}</b>`).join('')}</div><p>${t('sagcode')}</p><button class="kn blau" data-a="kopieren">${t('kopieren')}</button><p class="leise">${t('s' + G.d)}, ${G.N} ${t('runden')}</p></section><section class="karte sp mitte">${av(ich.a, ich.t, 'gross')}<h3>${t('los')}</h3><div class="zaehler" id="zahl"></div><p class="leise">${t('uhr')}</p><div class="zeile"><button class="kn klein" data-a="uhr" data-v="-1" aria-label="−">−</button><button class="kn klein" data-a="uhr" data-v="1" aria-label="+">+</button></div></section></div>`;

function treffer(p, x, y) {
  const r = G.plan[p.i], g = geheim(r), ab = r.art === 'fehlt' ? MERK : 0, ant = 1 - (p.z - ab) / (G.P - ab);
  let s = 0; for (let i = p.i - 1; i >= 0 && G.res[i] > 0; i--) s++;
  let pk = Math.max(100, 300 + Math.round(70 * ant) * 10 - G.falsch * 100) + Math.min(3, s) * 100; if (r.finale) pk *= 2;
  G.res[p.i] = pk; sichern(); klang.gut(); ruhe(); konfetti(x, y); if (!sticker.includes(g.id)) { sticker.push(g.id); mer('sticker', sticker); }
  $('#pkt').textContent = summe(); const ra = $('#rahmen'), b = ra.getBoundingClientRect(); ra.classList.remove('licht'); $('.nacht')?.remove();
  if (r.art === 'fehlt') ra.innerHTML = szSVG(r, { zeig: r.geheim });
  const e = document.createElement('div'); e.className = 'plus'; e.textContent = '+' + pk; e.style.left = Math.min(b.width - 60, Math.max(60, x - b.left)) + 'px'; e.style.top = Math.min(b.height - 20, Math.max(80, y - b.top)) + 'px'; ra.append(e);
  $('#hin').innerHTML = `<div class="gr">${t('gefunden')}</div><div class="tipp">${esc(nameArt(g.id))}${s ? `, ${s + 1} ${t('serie')}` : ''}</div>`;
  $('#fuss').textContent = G.solo ? '' : t('warte');
  if (G.solo) { const spiel = G; setTimeout(() => { if (G === spiel) { const q = lage(); if (q.ph === 'los' && q.i === p.i) G.T0 -= (q.rest + .01) * 1000; } }, 900); }
}
function daneben(x) { G.falsch++; klang.schlecht(); const ra = $('#rahmen'); ra.classList.remove('nass'); void ra.offsetWidth; ra.classList.add('nass'); const f = $('#fuss'); if (f && !f.querySelector('.karten')) f.textContent = `${t('falsch')}: ${x}`; }

/* Tippen im Bild, mit Taschenlampe */
let lichtVor = null;
const licht = (e, ra) => { const b = ra.getBoundingClientRect(), n = ra.querySelector('.nacht'); if (!n) return; const x = e.clientX - b.left, y = e.clientY - b.top; ra.lx = x; ra.ly = y; n.style.setProperty('--x', x + 'px'); n.style.setProperty('--y', y + 'px'); };
app.addEventListener('pointerdown', e => { const ra = e.target.closest('.licht'); if (!ra) return; const b = ra.getBoundingClientRect(), lx = ra.lx ?? b.width / 2, ly = ra.ly ?? b.height / 2; lichtVor = { nah: Math.hypot(e.clientX - b.left - lx, e.clientY - b.top - ly) < 72, x: e.clientX, y: e.clientY }; if (!lichtVor.nah) licht(e, ra); try { ra.setPointerCapture?.(e.pointerId); } catch {} });
app.addEventListener('pointermove', e => { const ra = e.target.closest('.licht'); if (ra && (e.pointerType === 'mouse' || e.buttons)) { licht(e, ra); } });
app.addEventListener('pointerup', e => { const ra = e.target.closest('.licht'); if (!ra || !lichtVor) return; const v = lichtVor; lichtVor = null; if (v.nah && Math.hypot(e.clientX - v.x, e.clientY - v.y) < 12) { const d = document.elementsFromPoint(e.clientX, e.clientY).map(x => x.closest?.('.ding')).find(Boolean); if (d) tippe(+d.dataset.i, e.clientX, e.clientY); } });
function tippe(i, x, y) {
  if (R1) return einsTipp(i, x, y); if (LV) return liveTipp(i, x, y); if (!G) return; const p = lage(); if (p.ph !== 'los' || G.res[p.i] != null) return; const r = G.plan[p.i]; if (r.art === 'fehlt') return;
  if (i === r.geheim) treffer(p, x, y); else daneben(nameKurz(r.dinge[i].id));
}

/* ================= Podest ================= */
function ende(p) {
  ruhe(); for (let i = 0; i < G.N; i++) G.res[i] ??= 0; const s = summe();
  if (G.solo) { const k = 'rek' + G.d + G.r, alt = lad(k, 0), neuR = s > alt; if (neuR) mer(k, s); clearInterval(uhr); app.innerHTML = `<section class="karte sp mitte" style="margin:auto;width:min(100%,460px)">${av(ich.a, 0, 'gross')}<h2>${neuR && alt ? t('neurek') : t('geschafft')}</h2><div class="zaehler" style="font-size:72px">${s}</div><p>${t('deinep')}</p>${stufenHTML()}<p class="leise">${t('rekord')}: ${Math.max(s, alt)}</p><button class="kn haupt" data-a="solo" style="width:100%">${t('nochmal')}</button><button class="kn" data-a="geh" data-v="start" style="width:100%">${t('start')}</button></section>`; klang.sieg(); konfetti(innerWidth / 2, innerHeight / 3, 50); return; }
  G.codes = G.codes || {}; G.codes[ich.a] = { p: s, t: ich.t }; sichern();
  app.innerHTML = `<div class="kopf"><h2>${t('geschafft')}</h2><button class="kn klein" data-a="raus">${t('raus')}</button></div><div class="seite"><section class="karte sp mitte"><div class="zeile">${av(ich.a, ich.t, 'gross')}<div style="text-align:left"><div class="zaehler" style="font-size:56px">${s}</div>${t('deinep')}</div></div>${stufenHTML()}<h3>${t('pcode')}</h3><div class="tafel" style="width:min(100%,300px)">${[...punkteCode(G.code, G.cy, s, ich.a, ich.t)].map(c => `<b>${c}</b>`).join('')}</div><p class="leise">${t('ptext')}</p></section><section class="karte sp"><h3>${t('podest')}</h3><div id="podest"></div><form class="zeile" data-f="punkte" style="flex-wrap:nowrap"><input id="pc" class="feld code" style="font-size:24px" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD" aria-label="${t('pein')}"><button class="kn blau">${t('dazu')}</button></form><p class="fehler" id="f2" role="alert"></p><p class="mitte"><b>${t('naechstes')} <span id="zahl">${mmss(p.rest)}</span></b></p></section></div>`;
  podest(); if (p.rest > POD - 3) { klang.sieg(); konfetti(innerWidth / 2, innerHeight / 3, 50); }
}
const stufenHTML = () => `<div class="pfad" style="width:100%;justify-content:center">${G.plan.map((_, i) => `<i class="${G.res[i] > 0 ? 'ok' : 'nix'}" style="height:18px"></i>`).join('')}</div>`;
function podest() {
  const l = Object.entries(G.codes).map(([a, x]) => ({ a: +a, ...x })).sort((x, y) => y.p - x.p), m = Math.max(1, l[0].p), tm = [1, 2].map(k => { const q = l.filter(x => x.t === k); return q.length ? Math.round(q.reduce((s, x) => s + x.p, 0) / q.length) : null; });
  $('#podest').innerHTML = `<div class="rang">${l.map(x => `<div>${av(x.a, x.t)}<div class="bal"><i style="width:${Math.max(4, x.p / m * 100)}%"></i><span>${esc(tierName(x.a))}</span></div><b>${x.p}</b></div>`).join('')}</div>${tm[0] != null && tm[1] != null && tm[0] !== tm[1] ? `<h3 style="margin-top:12px">${t('fuehrt').replace('%s', t(tm[0] > tm[1] ? 't1' : 't2'))} (Ø ${Math.max(...tm)} : ${Math.min(...tm)})</h3>` : ''}`;
}

/* ================= Ein Handy ================= */
const pkt = i => R1.pt[i] || 0;
const stand = () => `<div class="zeile" style="justify-content:center">${R1.sp.map(i => `<span class="zeile" style="gap:5px">${av(i)}<b style="font-size:21px">${pkt(i)}</b></span>`).join('')}</div>`;
function einsMal() {
  const e = R1, k = (in_, x = '') => `<div class="kopf"><button class="zu" data-a="frag" aria-label="${t('raus')}">${X}</button><span class="fuell"></span></div><section class="karte sp mitte" style="margin:auto;width:min(100%,520px)">${in_}</section>${x}`;
  schirm = 'einsspiel'; clearInterval(uhr); ruhe(); scrollTo(0, 0);
  if (e.ph === 'hand') app.innerHTML = k(`<h3>${t('gib')}</h3>${av(e.dran, 0, 'gross')}<h2>${esc(tierName(e.dran))}</h2><p>${t('nurdu')}</p><button class="kn haupt" data-a="einsda" style="width:100%">${t('bereit')}</button>${stand()}`);
  if (e.ph === 'farbe') app.innerHTML = k(`<h2>${t('farbe')}</h2><p>${t('farbe2')}</p><div class="farben" style="width:100%">${Object.keys(FARBEN).map(f => `<button class="${'rnblusa'.includes(f) && f !== 'a' ? 'hell' : ''}" style="background:${FARBEN[f][0]}" data-a="einsfarbe" data-v="${f}">${farbName(f)}</button>`).join('')}</div>`);
  if (e.ph === 'pick') app.innerHTML = `<div class="spiel"><div class="leiste"><button class="zu" data-a="frag" aria-label="${t('raus')}">${X}</button><b class="fuell">${esc(tierName(e.dran))}</b></div><div class="hinweis"><div class="gr">${e.g == null ? t('tippgeheim') : esc(nameArt(e.r.dinge[e.g].id))}</div><div class="satz">${t('nurdu')}</div></div><div class="buehne"><div class="rahmen ${e.g == null ? '' : 'zeig'}">${szSVG(e.r, { zeig: e.g ?? -1 })}</div></div><div class="fuss">${e.g == null ? '' : `<div class="zeile" style="flex-wrap:nowrap"><button class="kn haupt fuell" style="font-size:19px" data-a="einsok">${t('nimm')}</button><button class="kn" data-a="einsanders">${t('anders')}</button></div>`}</div></div>`;
  if (e.ph === 'mitte') app.innerHTML = k(`<h2>${t('handymitte')}</h2><p>${t('ratet')}</p><button class="kn haupt" data-a="einslos" style="width:100%">${t('starten')}</button>`);
  if (e.ph === 'rate') {
    const f = e.modus ? e.f : e.r.dinge[e.g].k, h = e.modus ? ZTIPPS[L].slice(0, e.h) : ['c', 'r', 'b'].slice(0, e.h).map(a => hinText(a, e.r.dinge[e.g])), voll = e.h >= (e.modus ? 6 : 3);
    const hin = farbeHTML(f) + h.slice(-2).map(x => `<div class="tipp">${esc(x)}</div>`).join(''), kn = `<div class="zeile" style="flex-wrap:nowrap"><button class="kn fuell" data-a="einstipp" ${voll ? 'disabled' : ''}>${t('mehrtipp')}</button>${e.modus ? `<button class="kn haupt fuell" data-a="einsgef">${t('erraten')}</button>` : `<button class="kn" data-a="einsnie">${t('niemand')}</button>`}</div>`;
    app.innerHTML = e.modus ? k(`${av(e.dran)}<div class="hinweis" style="width:100%;min-height:150px;text-align:left">${hin}</div><p>${t('ratet')}</p><div style="width:100%">${kn}</div><button class="kn klein" data-a="einsnie">${t('niemand')}</button>`) : `<div class="spiel"><div class="leiste"><button class="zu" data-a="frag" aria-label="${t('raus')}">${X}</button><b class="fuell">${t('ratet')}</b>${av(e.dran)}</div><div class="hinweis">${hin}</div><div class="buehne"><div class="rahmen" id="rahmen">${szSVG(e.r)}</div></div><div class="fuss" id="fuss">${kn}</div></div>`;
    sag(h.length ? h[h.length - 1] : `${t('satz')} ${farbName(f)}`);
  }
  if (e.ph === 'wer') app.innerHTML = k(`${e.modus ? '' : `<div style="width:120px">${bild(e.r.dinge[e.g].id, e.r.dinge[e.g].k)}</div><h3>${t('eswar')} ${esc(nameArt(e.r.dinge[e.g].id))}</h3>`}<h2>${t('werhat')}</h2><div class="tiere" style="width:100%;grid-template-columns:repeat(${Math.min(4, Math.max(2, e.sp.length - 1))},minmax(0,1fr))">${e.sp.filter(i => i !== e.dran).map(i => `<button class="tier" data-a="einswer" data-v="${i}" aria-label="${esc(tierName(i))}">${bild(...AV[i])}</button>`).join('')}</div><p class="leise">+${Math.max(1, 3 - e.h)} ${t('deinep')}</p>`);
  if (e.ph === 'keiner') { const g = e.r && e.r.dinge[e.g]; app.innerHTML = k(`${g ? `<div style="width:130px">${bild(g.id, g.k)}</div><h2>${t('eswar')} ${esc(nameArt(g.id))}</h2>` : `<h2>${t('niemand')}</h2>`}<div class="zeile">${av(e.dran)}<b>+2 ${t('deinep')}</b></div><button class="kn haupt" data-a="einsnext" style="width:100%">${t('weiter')}</button>`); }
  if (e.ph === 'sieg') { const l = e.sp.slice().sort((a, b) => pkt(b) - pkt(a)), m = pkt(l[0]); app.innerHTML = k(`${av(l[0], 0, 'gross')}<h2>${esc(tierName(l[0]))} ${t('gewinnt')}</h2><div class="rang" style="width:100%;text-align:left">${l.map(i => `<div>${av(i)}<div class="bal"><i style="width:${Math.max(4, pkt(i) / m * 100)}%"></i><span>${esc(tierName(i))}</span></div><b>${pkt(i)}</b></div>`).join('')}</div><button class="kn haupt" data-a="einsstart" style="width:100%">${t('nochmal')}</button><button class="kn" data-a="geh" data-v="start" style="width:100%">${t('start')}</button>`); klang.sieg(); konfetti(innerWidth / 2, innerHeight / 3, 60); }
}
const einsPh = ph => { R1.ph = ph; einsMal(); };
function einsTipp(i, x, y) { const e = R1; if (e.ph === 'pick') { e.g = i; klang.klick(); einsMal(); } else if (e.ph === 'rate') { if (i === e.g) { klang.gut(); konfetti(x, y); einsPh('wer'); } else { klang.schlecht(); const ra = $('#rahmen'); ra.classList.remove('nass'); void ra.offsetWidth; ra.classList.add('nass'); } } }
function einsPunkt(i, n) { R1.pt[i] = pkt(i) + n; }
function einsWeiter(next) { const e = R1; if (e.sp.some(i => pkt(i) >= 10)) return einsPh('sieg'); e.dran = next; e.g = null; e.h = 0; e.f = null; e.r = null; einsPh('hand'); }

/* ================= Knöpfe ================= */
const A = {
  geh: v => v === 'raus' ? hinaus() : geh(v), raus: hinaus,
  sprache: v => { L = +v; mer('sprache', L); document.documentElement.lang = ['de', 'sq', 'en'][L]; neu(); },
  ton: () => { TON = !TON; mer('ton', TON); neu(); }, lesen: () => { LESE = !LESE; mer('lesen', LESE); if (!LESE) ruhe(); neu(); },
  tier: v => { ich.a = +v; mer('ich', ich); neu(); }, spieler: v => { v = +v; const s = R1.sp; s.includes(v) ? s.splice(s.indexOf(v), 1) : s.length < 8 && s.push(v); mer('spieler', s); neu(); },
  opt: (v, b) => { const n = b.dataset.n; if (n === 'team') { ich.t = +v; mer('ich', ich); } else if (n === 'modus') R1.modus = +v; else { opt[n] = +v; mer('opt', opt); } neu(); },
  oeffnen: () => laufen(raumLesen(raumMachen([1, 2, 5][opt.m], opt.d, opt.r))),
  rein: () => { if (schirm === 'raum') { const c = saeubern($('#code').value); if (c.length !== 6 || vonCode(c) < 0) { $('#f1').textContent = t('falschcode'); klang.schlecht(); return; } if (nameOk()) raumAuf(c, false); return; } const r = raumLesen(saeubern($('#code').value)); if (r) laufen(r); else { $('#f1').textContent = t('falschcode'); klang.schlecht(); } },
  solo: () => laufen({ solo: true, seed: Math.random().toString(36), T0: jetzt(), d: opt.d, r: opt.r }),
  weiter: () => { const p = lage(); if (p.ph === 'auf') { G.T0 -= (p.rest + .01) * 1000; takt(); } },
  karte: (v, b, e) => { if (LV) { const r = LV.runden[LV.S.i], q = b.getBoundingClientRect(); if (LV.S.ph !== 'los' || LV.M.ms != null) return; if (r.karten[+v].id === geheim(r).id) liveTreffer(q.left + q.width / 2, q.top - 60); else { b.classList.add('falsch'); b.disabled = true; liveDaneben(); } return; } const p = lage(); if (p.ph !== 'los' || G.res[p.i] != null) return; const r = G.plan[p.i], k = r.karten[+v], q = b.getBoundingClientRect(); if (k.id === geheim(r).id) treffer(p, q.left + q.width / 2, q.top - 60); else { b.classList.add('falsch'); b.disabled = true; daneben(''); } },
  uhr: v => { versatz += +v; mer('versatz', versatz); takt(); },
  kopieren: async (v, b) => { try { await navigator.clipboard.writeText(t('einlad') + G.code); b.textContent = t('kopiert'); } catch { b.textContent = G.code; } setTimeout(() => { if (b.isConnected) b.textContent = t('kopieren'); }, 1800); },
  frag: () => { if ($('#frage')) return; const d = document.createElement('div'); d.id = 'frage'; d.className = 'deck'; d.style.cssText = 'position:fixed;z-index:8'; d.innerHTML = `<h2>${t('abbrechen')}</h2><button class="kn haupt" data-a="bleib">${t('nein')}</button>${LV && binChef() ? `<button class="kn blau" data-a="lskip">${t('runweg')}</button><button class="kn blau" data-a="lende">${t('zumende')}</button>` : ''}<button class="kn" data-a="raus">${t('ja')}</button>`; app.append(d); }, bleib: () => $('#frage')?.remove(),
  einsstart: () => { R1 = { ...R1, pt: {}, dran: R1.sp[Math.floor(Math.random() * R1.sp.length)], g: null, h: 0 }; einsPh('hand'); },
  einsda: () => { const e = R1; if (e.modus) return einsPh('farbe'); const r = wuerfeln(Math.random()); let s; do s = SZENEN[Math.floor(r() * SZENEN.length)]; while (s.id === e.letzte); e.letzte = s.id; e.r = baueSzene(r, s, STUFEN[opt.d].n); einsPh('pick'); },
  einsfarbe: v => { R1.f = v; einsPh('mitte'); }, einsok: () => einsPh('mitte'), einsanders: () => { R1.g = null; einsMal(); }, einslos: () => einsPh('rate'),
  einstipp: () => { R1.h++; klang.tipp(); einsMal(); }, einsgef: () => einsPh('wer'), einsnie: () => { einsPunkt(R1.dran, 2); einsPh('keiner'); },
  einswer: v => { einsPunkt(+v, Math.max(1, 3 - R1.h)); klang.gut(); einsWeiter(+v); }, einsnext: () => einsWeiter(R1.sp[(R1.sp.indexOf(R1.dran) + 1) % R1.sp.length])
};
app.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b) { if (!['karte', 'einsgef'].includes(b.dataset.a)) klang.klick(); return A[b.dataset.a](b.dataset.v, b, e); }
  const fo = e.target.closest('.rahmen.foto'); if (fo && LV) return fotoTipp(e, fo);
  const d = e.target.closest('.ding[data-i]'); if (d && !d.closest('.licht')) tippe(+d.dataset.i, e.clientX, e.clientY);
});
app.addEventListener('submit', e => { e.preventDefault(); if (e.target.dataset.f !== 'punkte') return FORM[e.target.dataset.f](e); const i = $('#pc'), x = punkteLesen(G.code, G.cy, saeubern(i.value)), f = $('#f2'); if (!x) { f.textContent = t('pfalsch'); klang.schlecht(); return; } f.textContent = G.codes[x.a] ? t('pdoppelt') : ''; G.codes[x.a] = { p: x.p, t: x.t }; sichern(); podest(); klang.gut(); i.value = ''; });
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'code') A.rein(); });
app.addEventListener('input', e => { if (e.target.id === 'name') $('#f0').textContent = ''; if (e.target.id === 'code') { $('#f1').textContent = ''; const c = saeubern(e.target.value); if (schirm === 'ohne' && c.length === 5 && raumLesen(c)) { e.target.blur(); A.rein(); } } });

