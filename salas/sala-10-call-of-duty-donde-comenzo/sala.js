/* SALA 10 · DONDE COMENZÓ NUESTRA HISTORIA — mapa nocturno explorable (sin violencia) */
(function () {
  var C = window.SALA10;
  var W = 2600, H = 1800;
  var est = Museo.estadoSala(10);
  est.fotos = est.fotos || {}; est.placas = est.placas || {};
  var jugando = false, vision = false, extraccionLista = false, terminado = false;
  var j = { x: 300, y: 1450, dir: 0, paso: 0, objetivo: null };
  var cam = { x: j.x, y: j.y };
  var cv = document.getElementById('mapa'), g = cv.getContext('2d');
  var DPR = Math.min(1.25, devicePixelRatio || 1);

  Museo.iniciarSala({ numero: 10, romano: 'X', titulo: 'Donde comenzó nuestra historia', musica: C.musica, volumen: 0.32 });
  function tam() { cv.width = innerWidth * DPR; cv.height = innerHeight * DPR; oscuro.width = cv.width; oscuro.height = cv.height; }
  var oscuro = document.createElement('canvas'); tam(); addEventListener('resize', tam);

  /* ---------- Navegación entre pantallas ---------- */
  function ir(id) {
    document.querySelectorAll('.pantalla').forEach(function (p) { p.classList.toggle('activa', p.id === id); });
    if (id === 'lobby') lobby();
    if (id === 'misiones') misiones();
  }
  document.querySelectorAll('[data-ir]').forEach(function (b) { b.onclick = function () { Museo.sonido('click'); ir(b.dataset.ir); }; });
  document.getElementById('nombreOp').textContent = C.operacion;

  /* ---------- Sala de espera ---------- */
  function lobby() {
    var L = C.lobby;
    document.getElementById('lobbyTitulo').textContent = L.titulo;
    document.getElementById('lobbySub').textContent = L.subtitulo;
    document.getElementById('escuadra').innerHTML = L.jugadores.map(function (p) {
      return '<div class="jugador-op">' + Museo.img(p.foto, p.gamertag) + '<div><b>' + p.emblema + ' ' + Museo.esc(p.gamertag) + '</b><span>' + Museo.esc(p.nivel) + '</span></div><div class="listo">● EN LÍNEA</div></div>';
    }).join('');
    var ch = document.getElementById('chat'); ch.innerHTML = '';
    L.chat.forEach(function (m, i) {
      setTimeout(function () {
        if (!document.getElementById('lobby').classList.contains('activa')) return;
        var p = document.createElement('p');
        p.innerHTML = m.de === 'Sistema' ? '<span class="sis">' + Museo.esc(m.texto) + '</span>' : '<b>' + Museo.esc(m.de) + ':</b> ' + Museo.esc(m.texto);
        ch.appendChild(p); Museo.sonido('click');
      }, 700 + i * 1300);
    });
  }
  document.getElementById('btnListo').onclick = function () { Museo.sonido('exito'); ir('misiones'); };

  /* ---------- Selección de misiones ---------- */
  function misiones() {
    var l = document.getElementById('listaMisiones');
    l.innerHTML = C.misiones.map(function (m, i) {
      var et = { disponible: 'DISPONIBLE', completada: 'COMPLETADA', clasificada: 'CLASIFICADA 🔒' }[m.estado];
      return '<button class="mision ' + m.estado + '" data-i="' + i + '"><em>' + et + '</em><b>' + Museo.esc(m.nombre) + '</b><span>' + Museo.esc(m.texto) + '</span></button>';
    }).join('');
    l.querySelectorAll('.mision').forEach(function (b) {
      b.onclick = function () {
        var m = C.misiones[+b.dataset.i];
        if (m.estado === 'disponible') { Museo.sonido('abrir'); briefing(); }
        else { Museo.sonido('error'); Museo.toast(m.estado === 'completada' ? '✔ Esa misión ya la cumplimos 💕' : '🔒 Información clasificada… por ahora'); }
      };
    });
  }

  /* ---------- Briefing ---------- */
  function briefing() {
    ir('briefing');
    document.getElementById('briefOp').textContent = C.operacion;
    document.getElementById('objFotos').textContent = 'Encuentra las ' + C.fotos.length + ' fotografías escondidas';
    document.getElementById('objPlacas').textContent = 'Recupera las ' + C.placas.length + ' placas de nuestros momentos';
    var m = document.getElementById('maquina'), txt = '“' + C.historia + '”', k = 0; m.textContent = '';
    (function escribir() { if (k <= txt.length) { m.textContent = txt.slice(0, k++); setTimeout(escribir, 38); } })();
  }
  document.getElementById('btnDesplegar').onclick = function () {
    document.querySelectorAll('.pantalla').forEach(function (p) { p.classList.remove('activa'); });
    document.getElementById('hud').classList.remove('oculto');
    jugando = true; Museo.cruceta(); Museo.sonido('tocar');
    radio('Escuadrón en posición. Busca nuestros recuerdos entre las luces de la ciudad.');
    hud();
  };

  /* ---------- Mapa (se dibuja una sola vez) ---------- */
  var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(7);
  var fondo = document.createElement('canvas'); fondo.width = W; fondo.height = H;
  var edificios = [], fuegos = [], focos = [];
  (function construir() {
    var x = fondo.getContext('2d');
    x.fillStyle = '#1a1f1d'; x.fillRect(0, 0, W, H);
    for (var i = 0; i < 2500; i++) { x.fillStyle = rnd() < .5 ? 'rgba(0,0,0,.25)' : 'rgba(255,255,255,.03)'; x.fillRect(rnd() * W, rnd() * H, 4, 4); }
    // calles
    x.fillStyle = '#2b302e';
    [250, 650, 1050, 1450].forEach(function (y) { x.fillRect(0, y - 45, W, 90); });
    [300, 900, 1500, 2100].forEach(function (xx) { x.fillRect(xx - 45, 0, 90, H); });
    x.strokeStyle = 'rgba(255,200,80,.35)'; x.setLineDash([30, 30]); x.lineWidth = 4;
    [250, 650, 1050, 1450].forEach(function (y) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); });
    [300, 900, 1500, 2100].forEach(function (xx) { x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, H); x.stroke(); });
    x.setLineDash([]);
    // manzanas con edificios
    var xs = [0, 345, 945, 1545, 2145], xe = [255, 855, 1455, 2055, W], ys = [0, 295, 695, 1095, 1495], ye = [205, 605, 1005, 1405, H];
    for (var a = 0; a < 5; a++) for (var b = 0; b < 5; b++) {
      var bx = xs[a] + 30, by = ys[b] + 30, bw = xe[a] - xs[a] - 60, bh = ye[b] - ys[b] - 60;
      if (bw < 80 || bh < 80) continue;
      var n = 1 + (rnd() * 2 | 0);
      for (var e = 0; e < n; e++) {
        var ew = bw / n - 20, ed = { x: bx + e * (bw / n), y: by, w: ew, h: bh * (0.55 + rnd() * 0.35) };
        edificios.push(ed);
        x.fillStyle = '#0c0f10'; x.fillRect(ed.x + 10, ed.y + 10, ed.w, ed.h);
        x.fillStyle = ['#2c3436', '#333a33', '#3a3530'][e % 3]; x.fillRect(ed.x, ed.y, ed.w, ed.h);
        x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 3; x.strokeRect(ed.x + 8, ed.y + 8, ed.w - 16, ed.h - 16);
        for (var v = 0; v < 6; v++) { x.fillStyle = rnd() < .35 ? 'rgba(255,190,90,.75)' : 'rgba(0,0,0,.4)'; x.fillRect(ed.x + 14 + rnd() * (ed.w - 40), ed.y + 14 + rnd() * (ed.h - 40), 16, 12); }
      }
      // sacos de arena y contenedores
      x.fillStyle = '#5a5338'; for (var s = 0; s < 3; s++) { x.beginPath(); x.ellipse(bx + rnd() * bw, by + bh - 10 - rnd() * 20, 22, 10, 0, 0, 7); x.fill(); }
      if (rnd() < .6) { x.fillStyle = ['#2d4a3a', '#5a3a28', '#2a3a5a'][a % 3]; x.fillRect(bx + bw - 120, by + bh - 50, 110, 40); }
      if (rnd() < .5) fuegos.push({ x: bx + 20 + rnd() * (bw - 40), y: by + bh + 15 });
    }
    // zonas
    x.font = 'bold 26px Rajdhani, sans-serif'; x.textAlign = 'center';
    C.zonas.forEach(function (z) {
      x.strokeStyle = 'rgba(155,217,74,.45)'; x.lineWidth = 3; x.setLineDash([12, 10]); x.beginPath(); x.arc(z.x, z.y, 120, 0, 7); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(155,217,74,.8)'; x.fillText(z.nombre, z.x, z.y - 132);
    });
    for (var f = 0; f < 4; f++) focos.push({ x: 300 + f * 650, y: 60, a: f, v: 0.4 + f * 0.1 });
  })();
  function choca(x, y) {
    for (var i = 0; i < edificios.length; i++) { var e = edificios[i]; if (x > e.x - 14 && x < e.x + e.w + 14 && y > e.y - 14 && y < e.y + e.h + 14) return true; }
    return false;
  }
  // Recuerdos dentro de un edificio se acercan a su puerta (se colocan en la calle más cercana)
  C.fotos.concat(C.placas).forEach(function (o) { var t = 0; while (choca(o.x, o.y) && t++ < 60) o.y += 12; });
  if (choca(C.extraccion.x, C.extraccion.y)) C.extraccion.y = 1050;

  /* ---------- Controles ---------- */
  cv.addEventListener('click', function (e) {
    if (!jugando || Museo.modalAbierto) return;
    j.objetivo = { x: cam.x + (e.clientX - innerWidth / 2), y: cam.y + (e.clientY - innerHeight / 2) };
  });
  var btnV = document.getElementById('btnVision');
  function alternarVision() { vision = !vision; btnV.textContent = vision ? '👁️ VISIÓN NORMAL' : '🌙 VISIÓN NOCTURNA'; Museo.sonido('click'); }
  btnV.onclick = alternarVision;
  addEventListener('keydown', function (e) { if (e.code === 'KeyV' && jugando) alternarVision(); });

  /* ---------- Bucle ---------- */
  var ult = performance.now();
  requestAnimationFrame(function bucle(t) {
    var dt = Math.min(0.05, (t - ult) / 1000); ult = t;
    if (jugando && !Museo.modalAbierto) mover(dt);
    cam.x += (j.x - cam.x) * Math.min(1, dt * 5); cam.y += (j.y - cam.y) * Math.min(1, dt * 5);
    dibujar(t / 1000);
    requestAnimationFrame(bucle);
  });

  function mover(dt) {
    var T = Museo.teclas, dx = (T.der ? 1 : 0) - (T.izq ? 1 : 0), dy = (T.abajo ? 1 : 0) - (T.arriba ? 1 : 0);
    if (dx || dy) j.objetivo = null;
    else if (j.objetivo) { var ox = j.objetivo.x - j.x, oy = j.objetivo.y - j.y, d = Math.hypot(ox, oy); if (d < 8) j.objetivo = null; else { dx = ox / d; dy = oy / d; } }
    if (dx || dy) {
      var l = Math.hypot(dx, dy), v = 300 * dt, nx = j.x + dx / l * v, ny = j.y + dy / l * v;
      if (!choca(nx, j.y)) j.x = Math.max(20, Math.min(W - 20, nx)); else j.objetivo = null;
      if (!choca(j.x, ny)) j.y = Math.max(20, Math.min(H - 20, ny)); else j.objetivo = null;
      j.dir = Math.atan2(dy, dx); j.paso += dt * 10;
    }
    // recoger
    C.fotos.forEach(function (f, i) {
      if (!est.fotos[i] && Math.hypot(f.x - j.x, f.y - j.y) < 55) {
        est.fotos[i] = true; guardar(); Museo.sonido('brillo'); j.objetivo = null;
        Museo.modal({ titulo: '📷 ' + Museo.esc(f.titulo), clase: 'op', html: Museo.img(f.foto, f.titulo) + '<p style="text-align:center">' + Museo.esc(f.texto) + '</p>', alCerrar: progreso });
      }
    });
    C.placas.forEach(function (p, i) {
      if (!est.placas[i] && Math.hypot(p.x - j.x, p.y - j.y) < 55) {
        est.placas[i] = true; guardar(); Museo.sonido('moneda'); j.objetivo = null;
        Museo.modal({ titulo: '🏷️ ' + Museo.esc(p.nombre), clase: 'op', html: '<p style="text-align:center;font-size:1.25rem">' + Museo.esc(p.texto) + '</p>', alCerrar: progreso });
      }
    });
    if (extraccionLista && !terminado && Math.hypot(C.extraccion.x - j.x, C.extraccion.y - j.y) < 70) final();
  }
  function guardar() { Museo.estadoSala(10, { fotos: est.fotos, placas: est.placas }); hud(); }
  function cuenta(o) { return Object.keys(o).length; }
  function progreso() {
    var nf = cuenta(est.fotos), np = cuenta(est.placas);
    if (nf === C.fotos.length && np === C.placas.length && !extraccionLista) {
      extraccionLista = true; hud();
      radio('Todos los recuerdos asegurados. Dirígete al punto de extracción (bengala verde).');
    } else radio('Recuerdos: ' + nf + '/' + C.fotos.length + ' fotos · ' + np + '/' + C.placas.length + ' placas');
  }
  var tRadio;
  function radio(t) { var r = document.getElementById('radio'); r.textContent = '📻 ' + t; r.classList.add('visible'); clearTimeout(tRadio); tRadio = setTimeout(function () { r.classList.remove('visible'); }, 4200); }
  function hud() {
    var nf = cuenta(est.fotos), np = cuenta(est.placas);
    extraccionLista = extraccionLista || (nf === C.fotos.length && np === C.placas.length);
    var it = function (ok, t) { return '<div class="' + (ok ? 'ok' : '') + '">' + (ok ? '☑' : '☐') + ' ' + t + '</div>'; };
    document.getElementById('objetivos').innerHTML = '<h4>OBJETIVOS</h4>' + it(nf === C.fotos.length, 'Fotografías ' + nf + '/' + C.fotos.length) +
      it(np === C.placas.length, 'Placas de momentos ' + np + '/' + C.placas.length) + it(terminado, 'Llegar a la extracción' + (extraccionLista ? ' (¡activa!)' : ''));
  }

  /* ---------- Dibujo ---------- */
  function dibujar(t) {
    var vw = innerWidth, vh = innerHeight;
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.fillStyle = '#05080a'; g.fillRect(0, 0, vw, vh);
    var ox = vw / 2 - cam.x, oy = vh / 2 - cam.y;
    g.save(); g.translate(ox, oy);
    var sx = Math.max(0, cam.x - vw / 2), sy = Math.max(0, cam.y - vh / 2), sw = Math.min(W - sx, vw + 2), sh = Math.min(H - sy, vh + 2);
    if (sw > 0 && sh > 0) g.drawImage(fondo, sx, sy, sw, sh, sx, sy, sw, sh);
    // fogatas
    fuegos.forEach(function (f) {
      var r = 40 + Math.sin(t * 9 + f.x) * 5, gr = g.createRadialGradient(f.x, f.y, 2, f.x, f.y, r * 2.4);
      gr.addColorStop(0, 'rgba(255,200,90,.9)'); gr.addColorStop(0.3, 'rgba(255,110,30,.35)'); gr.addColorStop(1, 'rgba(255,90,0,0)');
      g.fillStyle = gr; g.fillRect(f.x - r * 2.4, f.y - r * 2.4, r * 4.8, r * 4.8);
    });
    // objetos
    var pulso = 1 + Math.sin(t * 5) * 0.12;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    C.fotos.forEach(function (f, i) { if (!est.fotos[i]) { brillo(f.x, f.y, 'rgba(255,120,160,.5)'); g.font = (30 * pulso) + 'px serif'; g.fillText('📷', f.x, f.y); } });
    C.placas.forEach(function (p, i) { if (!est.placas[i]) { brillo(p.x, p.y, 'rgba(155,217,74,.45)'); g.font = (26 * pulso) + 'px serif'; g.fillText('🏷️', p.x, p.y); } });
    if (extraccionLista && !terminado) {
      var e = C.extraccion; brillo(e.x, e.y, 'rgba(80,255,120,.6)', 140);
      for (var k = 0; k < 10; k++) { g.fillStyle = 'rgba(120,255,140,' + (0.25 - k * 0.02) + ')'; g.beginPath(); g.arc(e.x + Math.sin(t + k) * 14, e.y - k * 22 - (t * 40 % 22), 20 + k * 3, 0, 7); g.fill(); }
      g.font = 'bold 22px Rajdhani, sans-serif'; g.fillStyle = '#9f9'; g.fillText('EXTRACCIÓN', e.x, e.y + 50);
    }
    // jugador
    g.save(); g.translate(j.x, j.y); g.rotate(j.dir);
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(4, 6, 20, 14, 0, 0, 7); g.fill();
    g.fillStyle = '#4b5a3a'; g.beginPath(); g.ellipse(0, 0, 18, 22, 0, 0, 7); g.fill();
    g.fillStyle = '#6b7a4a'; g.beginPath(); g.arc(2, 0, 12, 0, 7); g.fill();
    g.fillStyle = '#ff6f9c'; g.font = '12px serif'; g.fillText('❤', 2, 1);
    var bp = Math.sin(j.paso) * 4; g.fillStyle = '#3a4430'; g.fillRect(12, -16 + bp, 10, 8); g.fillRect(12, 8 - bp, 10, 8);
    g.restore();
    // focos que barren
    focos.forEach(function (f) {
      var a = Math.PI / 2 + Math.sin(t * f.v + f.a) * 0.9;
      g.fillStyle = 'rgba(220,235,255,.06)';
      g.beginPath(); g.moveTo(f.x, f.y); g.arc(f.x, f.y, 1300, a - 0.12, a + 0.12); g.closePath(); g.fill();
    });
    g.restore();
    // oscuridad nocturna con linterna
    var o = oscuro.getContext('2d');
    o.setTransform(DPR, 0, 0, DPR, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, vw, vh);
    o.fillStyle = vision ? 'rgba(0,25,0,.45)' : 'rgba(2,4,10,.82)'; o.fillRect(0, 0, vw, vh);
    o.globalCompositeOperation = 'destination-out';
    var px = j.x + ox, py = j.y + oy, R = vision ? 520 : 260;
    var lg = o.createRadialGradient(px, py, R * 0.2, px, py, R); lg.addColorStop(0, 'rgba(0,0,0,1)'); lg.addColorStop(1, 'rgba(0,0,0,0)');
    o.fillStyle = lg; o.fillRect(px - R, py - R, R * 2, R * 2);
    fuegos.forEach(function (f) { var fx = f.x + ox, fy = f.y + oy; if (fx < -200 || fy < -200 || fx > vw + 200 || fy > vh + 200) return;
      var fg = o.createRadialGradient(fx, fy, 10, fx, fy, 150); fg.addColorStop(0, 'rgba(0,0,0,.8)'); fg.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = fg; o.fillRect(fx - 150, fy - 150, 300, 300); });
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(oscuro, 0, 0);
    if (vision) { g.fillStyle = 'rgba(40,255,80,.12)'; g.fillRect(0, 0, cv.width, cv.height); }
    if (jugando) minimapa(t);
  }
  function brillo(x, y, c, r) { r = r || 60; var gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  var miniBase = null;
  function minimapa(t) {
    var m = document.getElementById('minimapa'), x = m.getContext('2d'), s = 190 / W;
    if (!miniBase) { miniBase = document.createElement('canvas'); miniBase.width = 190; miniBase.height = 132; var mb = miniBase.getContext('2d'); mb.drawImage(fondo, 0, 0, 190, 132); mb.fillStyle = 'rgba(0,30,10,.45)'; mb.fillRect(0, 0, 190, 132); }
    x.drawImage(miniBase, 0, 0);
    C.zonas.forEach(function (z) { x.strokeStyle = 'rgba(155,217,74,.7)'; x.beginPath(); x.arc(z.x * s, z.y * s, 6, 0, 7); x.stroke(); });
    if (extraccionLista && Math.floor(t * 3) % 2) { x.fillStyle = '#5f5'; x.beginPath(); x.arc(C.extraccion.x * s, C.extraccion.y * s, 5, 0, 7); x.fill(); }
    x.fillStyle = '#fff'; x.beginPath(); x.arc(j.x * s, j.y * s, 3.5, 0, 7); x.fill();
  }

  /* ---------- Final: corazón de bengalas ---------- */
  function final() {
    terminado = true; jugando = false; hud();
    document.getElementById('hud').classList.add('oculto');
    var c = document.querySelector('.cruceta'); if (c) c.remove();
    document.getElementById('final').classList.add('activa');
    document.getElementById('finalMensaje').textContent = C.final.mensaje;
    document.getElementById('fotoFinal').innerHTML = Museo.img(C.final.foto, 'Nosotros');
    document.getElementById('fraseFinal').textContent = '“' + C.final.frase + '”';
    Museo.sonido('exito'); bengalas();
    est.completada = true; Museo.estadoSala(10, { completada: true });
    setTimeout(function () { Museo.completar(10, '¡Misión cumplida: el destino nos encontró!'); }, 5000);
  }
  document.getElementById('btnRepetir').onclick = function () {
    Museo.estadoSala(10, { fotos: {}, placas: {} }); location.reload();
  };
  function bengalas() {
    var b = document.getElementById('bengalas'), x = b.getContext('2d'), ps = [];
    b.width = innerWidth; b.height = innerHeight;
    var cx = b.width / 2, cy = b.height * 0.42, esc = Math.min(b.width, b.height) / 40;
    for (var i = 0; i < 120; i++) {
      var a = i / 120 * Math.PI * 2;
      var hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
      ps.push({ x: cx + (Math.random() - .5) * 40, y: b.height + 20, tx: cx + hx * esc, ty: cy + hy * esc, d: Math.random() * 1.2 });
    }
    var t0 = performance.now();
    (function anim(t) {
      var k = (t - t0) / 1000;
      x.fillStyle = 'rgba(2,3,4,.25)'; x.fillRect(0, 0, b.width, b.height);
      ps.forEach(function (p) {
        var e = Math.min(1, Math.max(0, (k - p.d) / 1.6)), s = 1 - Math.pow(1 - e, 3);
        var px = p.x + (p.tx - p.x) * s, py = p.y + (p.ty - p.y) * s + (e >= 1 ? Math.sin(k * 3 + p.d * 9) * 2 : 0);
        x.fillStyle = e >= 1 ? 'rgba(255,' + (80 + (p.d * 100 | 0)) + ',120,1)' : 'rgba(255,220,150,1)';
        x.beginPath(); x.arc(px, py, e >= 1 ? 3.2 : 2.2, 0, 7); x.fill();
      });
      if (document.getElementById('final').classList.contains('activa')) requestAnimationFrame(anim);
    })(t0);
  }
})();
