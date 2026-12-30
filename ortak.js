// Oyunun adı yalnızca burada yazar; değişince iki sayfada da değişir.
const OYUN = { tr: '3D Yazıcı Dükkânı', en: '3D Print Shop' };
// Yatırımcıların yazacağı adres; boşken sayfada görünmez.
const ILETISIM = '';

const adres = new URLSearchParams(location.search).get('lang');
let dil = adres === 'tr' || adres === 'en' ? adres : null;
try { dil = dil || localStorage.getItem('dil'); } catch (e) { }
if (dil !== 'tr' && dil !== 'en') dil = (navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en';

// Fare ve klavye gerekir: dokunmatik telefon ve tabletlerde oyun açılmaz.
const dokunmatik = matchMedia('(hover: none) and (pointer: coarse)').matches;

function dilYaz(d) {
  dil = d; document.documentElement.lang = d; try { localStorage.setItem('dil', d); } catch (e) { }
  document.querySelectorAll('[data-tr]').forEach(e => { e.textContent = e.dataset[d].replaceAll('{oyun}', OYUN[d]); });
  document.querySelectorAll('[data-alt-tr]').forEach(e => { e.alt = d === 'tr' ? e.dataset.altTr : e.dataset.altEn; });
  document.querySelectorAll('[data-dil]').forEach(e => e.setAttribute('aria-pressed', e.dataset.dil === d));
  document.querySelectorAll('a[data-oyna]').forEach(e => { e.href = 'demo/?lang=' + d; });
  document.title = document.body.dataset.baslik === 'demo' ? OYUN[d] + ' - Demo' : 'Sparkus - ' + OYUN[d];
}
document.documentElement.classList.toggle('dokunmatik', dokunmatik);
