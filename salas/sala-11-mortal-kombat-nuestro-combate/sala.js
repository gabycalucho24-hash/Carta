/* SALA 11 · NUESTRO COMBATE FAVORITO */
(function () {
  var C = window.SALA11, PJ = C.personajes.slice();
  var est = Museo.estadoSala(11);
  est.amuletos = est.amuletos || {};
  var combate = null, escenario = C.escenarios[0], combo = [];
  var COMBO = C.amuletos.map(function (a) { return a.paso; }).concat(['❤']);

  Museo.iniciarSala({ numero: 11, romano: 'XI', titulo: 'Nuestro combate favorito', musica: C.musica, volumen: 0.3 });
  document.getElementById('tituloTxt').textContent = C.titulo;
  document.getElementById('subTxt').textContent = C.subtitulo;
  brasas();

  function ir(id) {
    document.querySelectorAll('.pantalla').forEach(function (p) { p.classList.toggle('activa', p.id === id); });
    if (id !== 'pelea' && combate) { combate.destruir(); combate = null; }
    document.body.classList.toggle('en-combate', id === 'pelea');
  }
  document.getElementById('btnEmpezar').onclick = function () { Museo.sonido('tocar'); ir('seleccion'); pintarSel(); };

  /* ---------- Amuletos escondidos (revelan el combo secreto) ---------- */
  document.querySelectorAll('.amuleto').forEach(function (b) {
    var a = C.amuletos.filter(function (x) { return x.id === b.dataset.id; })[0];
    b.dataset.icono = a.icono;
    if (est.amuletos[a.id]) b.classList.add('visto');
    b.onclick = function () {
      est.amuletos[a.id] = true; Museo.estadoSala(11, { amuletos: est.amuletos });
      b.classList.add('visto'); Museo.sonido('brillo');
      Museo.modal({ titulo: a.icono + ' Amuleto encontrado', clase: 'mk', html: '<p style="text-align:center">' + Museo.esc(a.pista) + '</p>' });
      hud();
    };
  });
  function hud() {
    var n = Object.keys(est.amuletos).length;
    document.getElementById('hudAmuletos').innerHTML = '🔮 Amuletos escondidos: ' + n + ' / ' + C.amuletos.length +
      (n ? '<br>Combo: ' + C.amuletos.map(function (a) { return est.amuletos[a.id] ? a.paso : '?'; }).join(' ') + ' ❤' : '');
  }
  hud();

  /* ---------- Selección ---------- */
  function pintarSel() {
    [0, 1].forEach(function (i) {
      var p = PJ[i], s = document.getElementById(i ? 'slotP2' : 'slotP1');
      s.style.setProperty('--c', p.color);
      s.innerHTML = '<div class="jugador">PLAYER ' + (i + 1) + '</div>' + Museo.img(p.foto, p.nombre) + '<h3>' + Museo.esc(p.nombre) + '</h3><div class="tit">' + Museo.esc(p.titulo) + '</div><p>' + Museo.esc(p.descripcion) + '</p>';
    });
  }
  document.getElementById('btnCambiar').onclick = function () { PJ.reverse(); Museo.sonido('click'); pintarSel(); };
  document.getElementById('btnEscenario').onclick = function () { ir('escenarios'); pintarEsc(); };

  /* ---------- Escenarios ---------- */
  var DECO = {
    templo: 'radial-gradient(ellipse at 50% 120%, rgba(255,120,0,.8), transparent 60%), repeating-linear-gradient(90deg, transparent 0 60px, rgba(0,0,0,.4) 60px 80px)',
    portal: 'radial-gradient(circle at 50% 45%, #fff 0 4%, #c77dff 8%, rgba(138,43,226,.5) 20%, transparent 40%)',
    puente: 'linear-gradient(transparent 60%, #4a1a00 60% 66%, transparent 66%), radial-gradient(ellipse at 50% 110%, #ff3d00, transparent 60%)',
    bosque: 'radial-gradient(circle at 20% 40%, #ffd76a 0 3px, transparent 4px), radial-gradient(circle at 70% 30%, #ffd76a 0 3px, transparent 4px), radial-gradient(circle at 45% 55%, #ffd76a 0 3px, transparent 4px), linear-gradient(transparent 70%, #021008 70%)'
  };
  function pintarEsc() {
    var l = document.getElementById('listaEsc');
    l.innerHTML = C.escenarios.map(function (e, i) {
      return '<button class="esc" data-i="' + i + '" style="--fondo:linear-gradient(' + e.colores[0] + ',' + e.colores[1] + ');--acento:' + e.colores[1] + ';--deco:' + DECO[e.id] + '"><i></i><b>' + Museo.esc(e.nombre) + '</b></button>';
    }).join('');
    l.querySelectorAll('.esc').forEach(function (b) { b.onclick = function () { escenario = C.escenarios[+b.dataset.i]; pelear(); }; });
  }

  /* ---------- Combate ---------- */
  function pelear() {
    ir('pelea'); Museo.sonido('tocar');
    combate = new Combate({
      contenedor: document.getElementById('pelea'),
      p1: datos(PJ[0]), p2: datos(PJ[1]), dosJugadores: document.getElementById('dosJ').checked,
      frases: C.frases, iconoEspecial: PJ[0].emblema === '🔥' ? '🔥' : '⚡', fondo: fondoEscenario, colorBanner: '#ffcf4a',
      alTerminar: function (r) { setTimeout(function () { victoria(r); }, 1200); }
    });
  }
  function datos(p) { return { nombre: p.nombre, foto: p.foto, color: p.color, color2: p.color2, guante: p.guante, faja: p.faja, emblema: p.emblema, especial: p.especial, accesorio: p.accesorio }; }

  var cache = {};
  function fondoEscenario(g, t, W, H, PISO) {
    var id = escenario.id;
    if (!cache[id]) {
      var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
      var gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, escenario.colores[0]); gr.addColorStop(1, escenario.colores[1]);
      x.fillStyle = gr; x.fillRect(0, 0, W, H);
      if (id === 'templo') {
        x.fillStyle = 'rgba(0,0,0,.55)';
        for (var i = 0; i < 6; i++) { x.fillRect(80 + i * 220, 120, 60, PISO - 120); x.fillRect(60 + i * 220, 100, 100, 30); }
        x.fillStyle = '#2a0a00'; x.fillRect(0, PISO, W, H - PISO);
      } else if (id === 'portal') {
        for (var s = 0; s < 200; s++) { x.fillStyle = 'rgba(255,255,255,' + Math.random() + ')'; x.fillRect(Math.random() * W, Math.random() * PISO, 2, 2); }
        x.fillStyle = '#140830'; x.fillRect(0, PISO, W, H - PISO);
      } else if (id === 'puente') {
        x.fillStyle = '#ff3d00'; x.fillRect(0, PISO + 40, W, H);
        x.fillStyle = '#3a1a08'; x.fillRect(0, PISO - 10, W, 50);
        x.fillStyle = '#2a1004'; for (var k = 0; k < W; k += 70) x.fillRect(k, PISO - 10, 8, 50);
      } else {
        x.fillStyle = '#021008';
        for (var a = 0; a < 14; a++) { x.beginPath(); x.moveTo(a * 100, PISO); x.lineTo(a * 100 + 50, 150 + (a % 3) * 60); x.lineTo(a * 100 + 100, PISO); x.fill(); }
        x.fillStyle = '#04200f'; x.fillRect(0, PISO, W, H - PISO);
      }
      cache[id] = c;
    }
    g.drawImage(cache[id], 0, 0);
    if (id === 'portal') {
      g.save(); g.translate(W / 2, 260); g.rotate(t * 0.6);
      for (var r = 0; r < 5; r++) { g.strokeStyle = 'rgba(199,125,255,' + (0.6 - r * 0.1) + ')'; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 60 + r * 30, 30 + r * 18, r, 0, 7); g.stroke(); }
      g.restore();
    } else {
      // llamas / luciérnagas
      for (var f = 0; f < 22; f++) {
        var fx = (f * 61 + Math.sin(t + f) * 20) % W, fy = (id === 'bosque' ? 200 + (f * 37) % 300 : PISO - ((t * 90 + f * 47) % 420));
        g.fillStyle = id === 'bosque' ? 'rgba(255,215,106,' + (0.4 + 0.4 * Math.sin(t * 3 + f)) + ')' : 'rgba(255,' + (120 + f * 5) + ',0,.7)';
        g.beginPath(); g.arc(fx, fy, id === 'bosque' ? 4 : 5, 0, 7); g.fill();
      }
    }
  }

  /* ---------- Victoria + combo secreto ---------- */
  function victoria(r) {
    ir('victoria'); Museo.sonido('exito'); Museo.corazones(40);
    var g = PJ[r.ganador];
    document.getElementById('gana').textContent = '¡' + g.nombre.toUpperCase() + ' GANA!';
    document.getElementById('fotoGanador').innerHTML = Museo.img(g.foto, g.nombre);
    document.getElementById('fraseFinal').textContent = '“' + C.final + '”';
    combo = []; pintarCombo();
    var n = Object.keys(est.amuletos).length;
    document.getElementById('comboPista').textContent = est.secreto ? '✔ Ya desbloqueaste el Abrazo Final. ¡Puedes repetirlo!' :
      (n < C.amuletos.length ? '🔒 Recompensa secreta: encuentra los ' + C.amuletos.length + ' amuletos escondidos (' + n + '/' + C.amuletos.length + ') para conocer el combo. Termina con ❤' :
        '🔓 Ya conoces el combo. Introdúcelo para el movimiento secreto:');
    est.peleado = true; Museo.estadoSala(11, { peleado: true });
    revisar();
  }
  function pintarCombo() { document.getElementById('comboEntrada').textContent = combo.join(' ') || '· · · ·'; }
  function pulsar(k) {
    combo.push(k); if (combo.length > COMBO.length) combo.shift(); pintarCombo(); Museo.sonido('click');
    if (combo.join('') === COMBO.join('')) {
      est.secreto = true; Museo.estadoSala(11, { secreto: true });
      Museo.sonido('exito'); Museo.corazones(70);
      Museo.modal({ titulo: '🤗 ¡ABRAZO FINAL!', clase: 'mk', html: '<div style="text-align:center;font-size:70px">🫂</div>' + Museo.parrafos(C.mensajeSecreto), alCerrar: revisar });
      combo = []; pintarCombo();
    }
  }
  document.querySelectorAll('.combo-botones button').forEach(function (b) { b.onclick = function () { pulsar(b.dataset.k); }; });
  addEventListener('keydown', function (e) {
    if (!document.getElementById('victoria').classList.contains('activa') || Museo.modalAbierto) return;
    var m = { ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Enter: '❤', Space: '❤' }[e.code];
    if (m) { e.preventDefault(); pulsar(m); }
  });
  function revisar() { if (est.peleado && est.secreto) Museo.completar(11, '¡Dominaste nuestro combate favorito!'); }
  document.getElementById('btnOtra').onclick = function () { ir('seleccion'); pintarSel(); };

  /* ---------- Brasas de fondo ---------- */
  function brasas() {
    var c = document.getElementById('brasas'), x = c.getContext('2d'), ps = [];
    function tam() { c.width = innerWidth; c.height = innerHeight; } tam(); addEventListener('resize', tam);
    for (var i = 0; i < 45; i++) ps.push({ x: Math.random(), y: Math.random(), v: 0.0008 + Math.random() * 0.002, r: 1 + Math.random() * 2.5, f: Math.random() * 6 });
    (function d(t) {
      if (!document.body.classList.contains('en-combate')) {
        x.clearRect(0, 0, c.width, c.height);
        ps.forEach(function (p) { p.y -= p.v; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
          x.fillStyle = 'rgba(255,' + (120 + (p.f * 20 | 0)) + ',40,' + (0.5 + 0.4 * Math.sin(t / 300 + p.f)) + ')';
          x.beginPath(); x.arc((p.x + Math.sin(t / 900 + p.f) * 0.01) * c.width, p.y * c.height, p.r, 0, 7); x.fill(); });
      }
      requestAnimationFrame(d);
    })(0);
  }
})();
