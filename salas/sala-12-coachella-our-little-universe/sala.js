/* SALA 12 · COACHELLA: OUR LITTLE UNIVERSE */
(function () {
  var C = window.SALA12;
  var est = Museo.estadoSala(12);
  est.recuerdos = est.recuerdos || {};
  var ANCHO = 3200, VISTA = 1600, panX = 1150, inicio = performance.now();

  Museo.iniciarSala({ numero: 12, romano: 'XII', titulo: 'Coachella: Our Little Universe' });
  var vista = document.getElementById('vista'), fest = document.getElementById('festival');
  Museo.escenario(vista, 1600, 900);

  /* ---------- Entrada ---------- */
  document.getElementById('nombreFest').textContent = C.nombre;
  document.getElementById('bienvenida').textContent = C.bienvenida;
  document.getElementById('tituloEscenario').textContent = 'Our Little Universe';
  document.getElementById('btnEntrar').onclick = function () {
    document.getElementById('entrada').classList.add('fuera');
    setTimeout(function () { document.getElementById('entrada').remove(); }, 1100);
    reproducir(0); Museo.sonido('exito'); Museo.corazones(30);
  };

  /* ---------- Recorrer el festival ---------- */
  function mover(dx) { panX = Math.max(0, Math.min(ANCHO - VISTA, panX + dx)); fest.style.transform = 'translateX(' + (-panX) + 'px)'; indicador(); }
  function indicador() { var i = document.querySelector('#indicador i') || document.getElementById('indicador').appendChild(document.createElement('i')); i.style.left = (panX / (ANCHO - VISTA) * 50) + '%'; }
  mover(0);
  document.getElementById('izq').onclick = function () { mover(-500); };
  document.getElementById('der').onclick = function () { mover(500); };
  (function bucleTeclas() { var T = Museo.teclas; if (!Museo.modalAbierto) { if (T.izq) mover(-18); if (T.der) mover(18); } requestAnimationFrame(bucleTeclas); })();
  var arr = null;
  vista.addEventListener('pointerdown', function (e) { if (e.target.closest('button,.rueda-zona,.puesto,.cabina,.vip,.pantalla-fest')) return; arr = { x: e.clientX, p: panX }; });
  addEventListener('pointermove', function (e) { if (!arr) return; var esc = vista.getBoundingClientRect().width / 1600; panX = arr.p; mover(-(e.clientX - arr.x) / esc); });
  addEventListener('pointerup', function () { arr = null; });

  /* ---------- Palmeras ---------- */
  var pal = document.getElementById('palmeras');
  [60, 620, 1100, 2330, 2660, 3140].forEach(function (x, i) {
    var p = document.createElement('div'); p.className = 'palmera'; p.style.left = x + 'px'; p.style.height = (260 + (i % 3) * 60) + 'px'; p.style.transform = 'rotate(' + ((i % 2) ? 4 : -5) + 'deg)';
    pal.appendChild(p);
  });

  /* ---------- Pantallas del escenario ---------- */
  var iP = 0, sorpresaVisible = false;
  function rotarPantallas() {
    if (sorpresaVisible) return;
    var f = C.pantallas;
    document.getElementById('pIzq').innerHTML = Museo.img(f[iP % f.length], '');
    document.getElementById('pCentro').innerHTML = Museo.img(f[(iP + 1) % f.length], '');
    document.getElementById('pDer').innerHTML = Museo.img(f[(iP + 2) % f.length], '');
    iP++;
  }
  rotarPantallas(); setInterval(rotarPantallas, 3500);
  document.getElementById('pCentro').onclick = function () {
    sorpresaVisible = true; Museo.sonido('brillo'); Museo.corazones(30);
    ['pIzq', 'pCentro', 'pDer'].forEach(function (id) { document.getElementById(id).innerHTML = '<div class="sorpresa">' + Museo.esc(C.mensajeSorpresa) + '</div>'; });
    setTimeout(function () { sorpresaVisible = false; rotarPantallas(); }, 7000);
    marcar('sorpresa');
  };

  /* ---------- Rueda de la fortuna ---------- */
  var rueda = document.getElementById('rueda'), colores = ['#ff7eb6', '#6bdcff', '#ffd36b', '#b58cff', '#7dffb0', '#ff9a6b'];
  C.rueda.forEach(function (msg, i) {
    var a = i / C.rueda.length * Math.PI * 2, b = document.createElement('button');
    b.className = 'cabina-r'; b.style.setProperty('--c', colores[i % colores.length]);
    b.style.left = (210 + Math.cos(a) * 200) + 'px'; b.style.top = (210 + Math.sin(a) * 200) + 'px'; b.textContent = '💗';
    b.onclick = function (e) { e.stopPropagation(); Museo.sonido('brillo'); Museo.modal({ titulo: '🎡 Cabina ' + (i + 1), clase: 'fest', html: '<p style="text-align:center;font-size:1.3rem">' + Museo.esc(msg) + '</p>' }); marcar('rueda'); };
    rueda.appendChild(b);
  });
  document.querySelector('.rueda-zona').addEventListener('click', function () {
    rueda.classList.add('rapida'); Museo.sonido('abrir'); Museo.toast('🎡 ¡La rueda gira! Toca una cabina');
    setTimeout(function () { rueda.classList.remove('rapida'); }, 5000);
  });

  /* ---------- Pista de baile ---------- */
  var pista = document.getElementById('pista'), baileN = 0, bailes = ['', 'robot', 'lento'], nombresB = ['💃 Baile feliz', '🤖 Baile robot', '💞 Baile lento'];
  document.getElementById('bailarines').innerHTML = [['fotos/gabriela.jpg', '#ff7eb6'], ['fotos/roberto.jpg', '#6bdcff']].map(function (a) {
    return '<div class="avatar" style="--c:' + a[1] + '"><div class="cabeza">' + Museo.img(a[0], '') + '</div><div class="cuerpo"></div></div>';
  }).join('');
  document.getElementById('btnBailar').onclick = function () {
    pista.classList.remove('robot', 'lento'); pista.classList.add('bailando');
    if (bailes[baileN]) pista.classList.add(bailes[baileN]);
    Museo.toast(nombresB[baileN] + ' — toca otra vez para cambiar de baile');
    this.textContent = '🔁 OTRO BAILE'; baileN = (baileN + 1) % bailes.length;
    bailePublico = 2.2; Museo.corazones(14); marcar('baile');
  };

  /* ---------- Puesto, cabina de fotos, VIP ---------- */
  document.getElementById('puesto').onclick = function () {
    Museo.modal({ titulo: 'Puesto de recuerdos', clase: 'fest', html: C.puesto.map(function (p) {
      return '<p style="display:flex;gap:12px;align-items:center"><span style="font-size:40px">' + p.icono + '</span><span><b>' + Museo.esc(p.nombre) + '</b><br>' + Museo.esc(p.texto) + '</span></p>';
    }).join('') });
    marcar('puesto');
  };
  document.getElementById('cabina').onclick = function () {
    var f = document.createElement('div'); f.className = 'flash'; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 700);
    Museo.sonido('click');
    setTimeout(function () {
      Museo.modal({ titulo: 'Zona de fotos', clase: 'fest', html: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px">' +
        C.zonaFotos.map(function (s, i) { return '<div class="foto-cabina" style="--r:' + (i - 1) * 3 + 'deg">' + Museo.img(s, '') + '<span>Our Little Universe</span></div>'; }).join('') + '</div>' });
    }, 350);
    marcar('fotos');
  };
  var vip = document.getElementById('vip');
  function vipAbierta() { return Object.keys(est.recuerdos).length >= C.recuerdos.length; }
  function pintarVip() { vip.classList.toggle('abierta', vipAbierta()); document.getElementById('vipCartel').textContent = vipAbierta() ? 'VIP ✨ ABIERTA' : 'VIP 🔒 ' + Object.keys(est.recuerdos).length + '/' + C.recuerdos.length; }
  vip.onclick = function () {
    if (!vipAbierta()) { Museo.sonido('error'); Museo.toast('🔒 Encuentra los ' + C.recuerdos.length + ' recuerdos escondidos por el festival para entrar a la zona VIP'); return; }
    Museo.sonido('exito'); Museo.corazones(60);
    Museo.modal({ titulo: '✨ Zona VIP', clase: 'fest', html: '<div class="final-fest">' + Museo.img(C.vip.foto, 'Nosotros') + '<p>' + Museo.esc(C.vip.texto) + '</p><h3>' + Museo.esc(C.final) + '</h3></div>' });
    est.vip = true; Museo.estadoSala(12, { vip: true });
    Museo.completar(12, '¡Nuestro Coachella está completo!');
  };

  /* ---------- Recuerdos escondidos ---------- */
  var cont = document.getElementById('recuerdos');
  C.recuerdos.forEach(function (r, i) {
    var b = document.createElement('button'); b.className = 'recuerdo-fest' + (est.recuerdos[i] ? ' tomado' : '');
    b.textContent = r.icono; b.style.left = r.x + 'px'; b.style.top = (640 + (i % 3) * 60) + 'px';
    b.onclick = function () {
      est.recuerdos[i] = true; Museo.estadoSala(12, { recuerdos: est.recuerdos }); b.classList.add('tomado'); Museo.sonido('moneda');
      Museo.modal({ titulo: r.icono + ' ' + Museo.esc(r.nombre), clase: 'fest', html: '<p style="text-align:center;font-size:1.2rem">' + Museo.esc(r.texto) + '</p>' });
      hud(); pintarVip();
      if (vipAbierta()) Museo.toast('✨ ¡La zona VIP está abierta! Ve al final del festival');
    };
    cont.appendChild(b);
  });
  var vistos = {};
  function marcar(k) { vistos[k] = true; hud(); }
  function hud() {
    var n = Object.keys(est.recuerdos).length;
    document.getElementById('hudFest').innerHTML = '✨ Recuerdos encontrados: <b>' + n + ' / ' + C.recuerdos.length + '</b><br><small>Explora con ◀ ▶ o arrastrando. Zonas visitadas: ' + Object.keys(vistos).length + ' / 6</small>';
  }
  hud(); pintarVip();

  /* ---------- Cielo: del atardecer a la noche ---------- */
  var cielo = document.getElementById('cielo'), cx = cielo.getContext('2d'), estrellas = [];
  for (var s = 0; s < 70; s++) estrellas.push({ x: Math.random() * 480, y: Math.random() * 160, f: Math.random() * 6 });
  function mezcla(a, b, k) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
  (function pintarCielo(t) {
    var k = Math.min(1, (t - inicio) / 120000);   // 2 minutos de atardecer a noche
    var g = cx.createLinearGradient(0, 0, 0, 270);
    g.addColorStop(0, mezcla([255, 140, 90], [16, 10, 46], k)); g.addColorStop(0.55, mezcla([255, 94, 140], [58, 20, 90], k)); g.addColorStop(1, mezcla([255, 200, 120], [120, 40, 110], k));
    cx.fillStyle = g; cx.fillRect(0, 0, 480, 270);
    cx.fillStyle = 'rgba(255,230,150,' + (1 - k) + ')'; cx.beginPath(); cx.arc(380, 130 + k * 120, 26, 0, 7); cx.fill();
    estrellas.forEach(function (e) { cx.fillStyle = 'rgba(255,255,255,' + (k * (0.5 + 0.5 * Math.sin(t / 600 + e.f))) + ')'; cx.fillRect(e.x, e.y, 1, 1); });
    requestAnimationFrame(pintarCielo);
  })(inicio);

  /* ---------- Público y partículas ---------- */
  var pc = document.getElementById('publico'), px = pc.getContext('2d'), gente = [], luces = [], bailePublico = 0;
  for (var gI = 0; gI < 230; gI++) gente.push({ x: gI * 14 + Math.random() * 10, y: 150 + Math.random() * 140, f: Math.random() * 6, palo: Math.random() < 0.2, c: ['#ff7eb6', '#6bdcff', '#ffd36b', '#7dffb0'][gI % 4] });
  gente.sort(function (a, b) { return a.y - b.y; });
  for (var l = 0; l < 40; l++) luces.push({ x: Math.random() * 3200, y: Math.random() * 150, v: 5 + Math.random() * 12, c: ['#ffd36b', '#ff7eb6', '#6bdcff'][l % 3] });
  var ult = performance.now();
  (function pintarPublico(t) {
    var dt = (t - ult) / 1000; ult = t; bailePublico = Math.max(0, bailePublico - dt);
    var x0 = panX - 50, x1 = panX + VISTA + 50;
    px.clearRect(x0, 0, x1 - x0, 300);
    luces.forEach(function (p) { p.y -= p.v * dt; if (p.y < -5) p.y = 150; if (p.x < x0 || p.x > x1) return; px.globalAlpha = 0.7; px.fillStyle = p.c; px.beginPath(); px.arc(p.x, p.y, 2.5, 0, 7); px.fill(); });
    px.globalAlpha = 1;
    var vel = bailePublico > 0 ? 120 : 260, amp = bailePublico > 0 ? 14 : 5;
    gente.forEach(function (p) {
      if (p.x < x0 || p.x > x1) return;
      var sal = Math.max(0, Math.sin(t / vel + p.f)) * amp;
      px.fillStyle = '#12061f';
      px.beginPath(); px.arc(p.x, p.y - 26 - sal, 9, 0, 7); px.fill();
      px.fillRect(p.x - 10, p.y - 18 - sal, 20, 60);
      if (p.palo) { px.strokeStyle = p.c; px.lineWidth = 4; px.beginPath(); px.moveTo(p.x + 8, p.y - 20 - sal); px.lineTo(p.x + 16, p.y - 48 - sal - Math.sin(t / 200 + p.f) * 6); px.stroke(); }
    });
    requestAnimationFrame(pintarPublico);
  })(ult);

  /* ---------- Reproductor musical (la música sigue sonando al interactuar) ---------- */
  var audio = document.getElementById('audio'), actual = 0, fallos = 0;
  audio.volume = 0.7;
  function reproducir(i) {
    if (!C.canciones.length) return;
    actual = (i + C.canciones.length) % C.canciones.length;
    var c = C.canciones[actual];
    audio.src = c.archivo;
    document.getElementById('cancion').textContent = c.titulo;
    document.getElementById('artista').textContent = c.artista || '';
    audio.play().then(function () { fallos = 0; }).catch(function () {});
  }
  audio.addEventListener('error', function () {
    Museo.toast('🎵 No encontré «' + Museo.esc(C.canciones[actual].archivo) + '». Revisa la carpeta musica/');
    if (++fallos < C.canciones.length) reproducir(actual + 1);
  });
  audio.addEventListener('ended', function () { reproducir(actual + 1); });
  audio.addEventListener('play', function () { document.getElementById('play').textContent = '❚❚'; document.getElementById('disco').classList.add('girando'); });
  audio.addEventListener('pause', function () { document.getElementById('play').textContent = '▶'; document.getElementById('disco').classList.remove('girando'); });
  audio.addEventListener('timeupdate', function () { document.getElementById('barraRepLlena').style.width = (audio.duration ? audio.currentTime / audio.duration * 100 : 0) + '%'; });
  document.getElementById('play').onclick = function () { if (!audio.src) reproducir(0); else if (audio.paused) audio.play(); else audio.pause(); };
  document.getElementById('sig').onclick = function () { reproducir(actual + 1); };
  document.getElementById('ant').onclick = function () { reproducir(actual - 1); };
  document.getElementById('volumen').oninput = function () { audio.volume = +this.value; };
  document.getElementById('barraRep').onclick = function (e) { var r = this.getBoundingClientRect(); if (audio.duration) audio.currentTime = (e.clientX - r.left) / r.width * audio.duration; };
  document.getElementById('lista').onclick = function () {
    var m = Museo.modal({ titulo: 'Lista de canciones', clase: 'fest', html: '<div class="lista-canciones">' + C.canciones.map(function (c, i) {
      return '<button data-i="' + i + '" class="' + (i === actual ? 'actual' : '') + '">' + (i === actual ? '▶ ' : '') + Museo.esc(c.titulo) + ' <small style="opacity:.6">· ' + Museo.esc(c.artista || '') + '</small></button>';
    }).join('') + '</div><p style="font-size:.9rem;opacity:.75">Para agregar tus canciones, coloca los archivos .mp3 que tengas derecho a usar en la carpeta <b>musica/</b> de esta sala y añádelos en <b>contenido.js</b>.</p>' });
    m.querySelectorAll('.lista-canciones button').forEach(function (b) { b.onclick = function () { reproducir(+b.dataset.i); m.cerrar(); }; });
  };
  document.getElementById('cancion').textContent = C.canciones[0] ? C.canciones[0].titulo : 'Agrega tus canciones';
  document.getElementById('artista').textContent = C.canciones[0] ? C.canciones[0].artista : '';
})();
