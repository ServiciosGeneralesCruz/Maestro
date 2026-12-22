(function () {
  var $ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // Filtros de la galería
  var fil = document.querySelector('.fil'), fotos = $('.gal a');
  if (fil) {
    fil.hidden = false;
    fil.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      $('.fil button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      fotos.forEach(function (a) { a.hidden = !!b.dataset.f && a.dataset.c !== b.dataset.f; });
    });
  }

  // Visor de fotos (sin JavaScript, el enlace abre la foto directamente)
  if (fotos.length && window.HTMLDialogElement) {
    var v = document.createElement('dialog'), i = 0, lista = [], x0 = null;
    v.className = 'visor';
    v.setAttribute('aria-label', 'Foto ampliada');
    v.innerHTML = '<div><span aria-live="polite"></span><button type="button" data-a="0">Cerrar</button></div><img alt=""><div><button type="button" data-a="-1">Anterior</button><button type="button" data-a="1">Siguiente</button></div>';
    document.body.appendChild(v);
    var ver = function (n) {
      i = (n + lista.length) % lista.length;
      v.querySelector('img').src = lista[i].href;
      v.querySelector('img').alt = lista[i].dataset.d;
      v.querySelector('span').textContent = lista[i].dataset.d;
    };
    fotos.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        lista = fotos.filter(function (f) { return f.offsetParent !== null; });
        ver(lista.indexOf(a));
        v.showModal();
      });
    });
    v.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.a === '0') v.close(); else ver(i + Number(b.dataset.a));
    });
    v.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') ver(i - 1);
      if (e.key === 'ArrowRight') ver(i + 1);
    });
    v.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    v.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 50) ver(i + (d < 0 ? 1 : -1));
      x0 = null;
    });
    v.addEventListener('close', function () { lista[i].focus(); });
  }

  // Formulario: arma el mensaje de WhatsApp
  var f = document.getElementById('cotiza');
  if (f) f.addEventListener('submit', function () {
    var s = f.querySelector('#s').value, d = f.querySelector('#d').value.trim(), m = f.querySelector('#m').value.trim();
    f.elements.text.value = 'Hola, maestro Carlos. Quiero cotizar un trabajo.' +
      (s ? '\nTrabajo: ' + s : '') + (d ? '\nDistrito: ' + d : '') + (m ? '\nDetalle: ' + m : '');
  });

  // El mapa de Google se carga solo si lo piden
  var mapa = document.querySelector('.mapa');
  if (mapa) mapa.querySelector('a').addEventListener('click', function (e) {
    e.preventDefault();
    var m = document.createElement('iframe');
    m.src = mapa.dataset.src.replace(/&amp;/g, '&');
    m.title = 'Mapa de ubicación';
    m.allowFullscreen = true;
    mapa.replaceChildren(m);
  });
})();
