/* SALA 9 · THE LOVE CHAMPIONSHIP */
(function () {
  var C = window.SALA9, P = C.peleadores;
  var est = Museo.estadoSala(9);
  est.encontrados = est.encontrados || {};
  var elegido = 0, combate = null;

  Museo.iniciarSala({ numero: 9, romano: 'IX', titulo: 'The Love Championship', musica: C.musica, volumen: 0.3 });

  function ir(id) {
    document.querySelectorAll('.pantalla').forEach(function (p) { p.classList.toggle('activa', p.id === id); });
    if (id !== 'pelea' && combate) { combate.destruir(); combate = null; }
    document.body.classList.toggle('en-combate', id === 'pelea');
  }

  /* ---------- 1. Transmisión ---------- */
  document.getElementById('evento').textContent = C.evento;
  document.getElementById('titulo').textContent = C.titulo;
  document.getElementById('lema').textContent = C.lema;
  document.getElementById('ticker').textContent = C.ticker.join('   •   ');
  document.getElementById('miniP1').innerHTML = Museo.img(P[0].foto, P[0].nombre);
  document.getElementById('miniP2').innerHTML = Museo.img(P[1].foto, P[1].nombre);
  document.getElementById('btnEntrar').onclick = function () { Museo.sonido('exito'); ovacion(); ir('arena'); };

  /* ---------- 2. Arena ---------- */
  Museo.escenario(document.getElementById('estadio'), 1600, 900);
  var jumbos = [document.getElementById('jumboIzq'), document.getElementById('jumboDer')];
  var fotosJumbo = [P[0].foto, P[1].foto].concat(C.coleccionables.filter(function (c) { return c.foto; }).map(function (c) { return c.foto; }));
  var rotulos = [P[0].nombre.toUpperCase() + ' ' + P[0].apodo, P[1].nombre.toUpperCase() + ' ' + P[1].apodo, C.lema];
  var iJ = 0;
  function rotarJumbos() {
    jumbos.forEach(function (j, k) {
      var n = (iJ + k) % fotosJumbo.length;
      j.innerHTML = Museo.img(fotosJumbo[n], '') + '<div class="rotulo">' + Museo.esc(rotulos[n % rotulos.length]) + '</div>';
    });
    iJ++;
  }
  rotarJumbos(); setInterval(rotarJumbos, 4000);
  publico();

  document.querySelectorAll('.secreto').forEach(function (b) {
    var id = b.dataset.id;
    if (est.encontrados[id]) b.classList.add('encontrado'), b.style.display = 'none';
    b.onclick = function () {
      var c = C.coleccionables.filter(function (x) { return x.id === id; })[0];
      est.encontrados[id] = true; Museo.estadoSala(9, { encontrados: est.encontrados });
      b.classList.add('encontrado'); Museo.sonido('brillo');
      Museo.modal({ titulo: c.icono + ' ' + Museo.esc(c.nombre), clase: 'ufc', html: (c.foto ? Museo.img(c.foto, c.nombre) : '') + '<p style="text-align:center">' + Museo.esc(c.texto) + '</p>',
        alCerrar: revisarColeccion });
      hudColeccion();
    };
  });
  function hudColeccion() {
    var n = Object.keys(est.encontrados).length;
    document.getElementById('hudColeccion').innerHTML = '🔎 OBJETOS ESCONDIDOS EN EL OCTÁGONO: <b>' + n + ' / 3</b>' +
      (n < 3 ? '<br><small>Pista: mira las pantallas, la lona y el borde de la jaula</small>' : '<br><small>¡Dedicatoria desbloqueada!</small>');
  }
  function revisarColeccion() {
    if (Object.keys(est.encontrados).length === 3 && !est.dedicatoriaVista) {
      est.dedicatoriaVista = true; Museo.estadoSala(9, { dedicatoriaVista: true });
      Museo.corazones(40); Museo.sonido('exito');
      Museo.modal({ titulo: '🏅 Dedicatoria especial', clase: 'ufc', html: '<p style="text-align:center;font-size:1.3rem;font-style:italic">' + Museo.esc(C.dedicatoria) + '</p>', alCerrar: revisarCompleta });
    }
  }
  hudColeccion();
  document.getElementById('cinturonPedestal').onclick = function () {
    Museo.modal({ titulo: '🏆 El cinturón', clase: 'ufc', html: '<p style="text-align:center">Este cinturón no se gana con golpes… se gana terminando el combate. ¿Te atreves?</p>' });
  };
  document.getElementById('btnPresentar').onclick = presentacion;
  document.getElementById('btnPelear').onclick = function () { ir('seleccion'); pintarSelector(); };

  /* ---------- 3. Presentación ---------- */
  function presentacion() {
    ir('presentacion'); Museo.sonido('tocar'); ovacion();
    document.getElementById('tarjetas').innerHTML = P.map(function (p) {
      return '<article class="tarjeta-p" style="--c:' + p.color + '"><div class="esquina">' + Museo.esc(p.esquina) + '</div><div class="foto-p">' + Museo.img(p.foto, p.nombre) + '</div>' +
        '<div class="cuerpo-p"><h3>' + Museo.esc(p.nombre) + '</h3><div class="apodo">' + Museo.esc(p.apodo) + '</div><div class="record">RÉCORD ' + Museo.esc(p.record) + '</div>' +
        p.stats.map(function (s) { return '<div class="stat">' + Museo.esc(s.nombre) + ' · ' + s.valor + '<i><b data-v="' + s.valor + '"></b></i></div>'; }).join('') +
        '<ul class="datos-p">' + p.datos.map(function (d) { return '<li>' + Museo.esc(d) + '</li>'; }).join('') + '</ul><p class="frase-p">“' + Museo.esc(p.frase) + '”</p></div></article>';
    }).join('');
    setTimeout(function () { document.querySelectorAll('.stat b').forEach(function (b) { b.style.width = b.dataset.v + '%'; }); }, 700);
  }
  document.getElementById('btnVolverArena1').onclick = function () { ir('arena'); };

  /* ---------- 4. Selección ---------- */
  function pintarSelector() {
    var s = document.getElementById('selector');
    s.innerHTML = P.map(function (p, i) {
      return '<button class="opcion-p ' + (i === elegido ? 'elegido' : '') + '" data-i="' + i + '">' + Museo.img(p.foto, p.nombre) + '<b>' + Museo.esc(p.nombre) + '</b><small>' + (i === elegido ? 'JUGADOR 1' : 'RIVAL') + '</small></button>';
    }).join('');
    s.querySelectorAll('.opcion-p').forEach(function (b) { b.onclick = function () { elegido = +b.dataset.i; Museo.sonido('click'); pintarSelector(); }; });
  }
  document.getElementById('btnComenzar').onclick = function () {
    var dos = document.querySelector('input[name=modo]:checked').value === '2';
    ir('pelea'); Museo.sonido('tocar');
    combate = new Combate({
      contenedor: document.getElementById('pelea'),
      p1: datos(P[elegido]), p2: datos(P[1 - elegido]), dosJugadores: dos,
      frases: C.frases, iconoEspecial: '💋', fondo: fondoOctagono, colorBanner: '#f5c542',
      alTerminar: function (r) { setTimeout(function () { campeon(r); }, 1200); }
    });
  };
  function datos(p) { return { nombre: p.nombre, foto: p.foto, color: p.color, color2: p.color2, guante: p.guante, faja: p.faja, emblema: p.emblema, especial: p.especial }; }

  /* ---------- 6. El verdadero campeón ---------- */
  function campeon(r) {
    ir('campeon'); ovacion(); Museo.sonido('exito');
    document.getElementById('resultado').innerHTML = 'Ganador por decisión del corazón<b>' + Museo.esc(r.nombre) + '</b>' +
      'Rondas ' + r.victorias[0] + ' - ' + r.victorias[1] + ' · Puntos ' + r.puntos[0] + ' - ' + r.puntos[1];
    document.getElementById('nombresCinturon').textContent = P[0].nombre + ' & ' + P[1].nombre;
    document.getElementById('textoCinturon').textContent = C.final.cinturon;
    document.getElementById('mensajeFinal').textContent = '“' + C.final.mensaje + '”';
    setTimeout(function () { Museo.corazones(60); }, 3000);
    confeti();
    est.peleaTerminada = true; Museo.estadoSala(9, { peleaTerminada: true });
    revisarCompleta();
  }
  function revisarCompleta() {
    if (est.peleaTerminada && Object.keys(est.encontrados).length === 3) Museo.completar(9, '¡Son los campeones del amor!');
    else if (est.peleaTerminada) setTimeout(function () { Museo.toast('🔎 Aún hay objetos escondidos en el octágono (' + Object.keys(est.encontrados).length + '/3)'); }, 5200);
  }
  document.getElementById('btnRevancha').onclick = function () { ir('seleccion'); pintarSelector(); };
  document.getElementById('btnVolverArena2').onclick = function () { ir('arena'); };

  /* ---------- Fondo del combate: octágono ---------- */
  var fondoCache = null;
  function fondoOctagono(g, t, W, H, PISO) {
    if (!fondoCache) {
      fondoCache = document.createElement('canvas'); fondoCache.width = W; fondoCache.height = H;
      var x = fondoCache.getContext('2d');
      var gr = x.createRadialGradient(W / 2, 200, 50, W / 2, 300, 900); gr.addColorStop(0, '#2a3348'); gr.addColorStop(1, '#05060a');
      x.fillStyle = gr; x.fillRect(0, 0, W, H);
      for (var fila = 0; fila < 7; fila++) for (var i = 0; i < 46; i++) {
        var px = i * 29 + (fila % 2) * 14, py = 140 + fila * 34;
        x.fillStyle = 'rgba(' + (20 + fila * 6) + ',' + (24 + fila * 6) + ',' + (34 + fila * 8) + ',1)';
        x.beginPath(); x.arc(px, py, 11, 0, 7); x.fill(); x.fillRect(px - 13, py + 8, 26, 26);
      }
      // lona en perspectiva
      x.fillStyle = '#cfd6e2';
      x.beginPath(); x.moveTo(180, PISO + 110); x.lineTo(1100, PISO + 110); x.lineTo(1260, PISO - 10); x.lineTo(1150, PISO - 120); x.lineTo(130, PISO - 120); x.lineTo(20, PISO - 10); x.closePath(); x.fill();
      x.fillStyle = 'rgba(225,6,0,.45)'; x.font = '900 64px Impact, sans-serif'; x.textAlign = 'center'; x.fillText('THE LOVE CHAMPIONSHIP', W / 2, PISO + 40);
      // reja del fondo
      x.strokeStyle = 'rgba(0,0,0,.65)'; x.lineWidth = 2;
      for (var k = 100; k < 1200; k += 18) { x.beginPath(); x.moveTo(k, 330); x.lineTo(k + 60, PISO - 120); x.stroke(); x.beginPath(); x.moveTo(k + 60, 330); x.lineTo(k, PISO - 120); x.stroke(); }
      x.fillStyle = '#111'; [130, 470, 810, 1150].forEach(function (p) { x.fillRect(p - 8, 300, 16, PISO - 420 + 120); });
      x.fillStyle = '#e10600'; x.fillRect(100, 318, 1080, 10);
    }
    g.drawImage(fondoCache, 0, 0);
    // flashes de cámaras y luces
    for (var f = 0; f < 6; f++) {
      var s = Math.sin(t * 3.1 + f * 7.3);
      if (s > 0.96) { g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc((f * 233 + 80) % W, 150 + (f * 61) % 200, 6, 0, 7); g.fill(); }
    }
    var a = 0.12 + 0.05 * Math.sin(t * 2);
    g.fillStyle = 'rgba(255,255,230,' + a + ')';
    g.beginPath(); g.moveTo(W / 2 - 40, 0); g.lineTo(W / 2 + 40, 0); g.lineTo(W / 2 + 420, PISO + 110); g.lineTo(W / 2 - 420, PISO + 110); g.fill();
  }

  /* ---------- Público animado en la arena ---------- */
  function publico() {
    var cv = document.getElementById('publico'), x = cv.getContext('2d'), gente = [];
    for (var fila = 0; fila < 9; fila++) for (var i = 0; i < 60; i++) gente.push({ x: i * 27 + (fila % 2) * 13, y: 300 + fila * 34, f: Math.random() * 6, c: 20 + fila * 7 });
    (function dibujar(t) {
      if (!document.getElementById('arena').classList.contains('activa')) return requestAnimationFrame(dibujar);
      x.clearRect(0, 0, 1600, 900);
      gente.forEach(function (p) {
        var salto = Math.max(0, Math.sin(t / 220 + p.f)) * 6;
        x.fillStyle = 'rgb(' + p.c + ',' + (p.c + 4) + ',' + (p.c + 14) + ')';
        x.beginPath(); x.arc(p.x, p.y - salto, 10, 0, 7); x.fill(); x.fillRect(p.x - 12, p.y + 8 - salto, 24, 24);
        if (Math.sin(t / 90 + p.f * 40) > 0.995) { x.fillStyle = '#fff'; x.fillRect(p.x - 3, p.y - salto - 3, 6, 6); }
      });
      requestAnimationFrame(dibujar);
    })(0);
  }

  /* ---------- Efectos ---------- */
  function ovacion() {
    var c = Museo.contextoAudio(); if (!c || Museo.silencio) return;
    var n = c.sampleRate * 2.2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) { var e = Math.min(1, i / (c.sampleRate * 0.3)) * Math.min(1, (n - i) / (c.sampleRate * 0.8)); d[i] = (Math.random() * 2 - 1) * e * 0.18; }
    var s = c.createBufferSource(), f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 0.6;
    s.buffer = b; s.connect(f); f.connect(c.destination); s.start();
  }
  function confeti() {
    var cv = document.getElementById('confeti'), x = cv.getContext('2d'), ps = [];
    cv.width = innerWidth; cv.height = innerHeight;
    for (var i = 0; i < 160; i++) ps.push({ x: Math.random() * cv.width, y: -Math.random() * cv.height, v: 2 + Math.random() * 3, r: Math.random() * 6, c: ['#f5c542', '#ff4f8b', '#3a86ff', '#fff'][i % 4] });
    var fin = performance.now() + 9000;
    (function anim(t) {
      x.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(function (p) { p.y += p.v; p.x += Math.sin(t / 400 + p.r) * 1.2; if (p.y > cv.height) p.y = -10; x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(t / 300 + p.r); x.fillRect(-4, -7, 8, 14); x.restore(); });
      if (t < fin) requestAnimationFrame(anim); else x.clearRect(0, 0, cv.width, cv.height);
    })(performance.now());
  }
})();
