/* SALA 4 · GALERÍA DE RECUERDOS — galería 3D caminable */
(function () {
  var C = window.SALA4;
  var A = 460, ALTO = 520, L = 2400;
  var vistas = {};
  Museo.iniciarSala({ numero: 4, romano: 'IV', titulo: 'Galería de recuerdos', musica: C.musica, volumen: 0.3 });

  var mundo = new Mundo3D({
    clase: 'galeria', inicio: { x: 0, z: -120, yaw: 0 }, ojo: 170, velocidad: 400,
    limites: { xMin: -A + 70, xMax: A - 70, zMin: -L + 140, zMax: -60 },
    solidos: [{ x1: -130, x2: 130, z1: -1260, z2: -1000 }, { x1: -200, x2: 200, z1: -560, z2: -500 }, { x1: -200, x2: 200, z1: -1820, z2: -1760 }]
  });
  Museo.cruceta();

  // Arquitectura
  mundo.superficie({ tipo: 'suelo', x: 0, y: 0, z: -L / 2, w: A * 2, h: L, clase: 'suelo', paso: 400 });
  mundo.superficie({ tipo: 'techo', x: 0, y: -ALTO, z: -L / 2, w: A * 2, h: L, clase: 'techo', paso: 480 });
  mundo.superficie({ tipo: 'paredX', x: -A, y: -ALTO / 2, z: -L / 2, w: L, h: ALTO, ry: 90, clase: 'pared', paso: 480 });
  mundo.superficie({ tipo: 'paredX', x: A, y: -ALTO / 2, z: -L / 2, w: L, h: ALTO, ry: -90, clase: 'pared', paso: 480 });
  mundo.plano({ x: 0, y: -ALTO / 2, z: -L, w: A * 2, h: ALTO, clase: 'pared fondo' });
  mundo.plano({ x: 0, y: -ALTO / 2, z: 0, w: A * 2, h: ALTO, ry: 180, clase: 'pared fondo' });
  for (var z = -350; z > -L; z -= 550) mundo.plano({ x: 0, y: -ALTO + 1, z: z, w: 300, h: 260, rx: -90, clase: 'claraboya' });
  mundo.plano({ x: 0, y: -ALTO + 70, z: -2, w: 700, h: 90, ry: 180, clase: 'titulo-sala3d', html: 'Galería de recuerdos' });

  // Bancos de museo
  [-530, -1790].forEach(function (bz) {
    mundo.plano({ x: 0, y: -45, z: bz, w: 380, h: 60, rx: 90, clase: 'banco' });
    mundo.plano({ x: 0, y: -22, z: bz + 30, w: 380, h: 45, clase: 'banco' });
    mundo.plano({ x: 0, y: -22, z: bz - 30, w: 380, h: 45, ry: 180, clase: 'banco' });
  });

  // Cuadros
  var Z = [-330, -720, -1110, -1500, -1890];
  C.cuadros.forEach(function (c, i) {
    var izq = i < 5, zc = Z[i % 5], x = izq ? -A + 2 : A - 2, ry = izq ? 90 : -90;
    var g = mundo.grupo(x, 0, zc, ry);
    var obra = mundo.plano({ padre: g, x: 0, y: -270, z: 2, w: 300, h: 230, clase: 'obra', html: Museo.img(c.foto, c.titulo) });
    mundo.plano({ padre: g, x: 0, y: -95, z: 2, w: 210, h: 62, clase: 'cartela', html: '<b>' + Museo.esc(c.titulo) + '</b><small>' + Museo.esc(c.fecha) + '</small>' });
    mundo.plano({ padre: g, x: 0, y: -300, z: 4, w: 360, h: 260, clase: 'haz' });
    mundo.plano({ padre: g, x: 0, y: -420, z: 20, w: 120, h: 16, clase: 'lampara-obra' });
    obra.onclick = function () { verObra(i); };
    c._el = obra;
  });

  // Carrusel giratorio en el centro
  var cz = -1130, gC = mundo.grupo(0, 0, cz);
  var lados = 4, ancho = 220;
  for (var k = 0; k < lados; k++) mundo.plano({ padre: gC, x: Math.sin(k * Math.PI / 2) * 110, y: -55, z: Math.cos(k * Math.PI / 2) * 110, ry: k * 90, w: ancho, h: 110, clase: 'pedestal' });
  mundo.plano({ padre: gC, y: -110, w: 220, h: 220, rx: 90, clase: 'pedestal-top' });
  var soporte = mundo.grupo(0, -260, 0, 0, gC);
  var anillo = document.createElement('div'); anillo.className = 'grupo3d anillo'; soporte.appendChild(anillo);
  var n = C.carrusel.length, R = 230;
  C.carrusel.forEach(function (f, i) {
    var a = i / n * 360;
    var p = mundo.plano({ padre: anillo, x: Math.sin(a * Math.PI / 180) * R, z: Math.cos(a * Math.PI / 180) * R, ry: a, w: 160, h: 120, clase: 'foto-carrusel', html: Museo.img(f.foto, f.texto) });
    p.onclick = function () { abrirCarrusel(i); };
  });
  [0, 90, 180, 270].forEach(function (a) {
    mundo.plano({ padre: gC, y: -140, x: Math.sin(a * Math.PI / 180) * 112, z: Math.cos(a * Math.PI / 180) * 112, ry: a, w: 220, h: 30, clase: 'letrero-carrusel', html: 'clic en una foto ✦' });
  });

  // Pantalla de videos al fondo
  var v0 = C.videos[0];
  var pant = mundo.plano({ x: 0, y: -270, z: -L + 4, w: 620, h: 350, clase: 'pantalla',
    html: (v0 ? '<video src="' + Museo.esc(v0.src) + '#t=1" muted playsinline preload="metadata"></video>' : '') + '<div class="play"><div><span>▶</span>Nuestros videos</div></div>' });
  pant.onclick = abrirVideos;

  /* ---------- Visor de obras ---------- */
  function verObra(i) {
    var mod = Museo.modal({ claseFondo: 'visor', html: '' });
    function pintar() {
      var c = C.cuadros[i]; marcar(i);
      mod.cuerpo.innerHTML = '<div class="visor-marco">' + Museo.img(c.foto, c.titulo) + '</div>' +
        '<div class="visor-info"><button class="flecha" data-d="-1">‹</button><div style="flex:1;text-align:center"><span class="fecha-chip">' + Museo.esc(c.fecha) +
        '</span><h3>' + Museo.esc(c.titulo) + '</h3><p>' + Museo.esc(c.historia) + '</p></div><button class="flecha" data-d="1">›</button></div>';
      mod.cuerpo.querySelectorAll('.flecha').forEach(function (b) {
        b.onclick = function () { i = (i + +b.dataset.d + C.cuadros.length) % C.cuadros.length; Museo.sonido('click'); pintar(); };
      });
      var im = mod.cuerpo.querySelector('.visor-marco img');
      im.onclick = function () { im.classList.toggle('ampliada'); };
    }
    pintar();
    function tecla(e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var b = mod.cuerpo.querySelector('.flecha[data-d="' + (e.key === 'ArrowRight' ? 1 : -1) + '"]'); if (b) b.click(); } }
    addEventListener('keydown', tecla);
    var cerrar = mod.cerrar; mod.cerrar = function () { removeEventListener('keydown', tecla); cerrar(); };
  }
  function marcar(i) {
    if (vistas[i]) return;
    vistas[i] = true; C.cuadros[i]._el.classList.add('vista'); contador();
  }
  function contador() {
    var v = Object.keys(vistas).length, t = C.cuadros.length;
    document.getElementById('contador').innerHTML = '🖼️ Obras contempladas: <b>' + v + ' / ' + t + '</b>';
    if (v === t) Museo.completar(4, 'Contemplaste toda nuestra galería');
  }
  contador();

  /* ---------- Carrusel interactivo ---------- */
  function abrirCarrusel(i) {
    var mod = Museo.modal({ titulo: 'Carrusel de momentos', html: '<div class="cf"></div><div class="cf-nav"><button class="flecha" data-d="-1">‹</button><span id="cfN"></span><button class="flecha" data-d="1">›</button></div>' });
    var cf = mod.cuerpo.querySelector('.cf');
    cf.innerHTML = C.carrusel.map(function (f) { return '<div class="cf-item">' + Museo.img(f.foto, f.texto) + '<p>' + Museo.esc(f.texto) + '</p></div>'; }).join('');
    var items = cf.querySelectorAll('.cf-item'), N = items.length;
    function pintar() {
      items.forEach(function (it, k) {
        var d = k - i; if (d > N / 2) d -= N; if (d < -N / 2) d += N;
        var ad = Math.abs(d);
        it.style.transform = 'translateX(' + d * 190 + 'px) translateZ(' + (-ad * 160) + 'px) rotateY(' + (-d * 35) + 'deg)';
        it.style.opacity = ad > 2 ? 0 : 1; it.style.zIndex = 10 - ad; it.style.filter = ad ? 'brightness(.55)' : 'none';
        it.classList.toggle('activo', ad === 0);
        it.onclick = function () { if (d) { i = k; pintar(); } };
      });
      mod.cuerpo.querySelector('#cfN').textContent = (i + 1) + ' / ' + N;
    }
    mod.cuerpo.querySelectorAll('.flecha').forEach(function (b) { b.onclick = function () { i = (i + +b.dataset.d + N) % N; Museo.sonido('click'); pintar(); }; });
    var x0 = null;
    cf.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    cf.addEventListener('pointerup', function (e) { if (x0 != null && Math.abs(e.clientX - x0) > 40) { i = (i + (e.clientX < x0 ? 1 : -1) + N) % N; pintar(); } x0 = null; });
    pintar();
  }

  /* ---------- Videos ---------- */
  function abrirVideos() {
    if (!C.videos.length) return;
    var mod = Museo.modal({ titulo: 'Nuestros videos', alCerrar: function () { Museo.pausarAmbiente(false); },
      html: '<video id="reproductor" controls playsinline></video><div class="lista-videos">' +
        C.videos.map(function (v, k) { return '<button data-k="' + k + '">▶ ' + Museo.esc(v.titulo) + '</button>'; }).join('') + '</div>' });
    var rep = mod.cuerpo.querySelector('#reproductor');
    rep.addEventListener('play', function () { Museo.pausarAmbiente(true); });
    function cargar(k) {
      rep.src = C.videos[k].src; rep.play().catch(function () {});
      mod.cuerpo.querySelectorAll('.lista-videos button').forEach(function (b) { b.classList.toggle('activo', +b.dataset.k === k); });
    }
    mod.cuerpo.querySelectorAll('.lista-videos button').forEach(function (b) { b.onclick = function () { cargar(+b.dataset.k); }; });
    cargar(0);
  }
  setTimeout(function () { var a = document.getElementById('ayuda'); if (a) a.style.opacity = 0; }, 12000);
})();
