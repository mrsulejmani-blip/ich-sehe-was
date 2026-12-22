/* Start: Einladung aus dem Link, laufender Raum, sonst Startbild */
document.documentElement.lang = ['de', 'sq', 'en'][L];
{
  const h = saeubern(decodeURIComponent(location.hash.slice(1))), alt = lad('lraum', null), uhrRaum = lad('raum', null), u = uhrRaum && raumLesen(uhrRaum);
  const live = LIVE_GEHT && h.length === 6 && vonCode(h) >= 0 ? h : '';
  if (live && ichName && alt?.code === live && Date.now() - alt.zeit < 7200000) raumAuf(live, false);
  else if (live) { einCode = live; geh('raum'); (ichName ? $('[data-a=rein]') : $('#name'))?.focus(); }
  else if (u && jetzt() - u.T0 < 7200000) laufen(u);
  else geh('start');
}
addEventListener('hashchange', () => { const h = saeubern(location.hash.slice(1)); if (h.length === 6 && LIVE_GEHT && LV?.code !== h) { geh('start'); einCode = h; geh('raum'); } });
if ('serviceWorker' in navigator && location.protocol === 'https:' && LIVE_GEHT) navigator.serviceWorker.register('sw.js').catch(() => {});
