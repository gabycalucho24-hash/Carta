/* SALA 3 · NUESTRA MISIÓN — juego de exploración (no violento) */
(function () {
  var C = window.SALA3;
  var W = 2400, H = 1800;                // tamaño del mapa
  var cv = document.getElementById('juego'), g = cv.getContext('2d');
  var DPR = Math.min(1.25, window.devicePixelRatio || 1);
  var fase = 'briefing';                 // briefing → autobus → caida → juego → final
  var jugador = { x: 600, y: 500, dir: 1, paso: 0, objetivo: null };
  var cam = { x: W / 2, y: H / 2, zoom: 0.4 };
  var bus = { t: 0 };
  var caida = 0;
  var est = { corazones: [], recuerdos: {}, preguntas: false, cajaVisible: false, caja: false, recompensas: {} };
  var particulas = [];

  Museo.iniciarSala({ numero: 3, romano: 'III', titulo: 'Nuestra misión', musica: C.musica, volumen: 0.3 });
  document.getElementById('nombreMision').textContent = C.nombreMision;
  document.getElementById('textoBriefing').textContent = C.briefing;

  function tam() { cv.width = innerWidth * DPR; cv.height = innerHeight * DPR; }
  tam(); addEventListener('resize', tam);

  /* ---------- Generar el mapa (una sola vez) ---------- */
  var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(42);
  function rioX(y) { return 1500 - y * 0.33 + 80 * Math.sin(y / 300); }
  var mapa = document.createElement('canvas'); mapa.width = W; mapa.height = H;
  var m = mapa.getContext('2d');
  var arbustos = [], arboles = [];
  (function dibujarMapa() {
    m.fillStyle = '#5cb85c'; m.fillRect(0, 0, W, H);
    for (var i = 0; i < 4000; i++) { m.fillStyle = rnd() < 0.5 ? 'rgba(40,120,40,.25)' : 'rgba(150,220,110,.25)'; m.fillRect(rnd() * W, rnd() * H, 3 + rnd() * 5, 3 + rnd() * 5); }
    // arena de la playa
    var pg = m.createRadialGradient(2250, 1700, 50, 2250, 1700, 600); pg.addColorStop(0, '#f6e3a1'); pg.addColorStop(0.7, '#f6e3a1'); pg.addColorStop(1, 'rgba(246,227,161,0)');
    m.fillStyle = pg; m.fillRect(1500, 1100, 900, 700);
    m.fillStyle = '#3fa7ff'; m.beginPath(); m.ellipse(2400, 1800, 300, 220, 0, 0, 7); m.fill();
    // caminos
    m.strokeStyle = '#d9b77a'; m.lineWidth = 44; m.lineCap = 'round'; m.lineJoin = 'round';
    var puntos = C.ubicaciones.map(function (u) { return [u.x, u.y]; });
    m.beginPath(); m.moveTo(puntos[0][0], puntos[0][1]);
    [[900, 620], [C.cajaEspecial.x, C.cajaEspecial.y], [C.torre.x, C.torre.y], [2060, 1480]].forEach(function (p) { m.lineTo(p[0], p[1]); }); m.stroke();
    m.beginPath(); m.moveTo(C.cajaEspecial.x, C.cajaEspecial.y); m.lineTo(2020, 320); m.stroke();
    m.beginPath(); m.moveTo(C.cajaEspecial.x, C.cajaEspecial.y); m.lineTo(480, 1420); m.stroke();
    m.strokeStyle = 'rgba(0,0,0,.08)'; m.lineWidth = 2; m.setLineDash([10, 14]);
    m.beginPath(); m.moveTo(puntos[0][0], puntos[0][1]); m.lineTo(900, 620); m.stroke(); m.setLineDash([]);
    // río
    m.strokeStyle = '#2f8fe0'; m.lineWidth = 100; m.beginPath();
    for (var y = -50; y <= H + 50; y += 20) { var x = rioX(y); y === -50 ? m.moveTo(x, y) : m.lineTo(x, y); } m.stroke();
    m.strokeStyle = '#6cc0ff'; m.lineWidth = 60; m.stroke();
    // puentes
    [700, 1300, 980].forEach(function (yy) {
      m.save(); m.translate(rioX(yy), yy); m.rotate(-0.2); m.fillStyle = '#9a6a3a'; m.fillRect(-90, -30, 180, 60);
      m.fillStyle = '#7a4f28'; for (var k = -90; k < 90; k += 18) m.fillRect(k, -30, 3, 60); m.restore();
    });
    // flores
    for (i = 0; i < 260; i++) {
      var fx = rnd() * W, fy = rnd() * H; if (Math.abs(fx - rioX(fy)) < 80) continue;
      m.fillStyle = ['#ff8fb1', '#fff', '#ffd23f', '#c79bff'][i % 4]; m.beginPath(); m.arc(fx, fy, 4, 0, 7); m.fill();
    }
    // árboles (se dibujan luego encima)
    for (i = 0; i < 70; i++) {
      var ax = rnd() * W, ay = rnd() * H;
      if (Math.abs(ax - rioX(ay)) < 120) continue;
      if (C.ubicaciones.concat([C.torre, C.cajaEspecial]).some(function (u) { return Math.hypot(u.x - ax, u.y - ay) < 190; })) continue;
      arboles.push({ x: ax, y: ay, r: 34 + rnd() * 22 });
    }
  })();

  // corazones escondidos en arbustos
  var posCorazones = [[260, 820], [760, 260], [1250, 380], [1720, 700], [2250, 950], [1900, 1220], [1100, 1600], [300, 1120], [700, 1000], [1600, 1650]];
  for (var i = 0; i < Math.min(C.corazones, posCorazones.length); i++) {
    est.corazones.push({ x: posCorazones[i][0], y: posCorazones[i][1], visto: false, tomado: false });
    arbustos.push({ x: posCorazones[i][0], y: posCorazones[i][1], heart: i });
  }
  for (i = 0; i < 18; i++) arbustos.push({ x: 150 + rnd() * (W - 300), y: 150 + rnd() * (H - 300) });

  /* ---------- Controles ---------- */
  document.getElementById('btnComenzar').onclick = function () {
    document.getElementById('briefing').remove(); fase = 'autobus';
    document.getElementById('btnSaltar').classList.remove('oculto'); Museo.sonido('exito');
  };
  function saltar() {
    if (fase !== 'autobus') return;
    fase = 'caida'; caida = 0;
    var p = posBus(); jugador.x = Math.max(120, Math.min(W - 120, p.x)); jugador.y = Math.max(120, Math.min(H - 120, p.y));
    document.getElementById('btnSaltar').remove(); Museo.sonido('abrir');
  }
  document.getElementById('btnSaltar').onclick = saltar;
  addEventListener('keydown', function (e) { if (e.code === 'Space') { e.preventDefault(); saltar(); } });
  cv.addEventListener('click', function (e) {
    if (fase !== 'juego' || Museo.modalAbierto) return;
    jugador.objetivo = { x: cam.x + (e.clientX - innerWidth / 2) / cam.zoom, y: cam.y + (e.clientY - innerHeight / 2) / cam.zoom };
  });
  Museo.cruceta();

  function posBus() { return { x: -200 + bus.t * (W + 400), y: 260 + bus.t * 1100 }; }

  /* ---------- Bucle ---------- */
  var ult = performance.now();
  function bucle(t) {
    var dt = Math.min(0.05, (t - ult) / 1000); ult = t;
    actualizar(dt, t); dibujar(t);
    requestAnimationFrame(bucle);
  }
  requestAnimationFrame(bucle);

  function actualizar(dt, t) {
    var zoomJuego = innerWidth < 700 ? 0.75 : 1;
    if (fase === 'briefing' || fase === 'autobus') {
      bus.t += dt / 14; if (bus.t > 1) bus.t = 0;
      cam.zoom = Math.min(innerWidth / W, innerHeight / H) * 1.05; cam.x = W / 2; cam.y = H / 2;
    } else if (fase === 'caida') {
      caida += dt / 2.2;
      var k = Math.min(1, caida), e = 1 - Math.pow(1 - k, 3);
      cam.zoom = Math.min(innerWidth / W, innerHeight / H) * 1.05 * (1 - e) + zoomJuego * e;
      cam.x += (jugador.x - cam.x) * Math.min(1, dt * 3); cam.y += (jugador.y - cam.y) * Math.min(1, dt * 3);
      if (k >= 1) { fase = 'juego'; mostrarHUD(); Museo.toast('🪂 ¡Aterrizaste! Explora el mapa'); }
    } else if (fase === 'juego') {
      cam.zoom += (zoomJuego - cam.zoom) * Math.min(1, dt * 2);
      if (!Museo.modalAbierto) moverJugador(dt);
      cam.x += (jugador.x - cam.x) * Math.min(1, dt * 5); cam.y += (jugador.y - cam.y) * Math.min(1, dt * 5);
      revisarInteracciones();
    }
    particulas = particulas.filter(function (p) { p.v += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 30 * dt; return p.v < p.vida; });
  }

  function moverJugador(dt) {
    var T = Museo.teclas, dx = (T.der ? 1 : 0) - (T.izq ? 1 : 0), dy = (T.abajo ? 1 : 0) - (T.arriba ? 1 : 0);
    if (dx || dy) jugador.objetivo = null;
    else if (jugador.objetivo) {
      var ox = jugador.objetivo.x - jugador.x, oy = jugador.objetivo.y - jugador.y, d = Math.hypot(ox, oy);
      if (d < 8) jugador.objetivo = null; else { dx = ox / d; dy = oy / d; }
    }
    if (dx || dy) {
      var l = Math.hypot(dx, dy), v = 320 * dt;
      if (Math.abs(jugador.x - rioX(jugador.y)) < 45) v *= 0.55; // en el agua se camina más lento
      jugador.x = Math.max(40, Math.min(W - 40, jugador.x + dx / l * v));
      jugador.y = Math.max(40, Math.min(H - 40, jugador.y + dy / l * v));
      if (dx) jugador.dir = dx > 0 ? 1 : -1;
      jugador.paso += dt * 10;
      if (Math.random() < 0.15) particulas.push({ x: jugador.x, y: jugador.y + 20, vx: 0, vy: -10, v: 0, vida: 0.6, tipo: 'polvo' });
    }
  }

  /* ---------- Interacciones ---------- */
  function revisarInteracciones() {
    est.corazones.forEach(function (c, i) {
      var d = Math.hypot(c.x - jugador.x, c.y - jugador.y);
      if (!c.visto && d < 130) { c.visto = true; Museo.sonido('click'); }
      if (c.visto && !c.tomado && d < 50) {
        c.tomado = true; Museo.sonido('moneda');
        for (var k = 0; k < 12; k++) particulas.push({ x: c.x, y: c.y, vx: (Math.random() - .5) * 200, vy: -Math.random() * 200, v: 0, vida: 1, tipo: 'corazon' });
        var n = est.corazones.filter(function (c) { return c.tomado; }).length;
        Museo.toast('❤️ Corazón ' + n + ' / ' + est.corazones.length);
        if (n === est.corazones.length) recompensa('corazones');
        actualizarHUD();
      }
    });
    C.ubicaciones.forEach(function (u, i) {
      if (!est.recuerdos[i] && Math.hypot(u.x - jugador.x, u.y - jugador.y) < 75) {
        est.recuerdos[i] = true; jugador.objetivo = null; Museo.sonido('brillo');
        var r = u.recuerdo;
        Museo.modal({ titulo: '📸 ' + Museo.esc(r.titulo), clase: 'juego', html: '<div style="text-align:center"><span class="fecha-chip">' + u.icono + ' ' + Museo.esc(u.nombre) + '</span></div>' +
          Museo.img(r.foto, r.titulo) + '<p style="text-align:center">' + Museo.esc(r.texto) + '</p>',
          alCerrar: function () { if (Object.keys(est.recuerdos).length === C.ubicaciones.length) recompensa('recuerdos'); } });
        actualizarHUD();
      }
    });
    if (!est.preguntas && !Museo.modalAbierto && Math.hypot(C.torre.x - jugador.x, C.torre.y - jugador.y) < 80) { jugador.objetivo = null; abrirTorre(); }
    if (est.cajaVisible && !est.caja && Math.hypot(C.cajaEspecial.x - jugador.x, C.cajaEspecial.y - jugador.y) < 70 && cajaAterrizo()) abrirCaja();
  }

  var preguntaActual = 0;
  function abrirTorre() {
    var mod = Museo.modal({ titulo: '🗼 ' + Museo.esc(C.torre.nombre), clase: 'juego', html: '' ,
      alCerrar: function () { if (!est.preguntas) { jugador.y += 110; Museo.toast('Vuelve cuando quieras a la Torre 🗼'); } } });
    function pintar() {
      var q = C.preguntas[preguntaActual];
      mod.cuerpo.innerHTML = '<p style="opacity:.7;font-weight:700">PREGUNTA ' + (preguntaActual + 1) + ' DE ' + C.preguntas.length + '</p><h3 style="font:400 1.5rem var(--juego);margin:0">' +
        Museo.esc(q.pregunta) + '</h3><div class="opciones">' + q.opciones.map(function (o, k) { return '<button class="opcion" data-k="' + k + '">' + Museo.esc(o) + '</button>'; }).join('') + '</div>';
      mod.cuerpo.querySelectorAll('.opcion').forEach(function (b) {
        b.onclick = function () {
          if (+b.dataset.k === q.correcta) {
            b.classList.add('bien'); Museo.sonido('exito');
            setTimeout(function () {
              preguntaActual++;
              if (preguntaActual >= C.preguntas.length) {
                est.preguntas = true; actualizarHUD();
                mod.cuerpo.innerHTML = '<p style="text-align:center;font-size:3rem;margin:0">🏆</p><p style="text-align:center;font:400 1.5rem var(--juego)">¡Conoces nuestra historia de memoria!</p>';
                setTimeout(function () { mod.cerrar(); recompensa('preguntas'); }, 1600);
              } else pintar();
            }, 700);
          } else { b.classList.add('mal'); Museo.sonido('error'); Museo.toast('¡Casi! Inténtalo otra vez 💭'); }
        };
      });
    }
    pintar();
  }

  function recompensa(tipo) {
    if (est.recompensas[tipo]) return;
    est.recompensas[tipo] = true;
    var r = C.recompensas.filter(function (x) { return x.mision === tipo; })[0];
    if (r) {
      var d = document.createElement('div'); d.className = 'recompensa-pop';
      d.innerHTML = '<div class="insignia"><span>' + r.icono + '</span></div><h3>¡RECOMPENSA DESBLOQUEADA!</h3><p>' + Museo.esc(r.nombre) + '</p>';
      document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3300); Museo.sonido('exito'); Museo.corazones(20);
    }
    if (est.recompensas.corazones && est.recompensas.recuerdos && est.recompensas.preguntas && !est.cajaVisible) {
      est.cajaVisible = true; est.cajaT = performance.now();
      setTimeout(function () { Museo.toast('🎁 ¡Una caja especial está cayendo del cielo! Búscala en el minimapa', 5000); }, 3400);
    }
    actualizarHUD();
  }
  function cajaAterrizo() { return performance.now() - est.cajaT > 4000; }

  function abrirCaja() {
    est.caja = true; jugador.objetivo = null; Museo.sonido('abrir'); Museo.corazones(30);
    var c = C.cajaEspecial;
    Museo.modal({ titulo: '🎁 ' + Museo.esc(c.titulo), clase: 'juego', html: Museo.img(c.foto, c.titulo) + '<div class="carta-mision">' + Museo.parrafos(c.carta) + '</div>',
      alCerrar: victoria });
    actualizarHUD();
  }

  /* ---------- Pantalla de victoria ---------- */
  function victoria() {
    fase = 'final'; Museo.completar(3, '¡Misión cumplida, agente del amor!');
    var v = document.getElementById('victoria'); v.classList.remove('oculto');
    document.getElementById('tituloFinal').textContent = C.final.titulo;
    document.getElementById('subFinal').textContent = C.final.subtitulo;
    document.getElementById('mensajeFinal').textContent = C.final.mensaje;
    document.getElementById('estadisticas').innerHTML = '<div><b>' + est.corazones.length + '/' + est.corazones.length + '</b>corazones</div><div><b>' +
      C.ubicaciones.length + '/' + C.ubicaciones.length + '</b>recuerdos</div><div><b>' + C.preguntas.length + '/' + C.preguntas.length + '</b>preguntas</div><div><b>∞</b>amor</div>';
    Museo.sonido('exito'); setTimeout(function () { Museo.sonido('exito'); }, 700);
    fuegosArtificiales();
  }
  document.getElementById('btnOtraVez').onclick = function () { location.reload(); };

  function fuegosArtificiales() {
    var f = document.getElementById('fuegos'), x = f.getContext('2d'), ps = [];
    function tm() { f.width = innerWidth; f.height = innerHeight; } tm(); addEventListener('resize', tm);
    var cols = ['#ffd23f', '#ff8fb1', '#8fd3ff', '#b6ffd2', '#c79bff', '#fff'];
    function estallar() {
      var cx = Math.random() * f.width, cy = f.height * (0.15 + Math.random() * 0.4), col = cols[Math.random() * cols.length | 0];
      for (var i = 0; i < 70; i++) { var a = i / 70 * Math.PI * 2, s = 2 + Math.random() * 4; ps.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, v: 1, c: col, corazon: i % 9 === 0 }); }
    }
    var cont = 0;
    (function anim() {
      x.fillStyle = 'rgba(18,10,74,.22)'; x.fillRect(0, 0, f.width, f.height);
      if (cont++ % 28 === 0) estallar();
      ps = ps.filter(function (p) { return p.v > 0; });
      ps.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.vx *= 0.985; p.vy *= 0.985; p.v -= 0.012;
        x.globalAlpha = Math.max(0, p.v); x.fillStyle = p.c;
        if (p.corazon) { x.font = '16px serif'; x.fillText('❤', p.x, p.y); } else { x.beginPath(); x.arc(p.x, p.y, 2.4, 0, 7); x.fill(); }
      });
      x.globalAlpha = 1;
      requestAnimationFrame(anim);
    })();
  }

  /* ---------- HUD ---------- */
  function mostrarHUD() { ['hudMisiones', 'minimapa'].forEach(function (id) { document.getElementById(id).classList.remove('oculto'); }); actualizarHUD(); }
  function actualizarHUD() {
    var nc = est.corazones.filter(function (c) { return c.tomado; }).length, nr = Object.keys(est.recuerdos).length;
    function reto(titulo, n, total, bloqueado) {
      var hecho = n >= total;
      return '<div class="reto ' + (hecho ? 'hecho' : '') + (bloqueado ? ' bloqueado' : '') + '"><b><span>' + titulo + '</span><span>' + (hecho ? '✔' : n + '/' + total) + '</span></b><div class="barra"><i style="width:' + (n / total * 100) + '%"></i></div></div>';
    }
    document.getElementById('hudMisiones').innerHTML =
      reto('❤️ Corazones escondidos', nc, est.corazones.length) +
      reto('📸 Recuerdos', nr, C.ubicaciones.length) +
      reto('🗼 Torre del Saber', est.preguntas ? 1 : 0, 1) +
      reto('🎁 Caja especial', est.caja ? 1 : 0, 1, !est.cajaVisible);
  }

  /* ---------- Dibujo ---------- */
  function aPantalla(x, y) { return [(x - cam.x) * cam.zoom + innerWidth / 2, (y - cam.y) * cam.zoom + innerHeight / 2]; }
  function dibujar(t) {
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.fillStyle = '#1d5fa8'; g.fillRect(0, 0, innerWidth, innerHeight);
    g.save();
    g.translate(innerWidth / 2, innerHeight / 2); g.scale(cam.zoom, cam.zoom); g.translate(-cam.x, -cam.y);
    var vw = innerWidth / cam.zoom, vh = innerHeight / cam.zoom;
    var sx0 = Math.max(0, cam.x - vw / 2 - 10), sy0 = Math.max(0, cam.y - vh / 2 - 10);
    var sw = Math.min(W - sx0, vw + 20), sh = Math.min(H - sy0, vh + 20);
    if (sw > 0 && sh > 0) g.drawImage(mapa, sx0, sy0, sw, sh, sx0, sy0, sw, sh);
    // Zona rosa (decorativa)
    var radio = 1500 - Math.sin(t / 8000) * 150;
    g.save(); g.beginPath(); g.rect(-500, -500, W + 1000, H + 1000); g.arc(W / 2, H / 2, radio, 0, 7, true);
    g.fillStyle = 'rgba(255,120,190,.18)'; g.fill('evenodd'); g.strokeStyle = 'rgba(255,170,220,.8)'; g.lineWidth = 6;
    g.beginPath(); g.arc(W / 2, H / 2, radio, 0, 7); g.stroke(); g.restore();

    // Ubicaciones
    C.ubicaciones.forEach(function (u, i) { lugar(u, est.recuerdos[i], t); });
    torre(t);
    // Corazones
    est.corazones.forEach(function (c) {
      if (c.tomado) return;
      if (c.visto) { var s = 1 + Math.sin(t / 200) * 0.12; g.font = (34 * s) + 'px serif'; g.textAlign = 'center'; g.fillText('❤️', c.x, c.y - 26 + Math.sin(t / 300) * 5); }
    });
    // Arbustos y árboles ordenados por altura
    var mx = cam.x - vw / 2 - 150, Mx = cam.x + vw / 2 + 150, my = cam.y - vh / 2 - 150, My = cam.y + vh / 2 + 200;
    function visible(a) { return a.x > mx && a.x < Mx && a.y > my && a.y < My; }
    var cosas = arbustos.filter(visible).map(function (a) { return { y: a.y, f: function () { arbusto(a, t); } }; })
      .concat(arboles.filter(visible).map(function (a) { return { y: a.y, f: function () { arbol(a); } }; }));
    if (fase === 'juego' || fase === 'final') cosas.push({ y: jugador.y, f: function () { personaje(jugador.x, jugador.y, t, 1); } });
    cosas.sort(function (a, b) { return a.y - b.y; }).forEach(function (c) { c.f(); });
    // Caja especial
    if (est.cajaVisible && !est.caja) cajaEsp(t);
    // Partículas
    particulas.forEach(function (p) {
      g.globalAlpha = 1 - p.v / p.vida;
      if (p.tipo === 'corazon') { g.font = '20px serif'; g.fillText('💖', p.x, p.y); }
      else { g.fillStyle = 'rgba(120,90,50,.5)'; g.beginPath(); g.arc(p.x, p.y, 5, 0, 7); g.fill(); }
      g.globalAlpha = 1;
    });
    // Autobús del amor y caída
    if (fase === 'briefing' || fase === 'autobus') autobus(t);
    if (fase === 'caida') {
      var s = 1 + (1 - Math.min(1, caida)) * 3;
      g.save(); g.translate(jugador.x, jugador.y); g.scale(s, s); paracaidas(t); personaje(0, 0, t, 1); g.restore();
    }
    g.restore();
    if (fase === 'juego') minimapa(t);
  }

  function lugar(u, hecho, t) {
    g.save(); g.translate(u.x, u.y);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(0, 40, 90, 26, 0, 0, 7); g.fill();
    g.fillStyle = '#fff3e0'; g.fillRect(-60, -30, 120, 70);
    g.fillStyle = u.color; g.beginPath(); g.moveTo(-74, -28); g.lineTo(0, -80); g.lineTo(74, -28); g.closePath(); g.fill();
    g.fillStyle = '#8a5a3a'; g.fillRect(-14, 4, 28, 36);
    g.font = '40px serif'; g.textAlign = 'center'; g.fillText(u.icono, 0, -36);
    etiqueta(u.nombre, 0, 72);
    if (!hecho) { // haz de luz del recuerdo
      var a = 0.35 + 0.2 * Math.sin(t / 300);
      var gr = g.createLinearGradient(0, -260, 0, 0); gr.addColorStop(0, 'rgba(255,215,90,0)'); gr.addColorStop(1, 'rgba(255,215,90,' + a + ')');
      g.fillStyle = gr; g.fillRect(-22, -260, 44, 250);
      g.font = '26px serif'; g.fillText('📸', 0, -110 + Math.sin(t / 250) * 6);
    } else { g.font = '26px serif'; g.fillText('✅', 46, -40); }
    g.restore();
  }
  function torre(t) {
    var u = C.torre; g.save(); g.translate(u.x, u.y);
    g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(0, 40, 70, 20, 0, 0, 7); g.fill();
    g.fillStyle = '#c9c3e6'; g.fillRect(-36, -120, 72, 160);
    g.fillStyle = '#7b5cd6'; g.beginPath(); g.moveTo(-50, -118); g.lineTo(0, -190); g.lineTo(50, -118); g.fill();
    g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(0, -70, 16, 0, 7); g.fill();
    g.fillStyle = '#3b2a6a'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('?', 0, -62);
    etiqueta(u.nombre + (est.preguntas ? ' ✔' : ''), 0, 70);
    if (!est.preguntas) { g.font = '28px serif'; g.fillText('❓', 0, -210 + Math.sin(t / 250) * 6); }
    g.restore();
  }
  function etiqueta(txt, x, y) {
    g.font = 'bold 18px Montserrat, sans-serif'; var w = g.measureText(txt).width + 22;
    g.fillStyle = 'rgba(20,30,90,.85)'; g.fillRect(x - w / 2, y - 16, w, 28);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(txt, x, y + 5);
  }
  function arbusto(a, t) {
    var temblor = 0;
    if (a.heart != null) { var c = est.corazones[a.heart]; if (c.tomado) return; if (c.visto) temblor = Math.sin(t / 50) * 3; }
    g.save(); g.translate(a.x + temblor, a.y);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(0, 18, 44, 12, 0, 0, 7); g.fill();
    g.fillStyle = '#2e8b3e'; [[-22, 0, 26], [20, 2, 24], [0, -14, 28]].forEach(function (b) { g.beginPath(); g.arc(b[0], b[1], b[2], 0, 7); g.fill(); });
    g.fillStyle = '#45b05a'; g.beginPath(); g.arc(-6, -20, 14, 0, 7); g.fill();
    if (a.heart != null && est.corazones[a.heart].visto) { g.globalAlpha = 0.6; g.font = '22px serif'; g.textAlign = 'center'; g.fillText('❤️', 0, 4); }
    g.restore();
  }
  function arbol(a) {
    g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(a.x, a.y + 10, a.r, a.r * 0.35, 0, 0, 7); g.fill();
    g.fillStyle = '#7a4f28'; g.fillRect(a.x - 7, a.y - 30, 14, 40);
    g.fillStyle = '#2f7d3a'; g.beginPath(); g.arc(a.x, a.y - 46, a.r, 0, 7); g.fill();
    g.fillStyle = '#3f9a4b'; g.beginPath(); g.arc(a.x - a.r * 0.3, a.y - 56, a.r * 0.55, 0, 7); g.fill();
  }
  function personaje(x, y, t, s) {
    var b = Math.sin(jugador.paso) * 3;
    g.save(); g.translate(x, y); g.scale(jugador.dir * s, s);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(0, 22, 18, 6, 0, 0, 7); g.fill();
    g.fillStyle = '#2b2d6e'; g.fillRect(-10, 6 + b * 0.3, 8, 16); g.fillRect(2, 6 - b * 0.3, 8, 16);
    g.fillStyle = '#ff6f9c'; g.beginPath(); g.roundRect ? g.roundRect(-14, -16, 28, 26, 8) : g.rect(-14, -16, 28, 26); g.fill();
    g.fillStyle = '#fff'; g.font = '12px serif'; g.textAlign = 'center'; g.fillText('❤', 0, 2);
    g.fillStyle = '#f2c9a0'; g.beginPath(); g.arc(0, -28, 14, 0, 7); g.fill();
    g.fillStyle = '#4a2a1a'; g.beginPath(); g.arc(0, -32, 14, Math.PI, 0); g.fill();
    g.fillStyle = '#222'; g.fillRect(3, -30, 3, 4);
    g.fillStyle = '#ffd23f'; g.fillRect(-16, -44, 32, 6); // gorra
    g.restore();
  }
  function paracaidas(t) {
    g.save(); g.translate(0, -80); g.rotate(Math.sin(t / 300) * 0.1);
    g.fillStyle = '#ff6f9c'; g.beginPath();
    g.moveTo(0, 20); g.bezierCurveTo(-60, -20, -40, -70, 0, -40); g.bezierCurveTo(40, -70, 60, -20, 0, 20); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-30, -5); g.lineTo(-8, 60); g.moveTo(30, -5); g.lineTo(8, 60); g.stroke();
    g.restore();
  }
  function autobus(t) {
    var p = posBus();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([20, 20]); g.lineWidth = 6;
    g.beginPath(); g.moveTo(-200, 260); g.lineTo(W + 200, 1360); g.stroke(); g.setLineDash([]);
    g.save(); g.translate(p.x, p.y); g.rotate(Math.atan2(1100, W + 400)); g.scale(2.4, 2.4);
    // globos de corazón
    ['#ff6f9c', '#ffd23f', '#8fd3ff'].forEach(function (c, i) {
      var ox = -40 + i * 40, oy = -90 + Math.sin(t / 400 + i) * 6;
      g.strokeStyle = '#fff'; g.lineWidth = 1; g.beginPath(); g.moveTo(ox, oy + 20); g.lineTo(0, -20); g.stroke();
      g.fillStyle = c; g.font = '40px serif'; g.textAlign = 'center'; g.fillText('🎈', ox, oy + 20);
    });
    g.fillStyle = '#3a86ff'; g.fillRect(-70, -24, 140, 44);
    g.fillStyle = '#ffd23f'; g.fillRect(-70, -6, 140, 6);
    g.fillStyle = '#cfefff'; for (var k = -60; k < 60; k += 26) g.fillRect(k, -18, 18, 12);
    g.fillStyle = '#fff'; g.font = 'bold 9px sans-serif'; g.textAlign = 'center'; g.fillText('AUTOBÚS DEL AMOR ❤', 0, 16);
    g.restore();
  }
  function cajaEsp(t) {
    var c = C.cajaEspecial, k = Math.min(1, (performance.now() - est.cajaT) / 4000);
    var y = c.y - (1 - k) * 900;
    g.save(); g.translate(c.x, y);
    if (k < 1) { g.font = '60px serif'; g.textAlign = 'center'; g.fillText('🎈', -30, -70); g.fillText('🎈', 30, -80); }
    var a = 0.4 + 0.25 * Math.sin(t / 250);
    var gr = g.createLinearGradient(0, -400, 0, 0); gr.addColorStop(0, 'rgba(255,111,156,0)'); gr.addColorStop(1, 'rgba(255,111,156,' + a + ')');
    g.fillStyle = gr; g.fillRect(-30, -400, 60, 390);
    g.fillStyle = '#ffd23f'; g.fillRect(-34, -30, 68, 56); g.fillStyle = '#ff6f9c'; g.fillRect(-6, -30, 12, 56); g.fillRect(-34, -6, 68, 10);
    g.font = '30px serif'; g.textAlign = 'center'; g.fillText('🎀', 0, -30);
    g.restore();
  }
  var minimapaBase = null;
  function minimapa(t) {
    var mc = document.getElementById('minimapa'), x = mc.getContext('2d'), s = 200 / W;
    if (!minimapaBase) { minimapaBase = document.createElement('canvas'); minimapaBase.width = 200; minimapaBase.height = 150; minimapaBase.getContext('2d').drawImage(mapa, 0, 0, 200, 150); }
    x.drawImage(minimapaBase, 0, 0);
    C.ubicaciones.forEach(function (u, i) { x.fillStyle = est.recuerdos[i] ? '#6dff8f' : '#ffd23f'; x.beginPath(); x.arc(u.x * s, u.y * s, 4, 0, 7); x.fill(); });
    if (!est.preguntas) { x.fillStyle = '#b34dff'; x.fillRect(C.torre.x * s - 3, C.torre.y * s - 3, 7, 7); }
    if (est.cajaVisible && !est.caja && Math.floor(t / 300) % 2) { x.font = '12px serif'; x.fillText('🎁', C.cajaEspecial.x * s - 6, C.cajaEspecial.y * s + 4); }
    x.fillStyle = '#fff'; x.strokeStyle = '#ff3d7f'; x.lineWidth = 2; x.beginPath(); x.arc(jugador.x * s, jugador.y * s, 4, 0, 7); x.fill(); x.stroke();
  }
})();
