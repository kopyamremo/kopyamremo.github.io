/* Kapak dalışı, kelime kutusu ve kart. Kütüphane yok; 3B, tarayıcının kendi CSS dönüşümleri. */
(() => {
  const kok = document.documentElement, sec = (s, k = document) => k.querySelector(s), ana = sec('[data-ana]'), az = matchMedia('(prefers-reduced-motion:reduce)');
  kok.classList.add('js');
  const kis = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); };

  /* Bağlantı koparsa resmi yeniden iste (en çok 3 kez). Betikten önce kopmuş olan hata olayı vermez, o yüzden ayrıca bakılır. */
  const yine = i => { const n = +(i.dataset.yine || 0) + 1; if (n > 3 || i.dataset.bekle) return; i.dataset.yine = n; i.dataset.bekle = 1; setTimeout(() => { delete i.dataset.bekle; const ek = u => u.split('?')[0] + '?' + (n + 1), k = i.previousElementSibling; if (k?.srcset) k.srcset = ek(k.srcset); i.src = ek(i.src); }, 500 * n); };
  const yokla = () => { for (const i of document.images) if (i.complete && !i.naturalWidth) yine(i); };
  for (const i of document.images) i.addEventListener('error', () => yine(i));
  yokla();
  /* Kapak yüklendikten sonra kartların ön yüzü iner ve çözülür: ana sayfaya inilince hazır olur */
  const onyuz = () => { yokla(); for (const i of document.querySelectorAll('.on img')) { i.loading = 'eager'; i.decode().catch(() => { if (i.complete && !i.naturalWidth) yine(i); }); } };
  if (document.readyState === 'complete') onyuz(); else addEventListener('load', onyuz);

  /* ---- Dalış ---- */
  const sahne = sec('[data-sahne]'), kam = sec('[data-kamera]'), dem = sec('[data-dem]'), ok = sec('[data-dal]'), isim = sec('h1'), goz = sec('[data-goz]'), serit = sec('[data-serit]'), kartlar = [...document.querySelectorAll('[data-kart]')], dar = matchMedia('(max-width:999px),(max-aspect-ratio:4/5),(max-height:520px)'); let kaydir = 0, halka = false;
  let bas = performance.now(), su = 0, hedef = 0, fx = 0, fy = 0, mx = 0, my = 0, calis = 0, yol = 1, acik = false;
  const dolas = kok.classList;
  function olc() { kaydir = 50 - parseFloat(getComputedStyle(kok).getPropertyValue('--ox')); halka = acik && !dar.matches; dolas.toggle('halka', halka); yol = Math.max(1, ana.offsetTop); hedef = kis(scrollY / yol); cemberOlc(); uyan(); }
  function ciz(z) {
    calis = 0; if (!acik) return;
    su += (hedef - su) * .16; if (Math.abs(hedef - su) < .0004) su = hedef; fx += (mx - fx) * .08; fy += (my - fy) * .08;
    const gir = kis((z - bas) / 1500), g = 1 - (1 - gir) ** 4, e = su * su * (1.6 - .6 * su), sakin = 1 - yum(0, .5, su);
    const t = -520 * (1 - g) + 40 + 925 * e;                                                  // 1000: göz çayın içinde
    kam.style.transform = `translateZ(${t.toFixed(2)}px) rotateX(${(-fy * 1.5 * sakin).toFixed(3)}deg) rotateY(${(fx * 2 * sakin).toFixed(3)}deg)`;
    goz.style.transform = `translateX(${(kaydir * yum(.3, .78, su)).toFixed(2)}%)`;
    if (gir < 1) isim.style.setProperty('--dolu', (1.15 - .72 * yum(.25, 1, gir)).toFixed(3));
    const d = yum(.6, .86, su), h = yum(.74, 1, su);
    dem.style.opacity = d; ok.style.opacity = 1 - yum(0, .2, su); ok.style.visibility = su > .2 ? 'hidden' : '';
    const kal = Math.min(0, scrollY - yol);
    ana.style.transform = su === 1 && !kal ? '' : `translateY(${kal.toFixed(1)}px) scale(${(.84 + .16 * h).toFixed(4)})`; ana.style.opacity = h; ana.style.pointerEvents = h > .6 ? '' : 'none';
    if (gir < 1 || su !== hedef || (su < .5 && Math.abs(mx - fx) + Math.abs(my - fy) > .002)) uyan();
  }
  const uyan = () => { calis ||= requestAnimationFrame(ciz); };
  let kayma = 0;
  function git(y, ms) {                                                                       // ok ve odak için sürülen kaydırma
    cancelAnimationFrame(kayma); if (!acik) { scrollTo(0, y); return; }
    const y0 = scrollY, t0 = performance.now(); const adim = z => { const k = kis((z - t0) / ms); scrollTo(0, y0 + (y - y0) * yum(0, 1, k)); if (k < 1) kayma = requestAnimationFrame(adim); }; kayma = requestAnimationFrame(adim);
  }
  function kur() {
    acik = !az.matches; dolas.toggle('dal', acik);
    if (!acik) for (const o of [kam, goz, dem, ok, ana]) o.removeAttribute('style');
    olc();
  }
  addEventListener('scroll', () => { hedef = kis(scrollY / yol); uyan(); }, { passive: true });
  addEventListener('resize', olc);
  for (const o of ['wheel', 'touchstart']) addEventListener(o, () => cancelAnimationFrame(kayma), { passive: true });
  if (matchMedia('(hover:hover)').matches) sahne.addEventListener('pointermove', o => { mx = o.clientX / innerWidth * 2 - 1; my = o.clientY / innerHeight * 2 - 1; uyan(); });
  for (const a of document.querySelectorAll('[href="#ana"]')) a.addEventListener('click', o => { o.preventDefault(); git(ana.offsetTop, 1900); ana.focus({ preventScroll: true }); });
  for (const a of document.querySelectorAll('nav a[href^="#"]')) a.addEventListener('click', o => { o.preventDefault(); const g = sec(a.hash); if (halka) { git(yol, 500); const k = sec('.kart', g); getir(kartlar.indexOf(k), false); sec('[data-on]', k).focus({ preventScroll: true }); return; } git(scrollY + g.getBoundingClientRect().top - 20, 900); g.focus({ preventScroll: true }); });
  sec('[data-kapaga]').addEventListener('click', o => { o.preventDefault(); git(0, 1500); });
  ana.addEventListener('focusin', o => {
    if (!acik || o.target === ana) return; const k = o.target.closest('.kart');
    if (scrollY < yol - 2) git(yol, 500); if (halka && k && !k.classList.contains('acik') && o.target.matches(':focus-visible')) getir(kartlar.indexOf(k), false);
  });

  /* ---- Çember (bilgisayar): sayfa ve büyüyen kart sabit durur, öbür kartlar arkada döner.
     Fare ortadaki kartın üstündeyken hiçbir şey dönmez. Yanına geçince o yandaki kart ortaya gelir; fare orada kaldıkça sıradakiler gelir. ---- */
  const N = kartlar.length, ADIM = 360 / N, rad = Math.PI / 180, YAYIK = .72 * Math.min(1.22, Math.max(1, Math.sin(72 * rad) / Math.sin(ADIM * rad))) /* beşten çok kartta yandaki kartın adı açıkta kalsın */, buyume = kartlar.map(() => 0), ILK = 150, ARA = 1200;
  let W = 0, w = 1, k0 = 0, aci0 = 0, aci = 0, secili = false, buyuk = .35, son = null, cik = 0, yon = 0, don = 0, tur = 0, geldi = 0, cemberKare = 0, cemberAn = 0;
  const yer = (j, a, g) => { const t = (j * ADIM + a) * rad, on = (Math.cos(t) + 1) / 2; return { x: YAYIK * w * Math.sin(t) * (1 - g), y: -.56 * w * (1 - on), on, s: (.5 + .2 * on) * (1 - g) + g, t }; };
  const buyukluk = j => (j === k0 ? buyuk : 0);
  function cemberOlc() {
    if (!halka) { for (const k of kartlar) for (const o of ['transform', 'z-index', 'filter']) k.style.removeProperty(o); return; }
    w = kartlar[0].offsetWidth; W = innerWidth * .61; getir(k0, secili); aci = aci0;
  }
  function getir(k, ac, kucuk) {                                                                 // k: ortaya gelecek kart
    k0 = k; secili = ac; buyuk = kucuk ? .35 : 1; aci0 = aci + ((-k * ADIM - aci) % 360 + 540) % 360 - 180; geldi = performance.now();
    if (ac) cevir(kartlar[k], true); else for (const o of kartlar) if (o.classList.contains('acik')) cevir(o, false);
    cemberUyan();
  }
  function cemberCiz(z) {
    cemberKare = 0; if (!halka) return; const f = 1 - Math.exp(-Math.min(50, z - cemberAn) / 105); cemberAn = z; let fark = Math.abs(aci0 - aci);
    aci += (aci0 - aci) * f; if (fark < .3) aci = aci0;
    kartlar.forEach((kart, j) => {
      const h = buyukluk(j), d = Math.abs(h - buyume[j]); fark += d * 100; buyume[j] = d < .003 ? h : buyume[j] + (h - buyume[j]) * f;
      const g = buyume[j], p = yer(j, aci, g);
      const egim = Math.sin(p.t) * 30 * (1 - g);
      kart.style.transform = `translate3d(${(p.x - w / 2).toFixed(1)}px,${(p.y * (1 - g)).toFixed(1)}px,0) scale(${p.s.toFixed(4)})` + (Math.abs(egim) > .05 ? ` perspective(1300px) rotateY(${egim.toFixed(2)}deg)` : ''); kart.style.zIndex = Math.round(p.on * 100 + g * 200);
      kart.style.filter = p.on + g > .985 ? '' : `brightness(${(.66 + .34 * kis(p.on + g)).toFixed(3)})`;
    });
    if (fark > .3) cemberUyan();
  }
  const cemberUyan = () => { if (!cemberKare) { if (performance.now() - cemberAn > 60) cemberAn = performance.now() - 16; cemberKare = requestAnimationFrame(cemberCiz); } };
  const dur = () => { clearTimeout(don); don = yon = tur = 0; };
  const birak = () => { cik = 0; dur(); if (secili) getir(k0, false, true); };
  const dondur = () => { don = 0; if (!halka || !son || !yon || scrollY < yol - 4) return dur(); if (Math.abs(aci0 - aci) > 1) { don = setTimeout(dondur, 120); return; }      /* yavaş bilgisayar: önceki kart gözle görülür biçimde yerine oturmadan sıradaki gelmez */ serit.classList.add('gezdi'); getir((k0 + yon + N) % N, true); don = setTimeout(dondur, tur++ ? ARA : ARA + 500); };      // ilk karttan sonra ortaya dönmeye vakit kalsın
  function bak() {
    if (!halka || !son || scrollY < yol - 4) return; const e = serit.getBoundingClientRect(), x = son.x - (innerWidth * .97 - W / 2), y = son.y - (e.top + e.height / 2 + .1 * w);
    if (Math.abs(x) > W / 2 || Math.abs(y) > w * .78) { dur(); if (secili) cik ||= setTimeout(birak, 320); return; }
    clearTimeout(cik); cik = 0; const yeni = Math.abs(x) <= w * .55 ? 0 : Math.sign(x);
    if (!yeni) { dur(); if (!secili) getir(k0, true); return; }
    if (yeni !== yon) { dur(); yon = yeni; don = setTimeout(dondur, ILK); }
  }
  addEventListener('pointermove', o => { if (o.pointerType !== 'mouse') return; son = { x: o.clientX, y: o.clientY }; bak(); });
  document.documentElement.addEventListener('pointerleave', () => { son = null; dur(); if (halka) birak(); });
  serit.addEventListener('dragstart', o => o.preventDefault());
  az.addEventListener('change', kur); dar.addEventListener('change', olc);

  /* ---- Kelime kutusu ---- */
  const form = sec('[data-form]'), kutu = sec('input', form), cevap = sec('[data-cevap]'), liste = [...sec('[data-kelimeler]').children].map(a => ({ k: a.textContent, u: a.href })); for (const k of ['SIXSTAR', 'KAÇIŞ', 'SIXSTAR KAÇIŞ']) liste.push({ k, u: sec('.k-sixstar .oyna').href });
  const sade = s => s.trim().toLocaleUpperCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'I').replace(/[^A-Z0-9]/g, '');
  const fark = (a, b) => { let s = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const y = [i]; for (let j = 1; j <= b.length; j++) y[j] = Math.min(s[j] + 1, y[j - 1] + 1, s[j - 1] + (a[i - 1] !== b[j - 1])); s = y; } return s[b.length]; };
  kutu.addEventListener('input', () => { cevap.textContent = ''; });
  form.addEventListener('submit', o => {
    o.preventDefault(); const y = sade(kutu.value); if (!y) { kutu.focus(); return; }
    const tam = liste.find(k => sade(k.k) === y); if (tam) { cevap.textContent = 'Buldum, açıyorum.'; location.href = tam.u; return; }
    const yakin = liste.find(k => fark(sade(k.k), y) <= (y.length > 4 ? 2 : 1));
    cevap.textContent = yakin ? 'Şunu mu yazacaktın: ' : 'Bu kelimeyi bilmiyorum. Alttakilerden birini dene.';
    if (yakin) cevap.append(Object.assign(document.createElement('a'), { href: yakin.u, textContent: yakin.k }));
  });

  /* ---- Kartlar: fare üstüne gelince, dokununca ya da Enter ile döner; arka yüzün her yeri sayfayı açar ---- */
  const cevir = (kart, a, odak) => {
    if (!a) { kart.style.removeProperty('--ex'); kart.style.removeProperty('--ey'); }
    if (a) for (const k of kartlar) if (k !== kart && k.classList.contains('acik')) cevir(k, false);
    const on = sec('[data-on]', kart), arka = sec('[data-arka]', kart); kart.classList.toggle('acik', a); on.setAttribute('aria-expanded', a); arka.inert = !a; on.inert = a; if (odak) (a ? sec('a', arka) : on).focus({ preventScroll: true });
  };
  for (const kart of kartlar) {
    const ac = sec('a', kart), duz = () => { kart.style.removeProperty('--ex'); kart.style.removeProperty('--ey'); }; cevir(kart, false);
    kart.addEventListener('pointerenter', o => { if (o.pointerType === 'mouse' && !halka) cevir(kart, true); });
    kart.addEventListener('pointerleave', o => { duz(); if (o.pointerType === 'mouse' && !halka) cevir(kart, false); });
    kart.addEventListener('pointermove', o => { if (o.pointerType !== 'mouse' || az.matches) return; if (!halka) cevir(kart, true); else if (!kart.classList.contains('acik')) return; const k = kart.getBoundingClientRect(); kart.style.setProperty('--ey', ((o.clientX - k.left) / k.width - .5) * 14 + 'deg'); kart.style.setProperty('--ex', (.5 - (o.clientY - k.top) / k.height) * 10 + 'deg'); });
    kart.addEventListener('click', o => { if (o.target.closest('a')) return; if (kart.classList.contains('acik')) ac.click(); else if (!halka) cevir(kart, true, o.detail === 0); else if (!o.detail || performance.now() - geldi > 400) { getir(kartlar.indexOf(kart), true); cevir(kart, true, o.detail === 0); if (don) { clearTimeout(don); don = setTimeout(dondur, ARA); } } });
    kart.addEventListener('keydown', o => { if (o.key === 'Escape' && kart.classList.contains('acik')) cevir(kart, false, true); });
  }
  addEventListener('pageshow', o => { if (o.persisted) kartlar.forEach(k => cevir(k, false)); });
  /* ---- Ders sayfasıyla gidiş geliş: kartın nesnesi sayfanın nesnesine dönüşür (destekleyen tarayıcıda), dönüşte aynı kart öne gelir ---- */
  const adli = i => { for (const o of document.images) o.style.viewTransitionName = o === i ? 'nesne' : ''; };
  for (const kart of kartlar) sec('a', kart).addEventListener('click', () => adli(sec('.kucuk', kart)));
  addEventListener('pageshow', o => { if (o.persisted) adli(null); });
  const donus = () => { const g = [...document.querySelectorAll('.grup')].find(g => '#' + g.id === location.hash), k = g && halka ? sec('.kart', g) : kartlar.find(k => '#' + k.id === location.hash); if (!k && !g) return;      /* adres bir kartı ya da bölümü (/#egitimler) gösteriyorsa kapakta kalma */
    hedef = su = 1; if (halka) { scrollTo(0, yol); getir(kartlar.indexOf(k), false); } else { scrollTo(0, yol); ciz(performance.now()); scrollBy(0, g ? g.getBoundingClientRect().top - 20 : k.getBoundingClientRect().top + k.offsetHeight / 2 - innerHeight / 2); } ciz(performance.now()); return g || k; };
  kur(); document.fonts?.ready.then(olc);
  const donen = donus(); if (donen) { if (kartlar.includes(donen)) adli(sec('.sanat img', donen)); let elle = 0; for (const o of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(o, () => { elle = 1; }, { once: true, passive: true }); addEventListener('load', () => { if (!elle) donus(); setTimeout(() => adli(null), 900); }, { once: true }); }
  addEventListener('hashchange', donus); for (const t of ['pageswap', 'pagereveal']) addEventListener(t, o => { const v = o.viewTransition; if (v) for (const s of [v.ready, v.finished, v.updateCallbackDone]) s?.catch(() => { /* geçiş yarıda kesildi: sayfa geçişsiz açılır */ }); });
})();
