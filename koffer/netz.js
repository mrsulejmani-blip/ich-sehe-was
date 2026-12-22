/* Verbindung: Alle Nachrichten sind mit dem Lobby-Code verschlüsselt, der Vermittler sieht keine Namen. */
/* Mit ?zweit in der Adresse spielt ein zweiter Tab am gleichen Gerät als eigene Person mit */
const speicher = () => /[?&]zweit/.test(location.search) ? sessionStorage : localStorage;
const lad = (k, d) => { try { const v = speicher().getItem('koffer.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const mer = (k, v) => { try { speicher().setItem('koffer.' + k, JSON.stringify(v)); } catch {} };
const VERMITTLER = window.TEST_VERMITTLER || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt'];
const enc = new TextEncoder(), dekod = new TextDecoder(), zufall = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
const MEINE_ID = lad('id', null) || (() => { const i = zufall(6); mer('id', i); return i; })();
const Netz = {
  cl: [], gesehen: new Set(), key: null, thema: '',
  async auf(code, hoere) {
    this.zu(); const lauf = this.lauf = {};
    const roh = await crypto.subtle.importKey('raw', enc.encode('koffer|' + code), 'PBKDF2', false, ['deriveBits']);
    const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('koffer/lobby/1'), iterations: 250000 }, roh, 384));
    const key = await crypto.subtle.importKey('raw', b.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    if (this.lauf !== lauf) return;
    this.key = key; this.thema = 'kof1/' + [...b.slice(32)].map(x => x.toString(16).padStart(2, '0')).join('');
    this.cl = VERMITTLER.map(u => {
      const c = mqtt.connect(u, { clientId: 'kof' + zufall(9), clean: true, keepalive: 25, reconnectPeriod: 2000, connectTimeout: 9000 });
      c.on('connect', () => c.subscribe(this.thema)); c.on('error', () => {});
      c.on('message', async (_, d) => {
        try {
          const x = new Uint8Array(d), k = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: x.slice(0, 12) }, key, x.slice(12)), m = JSON.parse(dekod.decode(k));
          if (this.lauf !== lauf || this.gesehen.has(m.m) || m.v === MEINE_ID) return;
          this.gesehen.add(m.m); if (this.gesehen.size > 4000) this.gesehen = new Set([...this.gesehen].slice(-1500));
          hoere(m);
        } catch {}
      });
      return c;
    });
  },
  da() { return this.cl.some(c => c.connected); },
  async send(o) {
    if (!this.key || !this.cl.length) return;
    const iv = crypto.getRandomValues(new Uint8Array(12)), text = enc.encode(JSON.stringify({ ...o, m: zufall(6), v: MEINE_ID })), cl = this.cl, thema = this.thema;
    const k = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.key, text)), p = new Uint8Array(12 + k.length);
    p.set(iv); p.set(k, 12); cl.forEach(c => { if (c.connected) c.publish(thema, p, { qos: 0 }); });
  },
  zu() { this.lauf = null; this.cl.forEach(c => { try { c.end(); } catch {} }); this.cl = []; this.key = null; }
};
