// Idioma: español o inglés según el navegador; el botón lo cambia y se recuerda.
(function () {
  var guardado = null;
  try { guardado = localStorage.getItem('idioma'); } catch (e) {}
  var nav = (navigator.language || 'es').toLowerCase();
  poner(guardado || (nav.indexOf('es') === 0 ? 'es' : 'en'));
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-poner]');
    if (!b) return;
    poner(b.getAttribute('data-poner'));
    try { localStorage.setItem('idioma', b.getAttribute('data-poner')); } catch (e2) {}
  });
  function poner(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-poner]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-poner') === l));
    });
    var t = document.querySelector('meta[name="titulo-' + l + '"]');
    if (t) document.title = t.content;
  }
})();
