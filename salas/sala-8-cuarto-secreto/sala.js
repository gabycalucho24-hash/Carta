/* SALA 8 · EL CUARTO SECRETO */
(function () {
  var C = window.SALA8;
  var CLAVE = 'museoAmor.cartaEditada.v1';
  var voz = document.getElementById('voz');
  var revelando = null, palabras = [], indice = 0;

  Museo.iniciarSala({ numero: 8, romano: 'VIII', titulo: 'El cuarto secreto', musica: C.musica, volumen: 0.3 });
  cielo();

  if (!Progreso.secretoDesbloqueado()) {
    document.getElementById('bloqueado').classList.remove('oculto');
    document.getElementById('progresoSecreto').textContent = 'Salas completadas: ' + Progreso.cuentaCompletas() + ' / ' + Progreso.SALAS.length;
    return;
  }

  document.getElementById('cuarto').classList.remove('oculto');
  fotosPared();
  document.getElementById('encabezado').textContent = C.encabezado;
  document.getElementById('fraseFinal').textContent = C.fraseFinal;
  document.getElementById('gracias').textContent = C.gracias;
  voz.src = C.audioVoz;

  function textoCarta() { try { return localStorage.getItem(CLAVE) || C.carta; } catch (e) { return C.carta; } }
  function editada() { try { return !!localStorage.getItem(CLAVE); } catch (e) { return false; } }

  /* ---------- Abrir el sobre ---------- */
  var sobre = document.getElementById('sobre');
  function abrir() {
    if (sobre.classList.contains('abierto')) return;
    sobre.classList.add('abierto'); Museo.sonido('brillo');
    setTimeout(function () {
      sobre.remove();
      document.getElementById('carta').classList.remove('oculto');
      document.getElementById('controles').classList.remove('oculto');
      prepararCarta(); revelar();
    }, 2300);
  }
  sobre.addEventListener('click', abrir);
  sobre.addEventListener('keydown', function (e) { if (e.key === 'Enter') abrir(); });

  /* ---------- Revelado palabra por palabra ---------- */
  function prepararCarta() {
    document.getElementById('avisoEditada').classList.toggle('oculto', !editada());
    var cont = document.getElementById('textoCarta');
    cont.innerHTML = textoCarta().split(/\n\s*\n/).map(function (p) {
      return '<p>' + p.split(/(\s+)/).map(function (w) {
        if (/^\s+$/.test(w)) return w.indexOf('\n') >= 0 ? '<br>' : ' ';
        return '<span class="palabra">' + Museo.esc(w) + '</span>';
      }).join('') + '</p>';
    }).join('');
    palabras = cont.querySelectorAll('.palabra'); indice = 0;
    document.getElementById('finalCarta').classList.add('oculto');
  }
  function revelar() {
    clearInterval(revelando);
    var carta = document.getElementById('carta');
    revelando = setInterval(function () {
      if (indice >= palabras.length) { clearInterval(revelando); terminar(); return; }
      var w = palabras[indice++]; w.classList.add('vista');
      // desplazar suavemente para seguir la lectura
      var r = w.getBoundingClientRect(), rc = carta.getBoundingClientRect();
      if (r.bottom > rc.bottom - 60) carta.scrollTop += r.bottom - rc.bottom + 120;
    }, 85);
  }
  function mostrarTodo() {
    clearInterval(revelando);
    for (; indice < palabras.length; indice++) palabras[indice].classList.add('vista');
    terminar();
  }
  var terminada = false;
  function terminar() {
    var f = document.getElementById('finalCarta');
    if (!f.classList.contains('oculto')) return;
    f.classList.remove('oculto');
    setTimeout(function () { var c = document.getElementById('carta'); c.scrollTop = c.scrollHeight; }, 100);
    if (!terminada) { terminada = true; setTimeout(function () { Museo.sonido('exito'); Museo.corazones(60); }, 900); }
  }
  document.getElementById('btnTodo').onclick = mostrarTodo;

  /* ---------- Audio de mi voz ---------- */
  var btnVoz = document.getElementById('btnVoz');
  btnVoz.onclick = function () {
    if (voz.paused) voz.play().then(function () { Museo.pausarAmbiente(true); }).catch(function () { Museo.toast('No encontré el audio en la carpeta audios/'); });
    else voz.pause();
  };
  voz.addEventListener('play', function () { btnVoz.textContent = '❚❚ Pausar mi voz'; btnVoz.classList.add('activo'); });
  voz.addEventListener('pause', function () { btnVoz.textContent = '▶ Escuchar mi voz'; btnVoz.classList.remove('activo'); Museo.pausarAmbiente(false); });
  voz.addEventListener('ended', function () { Museo.pausarAmbiente(false); });

  /* ---------- Editor de la carta ---------- */
  document.getElementById('btnEditar').onclick = function () {
    var m = Museo.modal({ titulo: 'Escribe tus sentimientos', clase: 'editor', html:
      '<p>Escribe tu carta aquí. Deja una línea en blanco entre párrafos. Se guardará en <b>este dispositivo</b>. Para que aparezca en todos los dispositivos, usa «Copiar» y pégala en <code>salas/sala-8-cuarto-secreto/contenido.js</code>.</p>' +
      '<textarea id="areaCarta"></textarea><div class="fila"><button class="btn lleno" id="guardarCarta">💾 Guardar y leer</button>' +
      '<button class="btn" id="copiarCarta">📋 Copiar texto</button><button class="btn" id="restaurarCarta">↺ Volver a la original</button></div>' });
    var area = m.querySelector('#areaCarta'); area.value = textoCarta();
    m.querySelector('#guardarCarta').onclick = function () {
      try { localStorage.setItem(CLAVE, area.value); } catch (e) {}
      m.cerrar(); prepararCarta(); document.getElementById('carta').scrollTop = 0; revelar(); Museo.toast('💌 Carta guardada');
    };
    m.querySelector('#copiarCarta').onclick = function () {
      area.select();
      (navigator.clipboard ? navigator.clipboard.writeText(area.value) : Promise.reject()).then(function () { Museo.toast('Texto copiado 📋'); }, function () { document.execCommand('copy'); Museo.toast('Texto copiado 📋'); });
    };
    m.querySelector('#restaurarCarta').onclick = function () {
      try { localStorage.removeItem(CLAVE); } catch (e) {}
      area.value = C.carta; Museo.toast('Se restauró la carta original');
    };
  };

  /* ---------- Fotos alrededor ---------- */
  function fotosPared() {
    var pos = [[3, 14, -8], [5, 58, 6], [86, 10, 7], [88, 56, -6], [14, 80, 4], [78, 82, -5]];
    var cont = document.getElementById('fotosPared');
    C.fotos.forEach(function (f, i) {
      var p = pos[i % pos.length], d = document.createElement('div');
      d.className = 'foto-estrella';
      d.style.left = p[0] + '%'; d.style.top = p[1] + '%'; d.style.setProperty('--r', p[2] + 'deg');
      d.style.animationDelay = (1 + i * 0.5) + 's, ' + (-i * 1.4) + 's';
      d.innerHTML = Museo.img(f, 'Nosotros');
      d.onclick = function () { Museo.modal({ html: Museo.img(f, 'Nosotros') }); };
      cont.appendChild(d);
    });
  }

  /* ---------- Cielo estrellado con luces doradas ---------- */
  function cielo() {
    var c = document.getElementById('cielo'), x = c.getContext('2d'), est = [], luces = [];
    function tam() { c.width = innerWidth; c.height = innerHeight; } tam(); addEventListener('resize', tam);
    for (var i = 0; i < 180; i++) est.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + .2, f: Math.random() * 6, v: Math.random() * 0.002 + 0.0005 });
    for (i = 0; i < 40; i++) luces.push({ x: Math.random(), y: Math.random(), r: 2 + Math.random() * 4, vy: 0.0002 + Math.random() * 0.0005, f: Math.random() * 6 });
    var fugaces = [];
    var spr = document.createElement('canvas'); spr.width = spr.height = 64;
    var sc = spr.getContext('2d'), sg = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    sg.addColorStop(0, 'rgba(255,215,130,.9)'); sg.addColorStop(1, 'rgba(255,190,100,0)'); sc.fillStyle = sg; sc.fillRect(0, 0, 64, 64);
    var fondo = null, fw = 0, fh = 0;
    (function dibujar(t) {
      if (!fondo || fw !== c.width || fh !== c.height) {
        fw = c.width; fh = c.height;
        fondo = x.createRadialGradient(c.width / 2, c.height * 0.4, 0, c.width / 2, c.height * 0.4, Math.max(c.width, c.height) * 0.8);
        fondo.addColorStop(0, '#1a0f2e'); fondo.addColorStop(0.6, '#0a0614'); fondo.addColorStop(1, '#030208');
      }
      x.fillStyle = fondo; x.fillRect(0, 0, c.width, c.height);
      est.forEach(function (s) {
        var a = 0.4 + 0.6 * Math.abs(Math.sin(t * s.v + s.f));
        x.fillStyle = 'rgba(255,255,255,' + a + ')'; x.beginPath(); x.arc(s.x * c.width, s.y * c.height, s.r, 0, 7); x.fill();
      });
      luces.forEach(function (l) {
        l.y -= l.vy; if (l.y < -0.05) { l.y = 1.05; l.x = Math.random(); }
        var px = (l.x + Math.sin(t / 3000 + l.f) * 0.01) * c.width, py = l.y * c.height;
        x.drawImage(spr, px - l.r * 4, py - l.r * 4, l.r * 8, l.r * 8);
      });
      if (Math.random() < 0.006) fugaces.push({ x: Math.random() * c.width, y: Math.random() * c.height * 0.4, t: 0 });
      fugaces = fugaces.filter(function (f) {
        f.t++; var fx = f.x + f.t * 9, fy = f.y + f.t * 4;
        var gr = x.createLinearGradient(fx, fy, fx - 90, fy - 40); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        x.strokeStyle = gr; x.lineWidth = 2; x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx - 90, fy - 40); x.stroke();
        return f.t < 45;
      });
      requestAnimationFrame(dibujar);
    })(0);
  }
})();
