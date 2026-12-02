/* Ninja / Super Ninja story blocks: scroll-reveal and gentle parallax (scoped to .lx-* blocks) */
(function () {
  var blocks = document.querySelectorAll('.lx-ninja, .lx-super-ninja');
  if (!blocks.length) return;
  var reveals = document.querySelectorAll('.lx-ninja .lx-reveal, .lx-super-ninja .lx-reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('lx-in'); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('lx-in'); }); }
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var px = [
    ['.lx-ninja .lx-hero-bg', .12, 1.04], ['.lx-ninja .lx-reality-bg', .08, 1.04], ['.lx-ninja .lx-ripple-bg', .08, 1.04], ['.lx-ninja .lx-mission-bg', .08, 1.04],
    ['.lx-super-ninja .lx-hero-bg', .12, 1.06], ['.lx-super-ninja .lx-mission-bg', .08, 1.06], ['.lx-super-ninja .lx-matter .lx-band-bg', .06, 1.06]
  ];
  var ticking = false;
  function tick() {
    ticking = false;
    px.forEach(function (c) {
      document.querySelectorAll(c[0]).forEach(function (el) {
        var r = el.getBoundingClientRect(); var mid = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.transform = 'scale(' + c[2] + ') translate3d(0,' + (-mid * c[1]).toFixed(1) + 'px,0)';
      });
    });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }, { passive: true });
  window.addEventListener('load', tick); tick();
})();
