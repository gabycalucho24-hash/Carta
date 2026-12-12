/* SALA 5 · SI PUDIERA GUARDAR TU VOZ */
(function () {
  var C = window.SALA5;
  var audio = document.getElementById('audio');
  var actual = -1, escuchados = {};
  Museo.iniciarSala({ numero: 5, romano: 'V', titulo: 'Si pudiera guardar tu voz', musica: C.musica, volumen: 0.22 });
  Museo.escenario(document.getElementById('cuarto'), 1600, 900);

  document.getElementById('portarretrato').innerHTML = Museo.img(C.fotoMesita, 'Nosotros');
  document.getElementById('portarretrato').onclick = function () { Museo.modal({ html: Museo.img(C.fotoMesita, 'Nosotros') }); };

  /* ---------- Casetes ---------- */
  var cont = document.getElementById('casetes');
  C.grabaciones.forEach(function (g, i) {
    var b = document.createElement('button');
    b.className = 'casete'; b.style.setProperty('--c', g.color); b.textContent = g.titulo; b.dataset.i = i;
    b.onclick = function () {
      if (g.sorpresa && !sorpresaLista()) {
        Museo.sonido('error');
        Museo.toast('🔒 Escucha ' + C.escucharParaSorpresa + ' grabaciones para abrir este casete (' + contarNormales() + '/' + C.escucharParaSorpresa + ')');
        return;
      }
      cargar(i, true);
    };
    cont.appendChild(b);
  });
  function contarNormales() { return C.grabaciones.filter(function (g, i) { return !g.sorpresa && escuchados[i]; }).length; }
  function sorpresaLista() { return contarNormales() >= C.escucharParaSorpresa; }
  function refrescar() {
    cont.querySelectorAll('.casete').forEach(function (b, i) {
      var g = C.grabaciones[i];
      b.classList.toggle('sonando', i === actual && !audio.paused);
      b.classList.toggle('escuchado', !!escuchados[i]);
      b.classList.toggle('bloqueado', !!g.sorpresa && !sorpresaLista());
    });
  }

  function cargar(i, reproducir) {
    var g = C.grabaciones[i];
    if (actual !== i) { actual = i; audio.src = g.archivo; }
    var d = document.getElementById('descripcion');
    d.classList.remove('nueva'); void d.offsetWidth; d.classList.add('nueva');
    document.getElementById('descTitulo').textContent = g.titulo;
    document.getElementById('descTexto').textContent = g.descripcion;
    document.getElementById('sintonia').textContent = '♪ ' + g.titulo;
    if (reproducir) reproducirAudio();
    refrescar();
  }

  function reproducirAudio() {
    conectarAnalizador();
    audio.play().then(function () {
      Museo.pausarAmbiente(true);
      var eraBloqueada = !sorpresaLista();
      if (!escuchados[actual]) {
        escuchados[actual] = true;
        if (eraBloqueada && sorpresaLista()) { Museo.sonido('brillo'); Museo.toast('💌 ¡Se desbloqueó el mensaje sorpresa!', 4000); }
        if (Object.keys(escuchados).length === C.grabaciones.length) Museo.completar(5, 'Escuchaste todas mis grabaciones');
      }
      refrescar();
    }).catch(function () {
      Museo.toast('No encontré el audio “' + Museo.esc(C.grabaciones[actual].archivo) + '”. Revisa la carpeta audios/');
    });
  }

  document.getElementById('btnPlay').onclick = function () {
    if (actual < 0) { cargar(0, true); return; }
    if (audio.paused) reproducirAudio(); else audio.pause();
  };
  audio.addEventListener('play', function () { document.getElementById('btnPlay').textContent = '❚❚'; refrescar(); });
  audio.addEventListener('pause', function () { document.getElementById('btnPlay').textContent = '▶'; Museo.pausarAmbiente(false); refrescar(); });
  audio.addEventListener('ended', function () { Museo.corazones(14); });
  audio.addEventListener('timeupdate', function () {
    var d = audio.duration || 0;
    document.getElementById('barraLlena').style.width = (d ? audio.currentTime / d * 100 : 0) + '%';
    document.getElementById('tiempo').textContent = fmt(audio.currentTime) + ' / ' + fmt(d);
  });
  document.getElementById('barra').onclick = function (e) {
    var r = this.getBoundingClientRect(); if (audio.duration) audio.currentTime = (e.clientX - r.left) / r.width * audio.duration;
  };
  function fmt(s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  /* ---------- Visualización de ondas ---------- */
  var analizador = null, datos = null, datosT = null;
  function conectarAnalizador() {
    if (analizador) return;
    try {
      var ctx = Museo.contextoAudio(); if (!ctx) return;
      var fuente = ctx.createMediaElementSource(audio);
      analizador = ctx.createAnalyser(); analizador.fftSize = 512; analizador.smoothingTimeConstant = 0.8;
      fuente.connect(analizador); analizador.connect(ctx.destination);
      datos = new Uint8Array(analizador.frequencyBinCount); datosT = new Uint8Array(analizador.fftSize);
    } catch (e) { analizador = null; }
  }
  var cv = document.getElementById('ondas'), x = cv.getContext('2d');
  (function dibujar(t) {
    var W = cv.width, H = cv.height, sonando = !audio.paused;
    x.fillStyle = 'rgba(7,10,16,.35)'; x.fillRect(0, 0, W, H);
    var color = actual >= 0 ? C.grabaciones[actual].color : '#ffb870';
    var hayDatos = false;
    if (analizador && sonando) {
      analizador.getByteFrequencyData(datos); analizador.getByteTimeDomainData(datosT);
      for (var k = 0; k < datos.length; k++) if (datos[k]) { hayDatos = true; break; }
    }
    // barras de frecuencia simétricas
    var n = 48, bw = W / n;
    for (var i = 0; i < n; i++) {
      var v;
      if (hayDatos) v = datos[Math.floor(i / n * datos.length * 0.7)] / 255;
      else v = sonando ? 0.25 + 0.35 * Math.abs(Math.sin(t / 180 + i * 0.5) * Math.sin(t / 430 + i * 0.13)) : 0.04 + 0.03 * Math.sin(t / 600 + i * 0.4);
      var h = v * H * 0.42;
      var gr = x.createLinearGradient(0, H / 2 - h, 0, H / 2 + h);
      gr.addColorStop(0, color); gr.addColorStop(0.5, '#fff3e0'); gr.addColorStop(1, color);
      x.fillStyle = gr; x.globalAlpha = 0.75;
      x.fillRect(i * bw + 2, H / 2 - h, bw - 4, h * 2);
    }
    x.globalAlpha = 1;
    // onda
    x.beginPath(); x.lineWidth = 2.5; x.strokeStyle = '#fff';
    for (var j = 0; j <= W; j += 4) {
      var y;
      if (hayDatos) y = (datosT[Math.floor(j / W * (datosT.length - 1))] - 128) / 128 * H * 0.35;
      else y = (sonando ? 30 : 6) * Math.sin(j / 30 + t / 200) * Math.sin(j / 140 + t / 900);
      j ? x.lineTo(j, H / 2 + y) : x.moveTo(j, H / 2 + y);
    }
    x.shadowColor = color; x.shadowBlur = 12; x.stroke(); x.shadowBlur = 0;
    requestAnimationFrame(dibujar);
  })(0);

  /* ---------- Lluvia en la ventana ---------- */
  var lv = document.getElementById('lluvia'), lx = lv.getContext('2d'), gotas = [];
  for (var k = 0; k < 70; k++) gotas.push({ x: Math.random() * 300, y: Math.random() * 380, v: 3 + Math.random() * 4, l: 8 + Math.random() * 12 });
  var estrellas = []; for (k = 0; k < 40; k++) estrellas.push({ x: Math.random() * 300, y: Math.random() * 200, f: Math.random() * 6 });
  (function llover(t) {
    lx.clearRect(0, 0, 300, 380);
    estrellas.forEach(function (e) { lx.fillStyle = 'rgba(255,255,255,' + (0.3 + 0.3 * Math.sin(t / 500 + e.f)) + ')'; lx.fillRect(e.x, e.y, 1.5, 1.5); });
    lx.strokeStyle = 'rgba(180,200,255,.45)'; lx.lineWidth = 1;
    gotas.forEach(function (g) { g.y += g.v; if (g.y > 390) { g.y = -20; g.x = Math.random() * 300; } lx.beginPath(); lx.moveTo(g.x, g.y); lx.lineTo(g.x - 2, g.y + g.l); lx.stroke(); });
    requestAnimationFrame(llover);
  })(0);

  refrescar();
  setTimeout(function () { Museo.toast('🎧 Te recomiendo usar audífonos'); }, 2600);
})();
