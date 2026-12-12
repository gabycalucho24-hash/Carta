/* =========================================================
   PASILLO PRINCIPAL DEL MUSEO
   ========================================================= */
(function () {
  var V = window.VESTIBULO;
  var ANCHO = 380;          // mitad del ancho del pasillo
  var ALTO = 440;           // altura del techo
  var LARGO = 3850;         // largo del pasillo
  var Z_PUERTAS = [-450, -750, -1050, -1350, -1650, -1950, -2250, -2550, -2850, -3150, -3450];
  var mundo, puertas = [], entrando = false;

  document.getElementById('tituloMuseo').textContent = V.tituloMuseo;
  document.getElementById('subtituloMuseo').textContent = V.subtitulo;
  document.getElementById('textoPuerta').textContent = V.textoPuerta;
  document.title = V.tituloMuseo;

  var desde = parseInt((location.search.match(/desde=(\d+)/) || [])[1], 10);

  /* ---------------- ENTRADA ---------------- */
  polvoMagico();
  var portal = document.getElementById('portal');
  function abrirPortal() {
    if (portal.classList.contains('abierto')) return;
    Museo.sonido('tocar');
    setTimeout(function () { portal.classList.add('abierto'); Museo.sonido('brillo'); }, 900);
    setTimeout(function () { document.getElementById('entrada').classList.add('saliendo'); iniciarPasillo(); }, 2500);
    setTimeout(function () { document.getElementById('entrada').remove(); }, 4000);
  }
  portal.addEventListener('click', abrirPortal);
  portal.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') abrirPortal(); });

  if (desde) { document.getElementById('entrada').remove(); iniciarPasillo(); }

  /* ---------------- PASILLO ---------------- */
  function iniciarPasillo() {
    document.getElementById('hud').classList.remove('oculto');
    Museo.musica(V.musica, 0.32);
    var btn = document.getElementById('btnMusica');
    btn.textContent = Museo.silencio ? '🔇' : '🎵';
    btn.onclick = function () { Museo.alternarSilencio(btn); };

    var inicio = { x: 0, z: -140, yaw: 0 };
    var idx = V.salas.map(function (s) { return s.numero; }).indexOf(desde);
    if (idx >= 0) inicio = { x: 0, z: Z_PUERTAS[idx] + 170, yaw: (idx % 2 === 0 ? -0.5 : 0.5) };
    if (desde === 8) inicio = { x: 0, z: -LARGO + 420, yaw: Math.PI };

    mundo = new Mundo3D({
      clase: 'pasillo', inicio: inicio, ojo: 175, velocidad: 430,
      limites: { xMin: -ANCHO + 60, xMax: ANCHO - 60, zMin: -LARGO + 140, zMax: -60 },
      alCuadro: actualizarMinimapa
    });
    construir();
    actualizarProgreso();
    Museo.cruceta();
    setTimeout(function () { var a = document.getElementById('ayuda'); if (a) a.style.opacity = 0; }, 12000);
    if (!desde) setTimeout(function () { Museo.toast('Bienvenido a nuestro museo ❤ Explora cada sala'); }, 1200);
    petalos();
  }

  function construir() {
    var m = mundo;
    // Suelo, alfombra, techo
    m.superficie({ tipo: 'suelo', x: 0, y: 0, z: -LARGO / 2, w: ANCHO * 2, h: LARGO, clase: 'suelo', paso: 380 });
    m.superficie({ tipo: 'suelo', x: 0, y: -1, z: -LARGO / 2 - 40, w: 240, h: LARGO - 120, clase: 'alfombra', paso: 460 });
    m.superficie({ tipo: 'techo', x: 0, y: -ALTO, z: -LARGO / 2, w: ANCHO * 2, h: LARGO, clase: 'techo', paso: 460 });
    // Paredes laterales
    m.superficie({ tipo: 'paredX', x: -ANCHO, y: -ALTO / 2, z: -LARGO / 2, w: LARGO, h: ALTO, ry: 90, clase: 'pared', paso: 460 });
    m.superficie({ tipo: 'paredX', x: ANCHO, y: -ALTO / 2, z: -LARGO / 2, w: LARGO, h: ALTO, ry: -90, clase: 'pared', paso: 460 });
    // Pared del fondo y pared de entrada
    m.plano({ x: 0, y: -ALTO / 2, z: -LARGO, w: ANCHO * 2, h: ALTO, clase: 'fondo-final' });
    m.plano({ x: 0, y: -ALTO / 2, z: 0, w: ANCHO * 2, h: ALTO, ry: 180, clase: 'pared-entrada' });
    m.plano({ x: 0, y: -170, z: -2, w: 220, h: 340, ry: 180, clase: 'puerta-entrada-int', html: 'ENTRADA' });

    // Lámparas del techo y su reflejo en el suelo
    for (var z = -250; z > -LARGO + 100; z -= 450) {
      m.plano({ x: 0, y: -ALTO + 2, z: z, w: 170, h: 170, rx: -90, clase: 'lampara' });
      m.plano({ x: 0, y: -2, z: z, w: 420, h: 420, rx: 90, clase: 'reflejo' });
    }

    // Puertas de las salas
    V.salas.forEach(function (s, i) {
      var izquierda = i % 2 === 0;
      var z = Z_PUERTAS[i];
      puertas.push(crearPuerta(s, izquierda ? -ANCHO + 1 : ANCHO - 1, z, izquierda ? 90 : -90, false));
      // Cuadro en la pared de enfrente
      var c = V.cuadros[i];
      if (c) crearCuadro(c, izquierda ? ANCHO - 2 : -ANCHO + 2, z, izquierda ? -90 : 90);
    });
    // Puerta del cuarto secreto (al final del pasillo)
    puertas.push(crearPuerta(V.cuartoSecreto, 0, -LARGO + 2, 0, true));
  }

  function crearPuerta(s, x, z, ry, secreta) {
    var m = mundo;
    var g = m.grupo(x, 0, z, ry, null, 'puerta3d' + (secreta ? ' puerta-secreta' : ''));
    g.style.setProperty('--color', s.color || '#ffd27a');
    var W = secreta ? 230 : 190, H = secreta ? 330 : 300;
    m.plano({ padre: g, x: 0, y: -H / 2 - 8, z: 0, w: W + 36, h: H + 26, clase: 'marco' });
    m.plano({ padre: g, x: 0, y: -H / 2, z: 3, w: W, h: H, clase: 'hueco' });
    var hoja = m.plano({ padre: g, x: 0, y: -H / 2, z: 6, w: W, h: H, clase: 'hoja3d' });
    m.plano({ padre: g, x: 0, y: -3, z: 90, w: W + 60, h: 140, rx: 90, clase: 'alfombrilla' });
    // Apliques de luz a los lados
    m.plano({ padre: g, x: -W / 2 - 55, y: -250, z: 4, w: 90, h: 90, clase: 'aplique' });
    m.plano({ padre: g, x: W / 2 + 55, y: -250, z: 4, w: 90, h: 90, clase: 'aplique' });

    var info = { s: s, grupo: g, hoja: hoja, x: x, z: z, secreta: secreta };
    if (secreta) {
      m.plano({ padre: g, x: 0, y: -H - 80, z: 2, w: 520, h: 60, clase: 'inscripcion', html: Museo.esc(s.inscripcion) });
      actualizarSecreta(info);
    } else {
      var hecho = Progreso.completada(s.numero) ? '<div class="visto">❤ COMPLETADA</div>' : (Progreso.visitada(s.numero) ? '<div class="visto">✓ VISITADA</div>' : '');
      hoja.innerHTML = '<div class="icono">' + s.icono + '</div><div class="placa"><b>SALA ' + s.romano + '</b><span>' +
        Museo.esc(s.titulo) + '</span></div>' + hecho + '<div class="pomo"></div>';
    }
    g.addEventListener('pointerenter', function () {
      var e = document.getElementById('etiquetaPuerta');
      e.textContent = secreta ? (Progreso.secretoDesbloqueado() ? '🗝️ El cuarto secreto · clic para entrar' : '🔒 ' + s.inscripcion) :
        'Sala ' + s.romano + ' · ' + s.titulo + ' — clic para entrar';
      e.classList.add('visible');
    });
    g.addEventListener('pointerleave', function () { document.getElementById('etiquetaPuerta').classList.remove('visible'); });
    g.addEventListener('click', function () { entrar(info); });
    return info;
  }

  function actualizarSecreta(info) {
    var abierta = Progreso.secretoDesbloqueado();
    info.grupo.classList.toggle('desbloqueada', abierta);
    info.hoja.innerHTML = abierta
      ? '<div class="icono">🗝️</div><div class="placa"><b>SALA VIII</b><span>El cuarto secreto</span></div><div class="pomo"></div>'
      : '<div class="candado">🔒</div><div class="contador">' + Progreso.cuentaCompletas() + ' / ' + Progreso.SALAS.length + ' SALAS</div>' +
        '<div class="contador" style="font-size:10px;opacity:.8;margin:10px 20px 0;letter-spacing:.08em;line-height:1.4">Completa todas las salas para abrir esta puerta</div>';
  }

  function crearCuadro(c, x, z, ry) {
    var g = mundo.grupo(x, 0, z, ry);
    mundo.plano({ padre: g, x: 0, y: -250, z: 1, w: 210, h: 160, etiqueta: 'figure', clase: 'cuadro3d',
      estilo: 'margin:0', html: Museo.img(c.foto, c.titulo) + '<figcaption>' + Museo.esc(c.titulo) + '</figcaption>' });
    mundo.plano({ padre: g, x: 0, y: -260, z: 3, w: 330, h: 300, clase: 'foco-cuadro' });
  }

  function entrar(p) {
    if (entrando) return;
    if (p.secreta && !Progreso.secretoDesbloqueado()) {
      Museo.sonido('error');
      Museo.toast('🔒 Esta puerta aún no se abre…<br><small>Visita y completa las 7 salas (' + Progreso.cuentaCompletas() + '/7)</small>', 3800);
      return;
    }
    entrando = true;
    document.getElementById('etiquetaPuerta').classList.remove('visible');
    var tx, tz, yaw;
    if (p.secreta) { tx = 0; tz = p.z + 300; yaw = 0; }
    else if (p.x < 0) { tx = p.x + 260; tz = p.z; yaw = -Math.PI / 2; }
    else { tx = p.x - 260; tz = p.z; yaw = Math.PI / 2; }
    Museo.sonido('click');
    mundo.irA(tx, tz, yaw, 1.1, function () {
      p.grupo.classList.add('abierta');
      Museo.sonido('abrir');
      setTimeout(function () {
        var d = p.secreta ? -90 : 170;
        if (p.secreta) mundo.irA(0, p.z + 60, 0, 1.0);
        else mundo.irA(p.x < 0 ? p.x + 70 : p.x - 70, p.z, yaw, 1.0);
        document.getElementById('destello').classList.add('visible');
      }, 700);
      setTimeout(function () { location.href = p.s.carpeta + 'index.html'; }, 1700);
    });
  }

  // Al volver atrás con el navegador, quitar el destello
  addEventListener('pageshow', function (e) {
    if (e.persisted) { entrando = false; document.getElementById('destello').classList.remove('visible'); puertas.forEach(function (p) { p.grupo.classList.remove('abierta'); }); }
  });

  function actualizarProgreso() {
    var n = Progreso.cuentaCompletas(), h = '';
    Progreso.SALAS.forEach(function (i) { h += Progreso.completada(i) ? '❤️' : '🤍'; });
    document.getElementById('hudProgreso').innerHTML = h + '<small>' + n + ' de ' + Progreso.SALAS.length + ' salas completadas</small>';
  }

  /* ---------------- MINIMAPA ---------------- */
  var mini = document.getElementById('minimapa');
  var escala = 290 / LARGO;
  mini.innerHTML = '<rect x="-38" y="0" width="76" height="290" rx="4" fill="rgba(140,23,52,.35)" stroke="rgba(232,194,122,.6)"/>' +
    Z_PUERTAS.map(function (z, i) {
      var iz = i % 2 === 0, cy = -z * escala;
      var num = V.salas[i].numero, col = Progreso.completada(num) ? '#ff6f9c' : '#e8c27a';
      return '<rect x="' + (iz ? -41 : 37) + '" y="' + (cy - 7) + '" width="4" height="14" fill="' + col + '"/>' +
        '<text x="' + (iz ? -50 : 50) + '" y="' + (cy + 4) + '" font-size="10" fill="' + col + '" text-anchor="middle" font-family="sans-serif">' + num + '</text>';
    }).join('') +
    '<rect x="-12" y="0" width="24" height="4" fill="' + (Progreso.secretoDesbloqueado() ? '#ffd27a' : '#555') + '"/>' +
    '<g id="miniYo"><circle r="5" fill="#fff"/><path d="M0 -12 L5 -3 L-5 -3Z" fill="#fff"/></g>';
  var yo = null;
  function actualizarMinimapa(m) {
    yo = yo || document.getElementById('miniYo');
    if (!yo) return;
    var x = m.x / ANCHO * 38, y = -m.z * escala;
    yo.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + (m.yaw * 180 / Math.PI).toFixed(0) + ')');
  }

  /* ---------------- EFECTOS ---------------- */
  function polvoMagico() {
    var c = document.getElementById('polvo'), x = c.getContext('2d'), ps = [];
    function tam() { c.width = innerWidth; c.height = innerHeight; }
    tam(); addEventListener('resize', tam);
    for (var i = 0; i < 90; i++) ps.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .3, v: Math.random() * .0006 + .0002, f: Math.random() * 6 });
    (function dibujar(t) {
      if (!document.getElementById('polvo')) return;
      x.clearRect(0, 0, c.width, c.height);
      ps.forEach(function (p) {
        p.y -= p.v; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        var a = 0.4 + 0.4 * Math.sin(t / 700 + p.f);
        x.fillStyle = 'rgba(255,' + (200 + p.f * 8 | 0) + ',220,' + a + ')';
        x.beginPath(); x.arc((p.x + Math.sin(t / 3000 + p.f) * 0.01) * c.width, p.y * c.height, p.r, 0, 7); x.fill();
      });
      requestAnimationFrame(dibujar);
    })(0);
  }

  function petalos() {
    var c = document.getElementById('petalos'), x = c.getContext('2d'), ps = [];
    function tam() { c.width = innerWidth; c.height = innerHeight; }
    tam(); addEventListener('resize', tam);
    var movil = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    for (var i = 0; i < (movil ? 8 : 14); i++) ps.push(nuevo(true));
    function nuevo(alAzar) {
      return { x: Math.random() * innerWidth, y: alAzar ? Math.random() * innerHeight : -20, s: 5 + Math.random() * 7, vy: 20 + Math.random() * 30, f: Math.random() * 6, r: Math.random() * 6 };
    }
    var ult = performance.now();
    (function dibujar(t) {
      var dt = (t - ult) / 1000; ult = t;
      x.clearRect(0, 0, c.width, c.height);
      ps.forEach(function (p, i) {
        p.y += p.vy * dt; p.x += Math.sin(t / 900 + p.f) * 0.5; p.r += dt;
        if (p.y > innerHeight + 20) ps[i] = nuevo(false);
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = 0.55;
        x.fillStyle = i % 3 ? '#ff8fb1' : '#ffd1dc';
        x.beginPath(); x.ellipse(0, 0, p.s, p.s * 0.6, 0, 0, 7); x.fill(); x.restore();
      });
      requestAnimationFrame(dibujar);
    })(ult);
  }
})();
