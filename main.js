/* KASUMI · main.js — JS clásico (IIFE), sin módulos. Solo enriquece: el HTML ya muestra el contenido. */
(function () {
  'use strict';
  var M = window.__SAKE__ || {}, D = document;

  function safe(fn, name) { try { fn(); } catch (e) { if (window.console) console.warn('[sake] ' + name, e); } }
  function $(s, c) { return (c || D).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || D).querySelectorAll(s)); }
  function get(p) { return p.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, M); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function imgTag(src, alt) {
    if (!src) return '';
    return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" onload="this.parentNode.classList.add(\'ok\')" onerror="this.remove()">';
  }

  /* ---------- Botella (línea) ---------- */
  var SHAPES = [
    'M52 8h16v62c0 14 20 24 20 52v168a10 10 0 0 1-10 10H42a10 10 0 0 1-10-10V122c0-28 20-38 20-52z',
    'M54 8h12v50c0 16 34 28 34 74v156a12 12 0 0 1-12 12H32a12 12 0 0 1-12-12V132c0-46 34-58 34-74z',
    'M50 8h20v40c0 18 30 22 30 66v176a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10V114c0-44 30-48 30-66z'
  ];
  function bottle(i, kanji) {
    var chars = String(kanji || '酒').split(''), t = '';
    chars.forEach(function (c, k) { t += '<text class="bt-k" x="60" y="' + (172 + k * 22) + '" text-anchor="middle" style="font-size:20px">' + esc(c) + '</text>'; });
    return '<svg class="bt" viewBox="0 0 120 320" aria-hidden="true"><path class="bt-b" d="' + SHAPES[i % 3] + '"/><rect class="bt-l" x="34" y="150" width="52" height="96"/>' + t + '<rect class="bt-s" x="53" y="228" width="14" height="12"/></svg>';
  }

  /* ---------- Datos del manifest → HTML ---------- */
  function bind() {
    $$('[data-m]').forEach(function (el) { var v = get(el.getAttribute('data-m')); if (v != null && typeof v !== 'object') el.textContent = v; });
    $$('[data-m-html]').forEach(function (el) { var v = get(el.getAttribute('data-m-html')); if (typeof v === 'string') el.innerHTML = v; });
    $$('[data-href]').forEach(function (el) { var v = get(el.getAttribute('data-href')); if (v) el.setAttribute('href', v); });
  }
  function mountNav() {
    var l = $('#links'), N = M.navigation;
    if (!l || !N || !N.length || l.getAttribute('data-built')) return;
    l.innerHTML = N.map(function (n) { return '<a href="' + esc(n.href) + '" data-cursor="VER"><i>' + esc(n.n) + '</i>' + esc(n.label) + '</a>'; }).join('');
    l.setAttribute('data-built', '1');
  }
  function mountFacts() {
    var f = $('#facts'), F = (M.philosophy || {}).facts;
    if (!f || f.children.length > 0 || !F) return;
    f.innerHTML = F.map(function (x) { return '<div><dt>' + esc(x.k) + '</dt><dd>' + esc(x.v) + '</dd></div>'; }).join('');
  }
  function mountMarquee() {
    var m = $('#marq');
    if (!m || m.children.length > 1) return;
    var s = m.firstElementChild;
    for (var i = 0; i < 3; i++) m.appendChild(s.cloneNode(true));
  }
  function mountProducts() {
    var t = $('#products'), P = M.products || [];
    if (!t || t.children.length > 0 || !P.length) return;
    t.innerHTML = P.map(function (p, i) {
      return '<article class="pr v' + (i % 6 + 1) + '"><span class="pr-n" aria-hidden="true">' + pad(i + 1) + '</span>' +
        '<figure class="ph">' + bottle(i, p.kanji) + imgTag(p.img, p.name) + '<span class="prov mono">Foto provisional</span></figure>' +
        '<div class="pr-b"><p class="mono">' + esc(p.type) + ' · ' + esc(p.kanji) + '</p><h3>' + esc(p.name) + '</h3>' +
        '<dl><dt>Origen</dt><dd>' + esc(p.origin) + '</dd><dt>Pulido</dt><dd>' + esc(p.polish) + '</dd><dt>Graduación</dt><dd>' + esc(p.abv) + '</dd><dt>Notas</dt><dd>' + esc(p.notes) + '</dd></dl>' +
        '<p>' + esc(p.desc) + '</p><p><span class="mono">Servir · </span>' + esc(p.serve) + '</p><p class="price">' + esc(p.price) + '</p></div></article>';
    }).join('');
    var tot = $('#hsTot'); if (tot) tot.textContent = pad(P.length);
  }
  function mountSteps() {
    var s = $('#steps'), P = M.process || [], H = ['一', '二', '三', '四', '五'];
    if (!s || s.children.length > 0 || !P.length) return;
    s.innerHTML = P.map(function (p, i) {
      return '<div class="st"><figure class="plate ph rv"><span aria-hidden="true">' + esc(p.k) + '</span>' + imgTag(p.img, p.title) + '<span class="hanko" aria-hidden="true">' + (H[i] || '') + '</span></figure>' +
        '<div class="rv"><p class="mono"><i class="num">' + esc(p.n) + '</i>' + esc(p.title) + '</p><h3>' + esc(p.title) + '</h3><div class="rule"></div><p>' + esc(p.text) + '</p></div></div>';
    }).join('');
  }
  function mountScroll() {
    var t = $('#emText'), S = M.scroll || {};
    if (!t || t.children.length > 0 || !S.paragraphs) return;
    t.innerHTML = S.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  }
  var ICONS = {
    ochoko: '<path d="M14 24h32l-3 22a6 6 0 0 1-6 5H23a6 6 0 0 1-6-5z"/><ellipse cx="30" cy="24" rx="16" ry="3"/>',
    guinomi: '<path d="M6 26h48c0 14-10 24-24 24S6 40 6 26z"/><ellipse cx="30" cy="26" rx="24" ry="3.5"/>',
    masu: '<path d="M10 22l22-7 18 7-22 7z"/><path d="M10 22v24l18 7V29M50 22v24l-22 7"/>',
    tokkuri: '<path d="M26 6h8v10c0 5 12 8 12 22v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V38c0-14 12-17 12-22z"/><path d="M26 6h8"/>'
  };
  function mountGuide() {
    var g = $('#guide'), T = M.tasting;
    if (!g || g.children.length > 0 || !T) return;
    var h = '<div class="gb w"><h3><i>01</i>Vasos y recipientes</h3><div class="glasses">' +
      (T.glasses || []).map(function (x) { return '<div class="gl"><svg viewBox="0 0 60 60" aria-hidden="true">' + (ICONS[x.icon] || '') + '</svg><b>' + esc(x.name) + '</b>' + esc(x.text) + '</div>'; }).join('') + '</div></div>';
    h += '<div class="gb n"><h3><i>02</i>Temperaturas</h3><ul class="temps">' +
      (T.temps || []).map(function (x) { return '<li><b>' + esc(x.deg) + '</b><div><span>' + esc(x.name) + '</span>' + esc(x.text) + '</div></li>'; }).join('') + '</ul></div>';
    h += '<div class="gb"><h3><i>03</i>Aromas y matices</h3><div class="chips">' + (T.aromas || []).map(function (a) { return '<span>' + esc(a) + '</span>'; }).join('') + '</div>' +
      '<p style="margin-top:1.4em;font-size:.92rem">Acércalo a la nariz antes de beber. Un sorbo pequeño, que recorra la boca, y una pausa para notar el final.</p></div>';
    h += '<div class="gb"><h3><i>04</i>Maridajes</h3><ul class="pair">' + (T.pairings || []).map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></div>';
    g.innerHTML = h;
  }
  function mountGallery() {
    var L = $('#lanes'), G = M.gallery || [];
    if (!L || L.children.length > 0 || !G.length) return;
    var per = Math.ceil(G.length / 3), speeds = [85, 110, 70], h = '';
    function item(g, i) {
      return '<figure class="gi ph t' + (i % 3 + 1) + '" style="--ar:' + esc(g.ar || '4/5') + '"><span class="gk" aria-hidden="true">' + esc(g.k || '') + '</span>' + imgTag(g.src, g.label) + '<figcaption class="mono">' + esc(g.label) + '</figcaption></figure>';
    }
    for (var l = 0; l < 3; l++) {
      var part = G.slice(l * per, (l + 1) * per), row = part.map(function (g, i) { return item(g, i + l); }).join('');
      h += '<div class="lane' + (l === 1 ? ' r' : '') + '" style="--s:' + speeds[l] + 's">' + row + '<span style="display:contents" aria-hidden="true">' + row + '</span></div>';
    }
    L.innerHTML = h;
  }

  /* ---------- Splash ---------- */
  function initSplash() {
    var s = $('#splash');
    if (!s) { initReveal(); return; }
    var done = false, total = +s.getAttribute('data-total') || 7500;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) { total = 1400; s.classList.add('rm'); }
    function hide() {
      if (done) return; done = true; s.classList.add('out');
      setTimeout(function () { safe(initReveal, 'reveal'); }, 450);
      setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1500);
    }
    setTimeout(hide, total);
    var b = $('#spSkip'); if (b) b.addEventListener('click', hide);
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter') hide(); });
  }

  /* ---------- Reveal (IntersectionObserver, umbral ≤ .05) ---------- */
  function revealAll() { $$('.rv:not(.in),.rule:not(.in)').forEach(function (e) { e.classList.add('in'); }); }
  function initReveal() {
    var els = $$('.rv:not(.in),.rule:not(.in)');
    if (!('IntersectionObserver' in window)) { revealAll(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: [0, 0.05] });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Scroll horizontal cinematográfico ---------- */
  function initHS() {
    var sec = $('#sakes'), tr = $('#products'); if (!sec || !tr) return;
    var mq = window.matchMedia('(max-width:1000px)'), cur = $('#hsCur'), bar = $('#hsBar'), tick = false;
    var win = tr.parentNode;
    function dist() { return Math.max(0, tr.scrollWidth - (win && win.clientWidth ? win.clientWidth : D.documentElement.clientWidth)); }
    function size() {
      if (mq.matches) { sec.style.height = ''; tr.style.transform = ''; return; }
      sec.style.height = Math.round(window.innerHeight + dist() * 0.6) + 'px';
    }
    function set(p) {
      var n = tr.children.length || 1;
      if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
      if (cur) cur.textContent = pad(Math.min(n, Math.round(p * (n - 1)) + 1));
    }
    function upd() {
      tick = false;
      if (mq.matches) { set(tr.scrollLeft / Math.max(1, tr.scrollWidth - tr.clientWidth)); return; }
      var r = sec.getBoundingClientRect(), range = Math.max(1, sec.offsetHeight - window.innerHeight);
      var p = Math.min(1, Math.max(0, -r.top / range));
      tr.style.transform = 'translate3d(' + (-p * dist()).toFixed(1) + 'px,0,0)';
      set(p);
    }
    function req() { if (!tick) { tick = true; requestAnimationFrame(upd); } }
    window.addEventListener('scroll', req, { passive: true });
    tr.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', function () { size(); req(); });
    window.addEventListener('load', function () { size(); req(); });
    size(); upd();
  }

  /* ---------- Pergamino desplegable ---------- */
  function initEmaki() {
    var em = $('#emaki'), b = $('#emBtn'), c = $('#emClose'); if (!em || !b) return;
    function set(open) {
      em.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.textContent = open ? 'Enrollar el pergamino' : 'Desplegar el pergamino';
      if (open) setTimeout(function () { em.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 120);
    }
    b.addEventListener('click', function () { set(!em.classList.contains('open')); });
    if (c) c.addEventListener('click', function () { set(false); b.focus(); });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && em.classList.contains('open')) set(false); });
  }

  /* ---------- Nav, parallax, cursor, formulario ---------- */
  function initNav() {
    var n = $('#nav'), bg = $('#burger'), l = $('#links');
    function sc() { n.classList.toggle('sc', window.scrollY > 40); }
    window.addEventListener('scroll', sc, { passive: true }); sc();
    if (!bg || !l) return;
    bg.addEventListener('click', function () {
      var o = !l.classList.contains('open'); l.classList.toggle('open', o); bg.classList.toggle('open', o);
      bg.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    l.addEventListener('click', function (e) { if (e.target.closest('a')) { l.classList.remove('open'); bg.classList.remove('open'); bg.setAttribute('aria-expanded', 'false'); } });
  }
  function initDots() {
    var ds = $$('#dots a'); if (!ds.length) return;
    var secs = ds.map(function (a) { return $(a.getAttribute('href')); }), tick = false;
    function f() {
      tick = false; var cur = -1, y = window.innerHeight * 0.4;
      secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= y) cur = i; });
      ds.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(f); } }, { passive: true }); f();
  }
  function initParallax() {
    var px = $$('[data-px]'), tick = false;
    function f() {
      tick = false; var h = window.innerHeight;
      px.forEach(function (e) {
        var r = e.getBoundingClientRect(), base = r.top + r.height / 2 - (e._t || 0);
        if (r.bottom < -200 || r.top > h + 200) return;
        e._t = (base - h / 2) * parseFloat(e.getAttribute('data-px'));
        e.style.transform = 'translate3d(0,' + e._t.toFixed(1) + 'px,0)';
      });
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(f); } }, { passive: true }); f();
  }
  function initCursor() {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    var c = $('#cur'), l = c && $('span', c); if (!c) return;
    var x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY;
      var t = e.target.closest && e.target.closest('[data-cursor]');
      if (t) { l.textContent = t.getAttribute('data-cursor'); c.classList.add('on'); } else c.classList.remove('on');
    }, { passive: true });
    (function loop() { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; c.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)'; requestAnimationFrame(loop); })();
  }
  function initForm() {
    var f = $('#form'); if (!f) return;
    function msg() { var n = f.elements.n.value.trim(), m = f.elements.m.value.trim(); return (m || 'Hola, quería hacer una consulta.') + (n ? '\n— ' + n : ''); }
    $('#fWa').addEventListener('click', function () { window.open((get('contact.whatsappHref') || 'https://wa.me/') + '?text=' + encodeURIComponent(msg()), '_blank', 'noopener'); });
    $('#fMail').addEventListener('click', function () { window.location.href = 'mailto:' + (get('contact.email') || '') + '?subject=' + encodeURIComponent('Consulta desde la web') + '&body=' + encodeURIComponent(msg()); });
    f.addEventListener('submit', function (e) { e.preventDefault(); });
  }


  /* ---------- Lirio araña (Lycoris radiata): SVG generado, pétalos y estambres animados uno a uno ---------- */
  var NS = 'http://www.w3.org/2000/svg', CX = 200, CY = 188, UL = 150;
  function rng(seed) { var s = (seed * 7919 + 17) % 2147483647; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function cl(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  function ez(t) { t = cl(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function lp(a, b, t) { return a + (b - a) * t; }
  function f1(v) { return v.toFixed(1); }
  function smooth(p, close) {
    var d = 'M' + f1(p[0][0]) + ' ' + f1(p[0][1]), i, mx, my, l;
    for (i = 1; i < p.length - 1; i++) {
      mx = (p[i][0] + p[i + 1][0]) / 2; my = (p[i][1] + p[i + 1][1]) / 2;
      d += 'Q' + f1(p[i][0]) + ' ' + f1(p[i][1]) + ' ' + f1(mx) + ' ' + f1(my);
    }
    l = p[p.length - 1];
    return d + 'L' + f1(l[0]) + ' ' + f1(l[1]) + (close ? 'Z' : '');
  }
  function centre(psi0, bend, len, n, wa, wp, pw) {
    var pts = [[CX, CY, 0]], x = CX, y = CY, ds = len / n, i, u, a, o;
    for (i = 1; i <= n; i++) {
      u = (i - 0.5) / n; a = (psi0 + bend * Math.pow(u, pw)) * Math.PI / 180;
      x += Math.cos(a) * ds; y += Math.sin(a) * ds; pts.push([x, y, a]);
    }
    pts[0][2] = pts[1][2];
    for (i = 1; i <= n; i++) {
      u = i / n; o = wa * Math.sin(u * 6.9 + wp) * u; a = pts[i][2];
      pts[i][0] += -Math.sin(a) * o; pts[i][1] += Math.cos(a) * o;
    }
    return pts;
  }
  function ribbon(c, hwMax, ph) {
    var Lf = [], Rt = [], n = c.length - 1, i, u, a, hw;
    for (i = 0; i <= n; i++) {
      u = i / n; a = c[i][2];
      hw = (hwMax * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.62)), 0.9) + 0.5 * (1 - u)) * (1 + 0.1 * Math.sin(u * 29 + ph) + 0.05 * Math.sin(u * 53 + ph * 2));
      Lf.push([c[i][0] - Math.sin(a) * hw, c[i][1] + Math.cos(a) * hw]);
      Rt.push([c[i][0] + Math.sin(a) * hw, c[i][1] - Math.cos(a) * hw]);
    }
    return smooth(Lf.concat(Rt.reverse()), true);
  }
  function lilyModel(seed) {
    var r = rng(seed), P = [], S = [], i, base = [-112, -52, 10, 70, 130, 196], cols = ['#c8382b', '#d2463a', '#bb2f25'];
    for (i = 0; i < 6; i++) P.push({ a: base[i] + (r() - 0.5) * 22, ca: -90 + (i - 2.5) * 5 + (r() - 0.5) * 4, len: 0.88 + r() * 0.26, hw: 5 + r() * 2.2, wp: r() * 6.28, wa: 2 + r() * 2.2, d: 0.04 + i * 0.055 + r() * 0.05, col: cols[i % 3] });
    for (i = 0; i < 7; i++) S.push({ sp: -72 + i * 24 + (r() - 0.5) * 8, len: 1.12 + r() * 0.4, d: 0.46 + i * 0.03 });
    return { P: P, S: S };
  }
  function mk(name, attrs, parent) {
    var e = D.createElementNS(NS, name), k;
    for (k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function makeLily(svg) {
    if (svg.getAttribute('data-ready')) return null;
    svg.setAttribute('data-ready', '1');
    var m = lilyModel(+svg.getAttribute('data-lily') || 1), fade = svg.hasAttribute('data-fade');
    var g = mk('g', {}, svg);
    var stem = mk('path', { d: 'M200 398C195 330 207 262 200 192', fill: 'none', stroke: fade ? 'url(#stemfade)' : '#3f4a3c', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': 215, 'stroke-dashoffset': 215 }, g);
    var fo = mk('g', {}, g), pf = [], pm = [], ps = [], pa = [];
    m.P.forEach(function (p) {
      pf.push(mk('path', { fill: p.col, 'fill-opacity': 0.84, stroke: '#7a1810', 'stroke-opacity': 0.6, 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, fo));
      pm.push(mk('path', { fill: 'none', stroke: '#7a1810', 'stroke-opacity': 0.5, 'stroke-width': 0.7, 'stroke-linecap': 'round' }, fo));
    });
    mk('ellipse', { cx: CX, cy: CY, rx: 7, ry: 5, fill: '#5a1d14', 'fill-opacity': 0.8 }, fo);
    m.S.forEach(function () {
      ps.push(mk('path', { fill: 'none', stroke: '#a8261c', 'stroke-width': 1.3, 'stroke-linecap': 'round', opacity: 0 }, fo));
      pa.push(mk('ellipse', { rx: 3.4, ry: 1.8, fill: '#4d1511', opacity: 0 }, fo));
    });
    function render(t) {
      stem.style.strokeDashoffset = (215 * (1 - ez(t / 0.24))).toFixed(1);
      fo.style.opacity = cl(t / 0.12).toFixed(2);
      m.P.forEach(function (p, i) {
        var e = ez((t - p.d) / 0.62), psi0 = lp(p.ca, p.a, e), dd = (((-90 - psi0) % 360) + 360) % 360;
        if (dd > 180) dd -= 360;
        var c = centre(psi0, dd * 0.62 * Math.pow(e, 1.5), UL * p.len * lp(0.36, 1, e), 16, p.wa * e, p.wp, 1.7);
        pf[i].setAttribute('d', ribbon(c, p.hw * lp(0.5, 1, e), p.wp));
        pm[i].setAttribute('d', smooth(c, false));
      });
      m.S.forEach(function (s, i) {
        var e = ez((t - s.d) / 0.36);
        if (e < 0.02) { ps[i].setAttribute('opacity', 0); pa[i].setAttribute('opacity', 0); return; }
        var psi0 = -90 + s.sp * lp(0.15, 1, e), c = centre(psi0, -(s.sp >= 0 ? 1 : -1) * 58 * e, UL * s.len * e, 14, 0, 0, 1.5), q = c[c.length - 1];
        ps[i].setAttribute('d', smooth(c, false)); ps[i].setAttribute('opacity', 0.9);
        pa[i].setAttribute('transform', 'translate(' + f1(q[0]) + ' ' + f1(q[1]) + ') rotate(' + f1(q[2] * 180 / Math.PI) + ')');
        pa[i].setAttribute('opacity', cl((e - 0.8) / 0.2).toFixed(2));
      });
    }
    return { render: render };
  }
  function runLily(L, dur, delay) {
    var start = performance.now() + delay;
    (function step(now) {
      var t = (now - start) / dur;
      if (t < 1) { L.render(cl(t)); requestAnimationFrame(step); } else L.render(1);
    })(performance.now());
  }
  function initLilies() {
    var items = $$('[data-lily]').map(function (s) { var L = makeLily(s); return L ? { s: s, L: L } : null; }).filter(Boolean);
    items.forEach(function (o) { o.L.render(0); });
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) { items.forEach(function (o) { o.L.render(1); }); return; }
    var rest = [];
    items.forEach(function (o) {
      if (o.s.hasAttribute('data-auto')) runLily(o.L, +o.s.getAttribute('data-dur') || 3000, +o.s.getAttribute('data-delay') || 0); else rest.push(o);
    });
    if (!('IntersectionObserver' in window)) { rest.forEach(function (o) { o.L.render(1); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        rest.forEach(function (o) { if (o.s === e.target) runLily(o.L, 6000, 0); });
        io.unobserve(e.target);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -22% 0px' });
    rest.forEach(function (o) { io.observe(o.s); });
  }

  /* ---------- Arranque ---------- */
  function boot() {
    safe(mountNav, 'mountNav'); safe(mountFacts, 'mountFacts'); safe(mountMarquee, 'mountMarquee');
    safe(mountProducts, 'mountProducts'); safe(mountSteps, 'mountSteps'); safe(mountScroll, 'mountScroll');
    safe(mountGuide, 'mountGuide'); safe(mountGallery, 'mountGallery'); safe(bind, 'bind');
    safe(initLilies, 'lilies'); safe(initSplash, 'splash'); safe(initNav, 'nav'); safe(initHS, 'hscroll'); safe(initEmaki, 'emaki');
    safe(initParallax, 'parallax'); safe(initDots, 'dots'); safe(initCursor, 'cursor'); safe(initForm, 'form');
    setTimeout(revealAll, 12000);   // red de seguridad: nada se queda invisible
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})();
