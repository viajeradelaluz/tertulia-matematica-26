// Red neuronal decorativa del encabezado (como en el afiche)
(function () {
  var svg = document.getElementById('net');
  if (!svg) return;
  var ns = 'http://www.w3.org/2000/svg';
  var layers = [5, 7, 8, 7, 5], xs = [30, 110, 200, 290, 370], pts = [];
  layers.forEach(function (n, i) {
    var col = [];
    for (var j = 0; j < n; j++) col.push([xs[i], 150 + (j - (n - 1) / 2) * 34]);
    pts.push(col);
  });
  function el(name, attrs) {
    var e = document.createElementNS(ns, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    svg.appendChild(e);
  }
  for (var i = 0; i < pts.length - 1; i++)
    pts[i].forEach(function (a) {
      pts[i + 1].forEach(function (b) {
        el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: '#4fd8c4', 'stroke-opacity': .22, 'stroke-width': .7 });
      });
    });
  pts.forEach(function (col) {
    col.forEach(function (p) { el('circle', { cx: p[0], cy: p[1], r: 5, fill: '#4fd8c4' }); });
  });
})();

// Filtro por tema: cada tarjeta declara sus temas en data-temas
(function () {
  var buttons = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.card');
  var days = document.querySelectorAll('.day');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var tema = b.dataset.tema;
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      cards.forEach(function (c) {
        var temas = (c.dataset.temas || '').split(' ');
        c.hidden = tema !== 'todas' && temas.indexOf(tema) === -1;
      });
      days.forEach(function (d) {
        d.hidden = !d.querySelector('.card:not([hidden])');
      });
    });
  });
})();

// Panel de temas: cuenta las charlas de cada tema y, al hacer clic, aplica ese filtro
(function () {
  var cards = document.querySelectorAll('.card');
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var tema = el.dataset.count, n = 0;
    cards.forEach(function (c) { if ((c.dataset.temas || '').split(' ').indexOf(tema) !== -1) n++; });
    el.textContent = n + (n === 1 ? ' charla' : ' charlas');
  });
  document.querySelectorAll('.topic').forEach(function (a) {
    a.addEventListener('click', function () {
      var btn = document.querySelector('.filter[data-tema="' + a.dataset.tema + '"]');
      if (btn) btn.click();
    });
  });
})();

// Evita palabras huérfanas: une las dos últimas palabras de cada texto con un espacio
// de no separación. Funciona en cualquier navegador, aunque no soporte text-wrap.
(function () {
  var sel = '.subtitle, .lead, .about p, .desc, .note, .title, .credits p, figcaption, .topic .txt';
  document.querySelectorAll(sel).forEach(function (el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    var last = null, n;
    while ((n = walker.nextNode())) if (n.nodeValue.trim()) last = n;
    if (!last) return;
    last.nodeValue = last.nodeValue.replace(/\s+(\S+\s*)$/, ' $1');
  });
})();
