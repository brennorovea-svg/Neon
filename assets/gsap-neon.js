/* Movimento com GSAP (Brenno, 2026-12-01, escolhido no teste de 5 variações).
   - Home: o título do hero e o título de Serviços acendem letra a letra, como tubos ligando
     (SplitText); passar o mouse numa palavra faz ela piscar uma vez.
   - Quem somos: a linha da trajetória se desenha e cada empresa liga conforme a rolagem
     (ScrollTrigger). O texto não muda.
   Linguagem única: easing cubic-bezier(.22,1,.36,1), só transform e opacity.
   html.gsn é posto no <head> (sem reduzir movimento); se o GSAP não carregar, o <head> tira
   a classe e fica o movimento de CSS de antes. */
(function () {
  var root = document.documentElement;
  if (!window.gsap || !root.classList.contains('gsn')) return;
  gsap.registerPlugin(CustomEase, SplitText, ScrollTrigger);
  CustomEase.create('neon', 'M0,0 C0.22,1 0.36,1 1,1');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function acesa(fn) { if (root.classList.contains('pre')) document.addEventListener('ns:acesa', fn, { once: true }); else fn(); }
  function fontes(fn) { (document.fonts ? document.fonts.ready : Promise.resolve()).then(fn); }

  /* pisca como tubo ligando: apagado, acende, falha, acende */
  function pisca(alvo, opt) {
    return gsap.to(alvo, Object.assign({ keyframes: { opacity: [.12, 1, .25, 1, .6, 1], easeEach: 'none' }, duration: .42, ease: 'none' }, opt));
  }

  /* ---------- Home: títulos acendem letra a letra ---------- */
  var h1 = $('#hero h1');
  if (h1 && $('#servicos')) {
    var h2 = $('#servicos h2');
    (function () {
      var s1 = SplitText.create(h1, { type: 'words,chars' });
      var s2 = h2 ? SplitText.create(h2, { type: 'words,chars' }) : null;
      gsap.set(s1.chars, { opacity: .12 });
      if (s2) gsap.set(s2.chars, { opacity: .12 });
      root.classList.add('gsn-ok');
      var tl = gsap.timeline({ paused: true });
      tl.add(pisca(s1.chars, { stagger: { each: .028, from: 'random' } }), .3);
      var placa = $$('.acende div', h1);
      if (placa.length) tl.add(pisca(placa, { duration: .52 }), '+=.1');
      if (s2) tl.add(pisca(s2.chars, { stagger: { each: .018, from: 'random' } }), '-=.6');
      acesa(function () { tl.play(); });
      if (matchMedia('(hover: hover)').matches) {
        s1.words.concat(s2 ? s2.words : []).forEach(function (w) {
          var t = null;
          w.addEventListener('mouseenter', function () {
            if (tl.isActive() || (t && t.isActive())) return;
            t = pisca($$('div', w), { stagger: .02, duration: .36 });
          });
        });
      }
    })();
  }

  /* ---------- Quem somos: trajetória acende com a rolagem ---------- */
  var traj = $('#quem .trajeto');
  if (traj) {
    var tubo = document.createElement('span'); tubo.className = 'gsn-tubo'; tubo.setAttribute('aria-hidden', 'true'); traj.appendChild(tubo);
    var luzes = $$('.est i', traj).map(function (i) { var o = document.createElement('b'); o.className = 'gsn-on'; i.appendChild(o); return o; });
    root.classList.add('gsn-ok');
    var mm = gsap.matchMedia();
    mm.add({ pc: '(min-width: 821px)', cel: '(max-width: 820px)' }, function (ctx) {
      var pc = ctx.conditions.pc;
      var tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
      tl.fromTo(tubo, pc ? { scaleX: 0 } : { scaleY: 0 }, pc ? { scaleX: 1, duration: 1 } : { scaleY: 1, duration: 1 }, 0);
      luzes.forEach(function (o, k) { tl.fromTo(o, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .16, ease: 'neon' }, k / (luzes.length - 1) * .92); });
      var foto = pc && $('#quem .quem-foto img');
      if (foto) tl.fromTo(foto, { scale: 1.12 }, { scale: 1, duration: 1 }, 0);
      fontes(function () {
        ScrollTrigger.refresh();
        if (ScrollTrigger.maxScroll(window) < 40) {
          /* página sem rolagem: acende sozinha quando aparece */
          ScrollTrigger.create({ trigger: traj, start: 'top bottom', once: true, onEnter: function () { gsap.to(tl, { progress: 1, duration: 1.6, ease: 'neon' }); } });
        } else {
          ScrollTrigger.create({ trigger: traj, start: 'clamp(top 95%)', end: 'clamp(top 40%)', scrub: .6, animation: tl });
        }
      });
    });
  }
})();
