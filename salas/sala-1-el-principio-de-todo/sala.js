/* SALA 1 · EL PRINCIPIO DE TODO */
(function () {
  var C = window.SALA1, abiertas = {};
  Museo.iniciarSala({ numero: 1, romano: 'I', titulo: 'El principio de todo', musica: C.musica });
  var hab = document.getElementById('habitacion');
  Museo.escenario(hab, 1600, 900);

  /* Primera foto */
  var pf = C.primeraFoto;
  var img = document.getElementById('imgPrimera');
  img.src = pf.foto; img.onerror = function () { img.onerror = null; img.src = Museo.FOTO_RESPALDO; };
  document.getElementById('fechaPrimera').textContent = pf.fecha;
  document.getElementById('tituloPrimera').textContent = pf.titulo;
  document.getElementById('primeraFoto').onclick = function () {
    Museo.modal({ titulo: pf.titulo, clase: 'foto-grande', html: '<div style="text-align:center"><span class="fecha-chip">' + Museo.esc(pf.fecha) + '</span></div>' +
      Museo.img(pf.foto, pf.titulo) + Museo.parrafos(pf.historia) });
  };

  /* Libro: cómo comenzó */
  document.getElementById('libro').onclick = function () {
    var i = 0, m = Museo.modal({ titulo: 'Cómo comenzó nuestra historia', clase: 'libro-modal', html: '<div id="pagLibro"></div>' });
    function pintar() {
      var p = C.comoComenzo[i];
      m.cuerpo.innerHTML = '<div class="pagina-libro"><h3>' + Museo.esc(p.titulo) + '</h3>' + Museo.parrafos(p.texto) + '</div>' +
        '<div class="nav-libro"><button ' + (i ? '' : 'disabled') + ' data-d="-1">← Anterior</button><span>' + (i + 1) + ' / ' + C.comoComenzo.length +
        '</span><button ' + (i < C.comoComenzo.length - 1 ? '' : 'disabled') + ' data-d="1">Siguiente →</button></div>';
      m.cuerpo.querySelectorAll('button').forEach(function (b) { b.onclick = function () { i += +b.dataset.d; Museo.sonido('click'); pintar(); }; });
    }
    pintar();
  };

  /* Objetos con mensajes */
  var cont = document.getElementById('objetos');
  C.objetos.forEach(function (o) {
    var b = document.createElement('button');
    b.className = 'objeto'; b.textContent = o.icono; b.title = o.nombre;
    b.onclick = function () {
      b.classList.add('visto'); Museo.sonido('brillo');
      var r = b.getBoundingClientRect(); Museo.corazones(10, { x: r.left + r.width / 2, y: r.top });
      Museo.modal({ titulo: o.nombre, html: '<div style="text-align:center;font-size:70px">' + o.icono + '</div><p style="text-align:center;font-style:italic;font-size:1.4rem">“' + Museo.esc(o.mensaje) + '”</p>' });
    };
    cont.appendChild(b);
  });

  /* Fotos flotantes */
  var posiciones = [[90, 60, -6], [360, 100, 5], [1080, 90, -4], [1420, 70, 7], [1000, 330, 4], [1400, 360, -5]];
  var fl = document.getElementById('flotantes');
  C.fotosFlotantes.forEach(function (f, i) {
    var p = posiciones[i % posiciones.length];
    var d = document.createElement('div');
    d.className = 'polaroid';
    d.style.left = p[0] + 30 + 'px'; d.style.top = p[1] + 30 + 'px';
    d.style.setProperty('--r', p[2] + 'deg'); d.style.animationDelay = (-i * 1.3) + 's';
    d.innerHTML = Museo.img(f.foto, f.texto);
    d.onclick = function () { Museo.modal({ clase: 'foto-grande', html: Museo.img(f.foto, f.texto) + '<p style="text-align:center;font-style:italic">' + Museo.esc(f.texto) + '</p>' }); };
    fl.appendChild(d);
  });

  /* Línea del tiempo con cápsulas */
  var nodos = document.getElementById('nodos');
  function contador() {
    var n = Object.keys(abiertas).length;
    document.getElementById('contadorCapsulas').textContent = 'Cápsulas abiertas ' + n + ' / ' + C.lineaDelTiempo.length;
    if (n === C.lineaDelTiempo.length) Museo.completar(1, 'Abriste todas las cápsulas del tiempo');
  }
  C.lineaDelTiempo.forEach(function (e, i) {
    var b = document.createElement('button');
    b.className = 'nodo';
    b.innerHTML = '<i class="punto"></i><b>' + Museo.esc(e.fecha) + '</b><span>' + Museo.esc(e.titulo) + '</span>';
    b.onclick = function () {
      abiertas[i] = true; b.classList.add('abierto'); contador();
      var html = '<div class="capsula-anim"><i></i><i></i></div><div style="text-align:center"><span class="fecha-chip">' + Museo.esc(e.fecha) + '</span></div>' +
        Museo.parrafos(e.texto);
      if (e.fotos && e.fotos.length) html += '<div class="capsula-fotos">' + e.fotos.map(function (f) { return Museo.img(f, e.titulo); }).join('') + '</div>';
      if (e.video) html += '<video src="' + Museo.esc(e.video) + '" controls playsinline preload="metadata"></video>';
      if (e.audio) html += '<p style="text-align:center;margin-bottom:4px">🎧 Escucha esto:</p><audio src="' + Museo.esc(e.audio) + '" controls></audio>';
      var m = Museo.modal({ titulo: e.titulo, clase: 'capsula-modal', html: html, alCerrar: function () { Museo.pausarAmbiente(false); } });
      m.querySelectorAll('video,audio').forEach(function (med) { med.addEventListener('play', function () { Museo.pausarAmbiente(true); }); });
      m.querySelectorAll('.capsula-fotos img').forEach(function (im) {
        im.onclick = function () { Museo.modal({ clase: 'foto-grande', html: '<img src="' + im.src + '">' }); };
      });
      Museo.corazones(16);
    };
    nodos.appendChild(b);
  });
  contador();

  /* Guirnalda de luces */
  var g = document.getElementById('guirnalda'), svg = '<path d="M0 30 Q 200 130 400 40 T 800 50 T 1200 40 T 1600 40" fill="none" stroke="#3a2418" stroke-width="3"/>';
  var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M0 30 Q 200 130 400 40 T 800 50 T 1200 40 T 1600 40'); g.appendChild(path);
  var L = path.getTotalLength(), bombillas = '';
  for (var k = 0; k < 34; k++) {
    var pt = path.getPointAtLength(L * k / 33);
    var col = ['#ffd27a', '#ff9ec0', '#fff3c4'][k % 3];
    bombillas += '<circle cx="' + pt.x + '" cy="' + (pt.y + 10) + '" r="16" fill="' + col + '" opacity=".25"/><circle cx="' + pt.x + '" cy="' + (pt.y + 10) + '" r="7" fill="' + col + '"/>';
  }
  g.innerHTML = svg + bombillas;

  /* Luces bokeh */
  var cv = document.getElementById('bokeh'), x = cv.getContext('2d'), ps = [];
  var spr = document.createElement('canvas'); spr.width = spr.height = 64;
  var sx = spr.getContext('2d'), sg = sx.createRadialGradient(32, 32, 0, 32, 32, 32);
  sg.addColorStop(0, 'rgba(255,215,150,.35)'); sg.addColorStop(1, 'rgba(255,180,150,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 64, 64);
  for (var j = 0; j < 22; j++) ps.push({ x: Math.random() * 1600, y: Math.random() * 900, r: 6 + Math.random() * 28, v: 4 + Math.random() * 10, f: Math.random() * 6 });
  (function dibujar(t) {
    x.clearRect(0, 0, 1600, 900);
    ps.forEach(function (p) {
      p.y -= p.v / 60; if (p.y < -40) p.y = 940;
      x.globalAlpha = 0.5 + 0.5 * Math.sin(t / 900 + p.f);
      x.drawImage(spr, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    });
    x.globalAlpha = 1;
    requestAnimationFrame(dibujar);
  })(0);

  /* Paralaje con el mouse */
  var capas = document.querySelectorAll('.capa');
  addEventListener('pointermove', function (e) {
    var dx = (e.clientX / innerWidth - 0.5), dy = (e.clientY / innerHeight - 0.5);
    capas.forEach(function (c) { var p = +c.dataset.prof; c.style.transform = 'translate(' + (-dx * p) + 'px,' + (-dy * p) + 'px)'; });
  });
})();
