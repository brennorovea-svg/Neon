/* Movimento com GSAP (Brenno, 2026-12-01, escolhido no teste de 5 variações).
   - Home: o título do hero e o título de Serviços acendem letra a letra, como tubos ligando
     (SplitText); passar o mouse numa palavra faz ela piscar uma vez.
   Linguagem única: easing cubic-bezier(.22,1,.36,1), só transform e opacity.
   html.gsn é posto no <head> (sem reduzir movimento); se o GSAP não carregar, o <head> tira
   a classe e fica o movimento de CSS de antes. */
(function () {
  var root = document.documentElement;
  if (!window.gsap || !root.classList.contains('gsn')) return;
  gsap.registerPlugin(CustomEase, SplitText);
  CustomEase.create('neon', 'M0,0 C0.22,1 0.36,1 1,1');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function acesa(fn) { if (root.classList.contains('pre')) document.addEventListener('ns:acesa', fn, { once: true }); else fn(); }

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
})();
