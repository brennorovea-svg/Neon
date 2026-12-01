/* Teste GSAP: 5 variações de movimento no site da Neon Scripts (2026-12-01).
   Páginas em /teste/gsap/1/ a /5/, com noindex. Nada aqui é carregado pelo site publicado.
   Linguagem única: easing "neon" = cubic-bezier(.22,1,.36,1), só transform e opacity,
   prefers-reduced-motion desliga tudo (o site fica como é hoje). */
(function () {
  var V = +document.currentScript.dataset.v;
  var root = document.documentElement;
  root.classList.add('gs' + V);
  gsap.registerPlugin(CustomEase, SplitText, ScrollTrigger, Flip, Draggable);
  CustomEase.create('neon', 'M0,0 C0.22,1 0.36,1 1,1');
  gsap.defaults({ ease: 'neon' });
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PC = matchMedia('(min-width: 821px)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function acesa(fn) { if (root.classList.contains('pre')) document.addEventListener('ns:acesa', fn, { once: true }); else fn(); }
  function fontes(fn) { (document.fonts ? document.fonts.ready : Promise.resolve()).then(fn); }

  var NOMES = ['', 'Abertura em sequência', 'Título que acende letra a letra', 'Rolar para acender', 'Luz que segue o serviço', 'Puxa a cordinha'];
  var PLUGIN = ['', 'Timeline + SplitText', 'SplitText', 'ScrollTrigger + SplitText', 'Flip', 'Draggable'];
  var replay = null;
  var SUF = window.GS_SUF || '';

  /* ---------- barra de navegação entre as variações (só no teste) ---------- */
  function barra() {
    var b = document.createElement('div');
    b.className = 'gs-barra';
    b.innerHTML = '<a href="../' + SUF + '" title="Todas as variações">GSAP</a>' +
      '<a href="../' + (V === 1 ? 5 : V - 1) + '/' + SUF + '" aria-label="Variação anterior">‹</a>' +
      '<span><b>' + V + '/5</b> ' + NOMES[V] + ' <i>' + PLUGIN[V] + '</i></span>' +
      '<a href="../' + (V === 5 ? 1 : V + 1) + '/' + SUF + '" aria-label="Próxima variação">›</a>' +
      '<button type="button" hidden>De novo</button>';
    document.body.appendChild(b);
    var btn = $('button', b);
    if (V === 1 || V === 2) { btn.hidden = false; btn.onclick = function () { if (replay) replay(); }; }
    if (V === 5) { btn.hidden = false; btn.onclick = function () { location.reload(); }; }
    if (V === 3) { btn.hidden = false; btn.textContent = 'Topo'; btn.onclick = function () { scrollTo({ top: 0, behavior: 'smooth' }); }; }
  }

  /* ---------- 1. Abertura em sequência: o site liga em ordem, como disjuntores ---------- */
  function v1() {
    if (RM) return;
    var hero = $('#hero');
    var links = $('nav .links', hero), eb = $('.eyebrow', hero), h1 = $('h1', hero), lead = $('.lead', hero), ctas = $$('.ctas .btn', hero);
    var cards = $$('#servicos .card'), head = $$('#servicos .plat-head > *');
    gsap.set([links, eb, h1, lead].concat(ctas, cards, head), { autoAlpha: 0 });
    function monta() {
      /* a máscara corta o brilho de "placa acesa": desfaz a divisão no fim */
      var sh = SplitText.create(h1, { type: 'words', mask: 'words' });
      var sl = SplitText.create(lead, { type: 'lines', mask: 'lines' });
      var tl = gsap.timeline({ paused: true, onComplete: function () { sh.revert(); sl.revert(); } });
      tl.set([h1, lead], { autoAlpha: 1 })
        .fromTo(links, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: .5 }, .1)
        .fromTo(eb, { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: .5 }, .25)
        .from(sh.words, { yPercent: 110, duration: .72, stagger: .06 }, .35)
        .from(sl.lines, { yPercent: 105, duration: .6, stagger: .07 }, '-=.35')
        .fromTo(ctas, { autoAlpha: 0, y: 14, scale: .96 }, { autoAlpha: 1, y: 0, scale: 1, duration: .5, stagger: .07 }, '-=.3')
        .fromTo(head, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .6, stagger: .07 }, '-=.1')
        .fromTo(cards, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .6, stagger: .07 }, '-=.45')
        .from($$('#servicos .card .line'), { autoAlpha: 0, duration: .4, stagger: .07, ease: 'steps(3)' }, '-=.4');
      return tl;
    }
    fontes(function () {
      var tl = monta();
      replay = function () { if (tl.isActive()) return; tl.kill(); tl = monta(); tl.play(); };
      acesa(function () { tl.play(); });
    });
  }

  /* ---------- 2. Título que acende letra a letra, como tubos ligando ---------- */
  function flick(chars, opt) {
    return gsap.to(chars, Object.assign({ keyframes: { opacity: [.12, 1, .25, 1, .6, 1], easeEach: 'none' }, duration: .42, ease: 'none' }, opt));
  }
  function v2() {
    if (RM) return;
    var h1 = $('#hero h1'), h2 = $('#servicos h2');
    fontes(function () {
      var s1 = SplitText.create(h1, { type: 'words,chars' });
      var s2 = h2 ? SplitText.create(h2, { type: 'words,chars' }) : null;
      gsap.set(s1.chars, { opacity: .12 });
      if (s2) gsap.set(s2.chars, { opacity: .12 });
      var tl = gsap.timeline({ paused: true });
      tl.add(flick(s1.chars, { stagger: { each: .028, from: 'random' } }), .3);
      var pa = $$('.acende', h1).map(function (a) { return $$('div', a); }).reduce(function (x, y) { return x.concat(y); }, []);
      if (pa.length) tl.add(flick(pa, { duration: .52 }), '+=.1');
      if (s2) tl.add(flick(s2.chars, { stagger: { each: .018, from: 'random' } }), '-=.6');
      replay = function () { gsap.set(s1.chars, { opacity: .12 }); if (s2) gsap.set(s2.chars, { opacity: .12 }); tl.restart(); };
      acesa(function () { tl.play(); });
      /* passar o mouse numa palavra faz ela piscar uma vez */
      s1.words.concat(s2 ? s2.words : []).forEach(function (w) {
        var t = null;
        w.addEventListener('mouseenter', function () { if (tl.isActive() || (t && t.isActive())) return; t = flick($$('div', w), { stagger: .02, duration: .36 }); });
      });
    });
  }

  /* ---------- 3. Rolar para acender (Quem somos) ---------- */
  function v3() {
    var q = $('#quem'); if (!q || RM) return;
    var traj = $('.trajeto', q);
    var tubo = document.createElement('span'); tubo.className = 'gs-tubo'; traj.appendChild(tubo);
    $$('.est i', traj).forEach(function (i) { var o = document.createElement('b'); o.className = 'gs-on'; i.appendChild(o); });
    fontes(function () {
      var ps = $$('.quem-txt > p', q);
      var sp = SplitText.create(ps, { type: 'words' });
      var mm = gsap.matchMedia();
      mm.add({ pc: '(min-width: 821px)', cel: '(max-width: 820px)' }, function (ctx) {
        var pc = ctx.conditions.pc;
        var cabe = q.offsetHeight <= innerHeight;
        var tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: pc
            ? { trigger: q, start: cabe ? 'top top' : 'bottom bottom', end: '+=140%', pin: true, scrub: .6, anticipatePin: 1 }
            : { trigger: $('.quem-txt', q), start: 'top 70%', end: 'bottom 75%', scrub: .6 }
        });
        tl.fromTo(sp.words, { opacity: .14 }, { opacity: 1, stagger: .05, duration: .3 }, 0)
          .fromTo(tubo, { scaleX: pc ? 0 : 1, scaleY: pc ? 1 : 0 }, { scaleX: 1, scaleY: 1, duration: sp.words.length * .05 * .55 }, sp.words.length * .05 * .25);
        $$('.gs-on', traj).forEach(function (o, k) {
          tl.fromTo(o, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .25, ease: 'neon' }, sp.words.length * .05 * (.25 + k * .55 / 4));
        });
        var foto = $('.quem-foto img', q);
        if (foto && pc) tl.fromTo(foto, { scale: 1.14 }, { scale: 1, duration: tl.duration() }, 0);
      });
    });
  }

  /* ---------- 4. Luz que segue o serviço (Flip) ---------- */
  function v4() {
    var grid = $('#servicos .grid'); if (!grid) return;
    var cards = $$('.card', grid);
    var luz = document.createElement('span'); luz.className = 'gs-luz'; luz.setAttribute('aria-hidden', 'true');
    var atual = null;
    function vai(card, rapido) {
      if (card === atual) return;
      var st = Flip.getState(luz);
      if (atual) atual.classList.remove('ativo');
      card.appendChild(luz); card.classList.add('ativo'); grid.classList.add('foco'); atual = card;
      if (!RM && !rapido) Flip.from(st, { duration: .5, ease: 'neon', scale: true });
    }
    acesa(function () {
      vai(cards[0], true);
      if (!RM) gsap.fromTo(luz, { opacity: 0, scaleX: .2 }, { opacity: 1, scaleX: 1, duration: .6, delay: PC ? 1.6 : .2 });
      if (PC) {
        cards.forEach(function (c) {
          c.addEventListener('mouseenter', function () { vai(c); });
          c.addEventListener('focus', function () { vai(c); });
        });
      } else {
        cards.forEach(function (c) {
          ScrollTrigger.create({ trigger: c, start: 'top 60%', end: 'bottom 60%', onToggle: function (s) { if (s.isActive) vai(c); } });
        });
      }
    });
  }

  /* ---------- 5. Puxa a cordinha: a entrada acende puxando (Draggable) ---------- */
  function v5() {
    var pre = $('#pre');
    if (!pre || !root.classList.contains('pre')) {
      var aviso = $('.gs-barra span'); if (aviso) aviso.insertAdjacentHTML('beforeend', ' <i>(só no computador, onde existe a entrada)</i>');
      return;
    }
    var cap = $('.pre-cap b', pre); if (cap) cap.textContent = 'Puxa a cordinha.';
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'gs-fio'); svg.setAttribute('aria-hidden', 'true');
    var fio = document.createElementNS('http://www.w3.org/2000/svg', 'line'); svg.appendChild(fio); pre.appendChild(svg);
    var pu = document.createElement('button'); pu.type = 'button'; pu.className = 'gs-puxa'; pu.setAttribute('aria-label', 'Puxar a cordinha e acender a placa');
    pu.innerHTML = '<i></i>'; pre.appendChild(pu);
    var ax, ay, LIM = 90, foi = false;
    function base() {
      var pl = $('.pre-pl', pre).getBoundingClientRect();
      ax = Math.round(pl.right + Math.max(60, pl.width * .45)); ay = Math.round(pl.top + pl.height * .42);
      gsap.set(pu, { left: ax - 14, top: ay - 22 });
      linha();
    }
    function linha() {
      var x = gsap.getProperty(pu, 'x'), y = gsap.getProperty(pu, 'y');
      fio.setAttribute('x1', ax); fio.setAttribute('y1', 0); fio.setAttribute('x2', ax + x); fio.setAttribute('y2', ay - 22 + y);
      pu.classList.toggle('quase', y > LIM * .7);
    }
    function volta() { gsap.to(pu, { x: 0, y: 0, duration: RM ? 0 : 1.2, ease: 'elastic.out(1,0.32)', onUpdate: linha }); }
    function acende() { if (foi) return; foi = true; pu.classList.add('on'); svg.classList.add('on'); $('#preKey').click(); }
    base(); addEventListener('resize', base);
    Draggable.create(pu, {
      type: 'x,y', bounds: { minX: -70, maxX: 70, minY: -6, maxY: LIM + 50 },
      onDrag: linha, onThrowUpdate: linha,
      onRelease: function () { if (this.y > LIM) acende(); volta(); },
      onClick: function () { gsap.timeline({ onUpdate: linha }).to(pu, { y: LIM + 20, duration: .22 }).call(acende).add(volta); }
    });
    /* um puxão sozinho depois de 2,5s, uma vez, para mostrar que mexe */
    if (!RM) gsap.timeline({ delay: 2.5, onUpdate: linha }).to(pu, { y: 26, duration: .3 }).to(pu, { y: 0, duration: 1, ease: 'elastic.out(1,0.3)' });
  }

  barra();
  [null, v1, v2, v3, v4, v5][V]();
})();
