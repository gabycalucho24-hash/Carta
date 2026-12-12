/* SALA 6 · NUESTRO FUTURO */
(function () {
  var C = window.SALA6, O = C.objetos;
  var CLAVE = 'museoAmor.suenos.v1';
  var vistos = {};
  var NOMBRES = { llave: 'la llave', maleta: 'la maleta', calendario: 'el calendario', album: 'el álbum', mesa: 'la mesa', foto: 'la foto', suenos: 'la lista de sueños' };
  Museo.iniciarSala({ numero: 6, romano: 'VI', titulo: 'Nuestro futuro', musica: C.musica, volumen: 0.3 });
  Museo.escenario(document.getElementById('apartamento'), 1600, 900);

  document.getElementById('fotoFuturo').innerHTML = Museo.img(O.foto.foto, O.foto.titulo);
  var meses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  var hoy = new Date();
  document.getElementById('calMes').textContent = meses[hoy.getMonth()];
  document.getElementById('calDia').textContent = hoy.getDate();

  /* ---------- Objetos ---------- */
  var acciones = {
    llave: function () { return Museo.modal({ titulo: O.llave.titulo, html: '<div class="llave-grande">🔑</div>' + Museo.parrafos(O.llave.mensaje) }); },
    maleta: function () {
      return Museo.modal({ titulo: O.maleta.titulo, html: Museo.parrafos(O.maleta.mensaje) + '<div class="sellos">' +
        O.maleta.sellos.map(function (s, i) { return '<span class="sello" style="--r:' + ((i % 3) - 1) * 6 + 'deg;animation-delay:' + i * 0.1 + 's">' + Museo.esc(s) + '</span>'; }).join('') + '</div>' });
    },
    calendario: function () {
      return Museo.modal({ titulo: O.calendario.titulo, html: Museo.parrafos(O.calendario.mensaje) + '<div class="meses">' +
        O.calendario.meses.map(function (s, i) { return '<div class="mes" style="animation-delay:' + i * 0.05 + 's"><b>' + meses[i] + '</b><span>' + Museo.esc(s) + '</span></div>'; }).join('') + '</div>' });
    },
    album: function () {
      var m = Museo.modal({ titulo: O.album.titulo, html: Museo.parrafos(O.album.mensaje) + '<div class="lugares">' +
        O.album.lugares.map(function (l, i) { return '<div class="lugar" style="--r:' + ((i % 3) - 1) * 2 + 'deg">' + Museo.img(l.foto, l.nombre) + Museo.esc(l.nombre) + '</div>'; }).join('') + '</div>' });
      m.querySelectorAll('.lugar').forEach(function (el, i) {
        el.onclick = function () { var l = O.album.lugares[i]; Museo.modal({ titulo: l.nombre, html: Museo.img(l.foto, l.nombre) }); };
      });
      return m;
    },
    mesa: function () { return Museo.modal({ titulo: O.mesa.titulo, html: '<div style="text-align:center;font-size:60px">🕯️🍷🕯️</div>' + Museo.parrafos(O.mesa.mensaje) }); },
    foto: function () { return Museo.modal({ titulo: O.foto.titulo, html: Museo.img(O.foto.foto, O.foto.titulo) + Museo.parrafos(O.foto.mensaje) }); },
    suenos: abrirSuenos
  };
  document.querySelectorAll('.obj').forEach(function (el) {
    el.addEventListener('click', function () {
      var k = el.dataset.obj;
      Museo.sonido('brillo');
      acciones[k]();
      if (!vistos[k]) { vistos[k] = true; el.classList.add('visto'); indicador(); }
    });
  });
  function indicador() {
    var faltan = Object.keys(NOMBRES).filter(function (k) { return !vistos[k]; });
    var el = document.getElementById('indicador');
    if (!faltan.length) { el.textContent = '✨ Descubriste todos nuestros sueños'; Museo.completar(6, 'Ya conoces nuestro futuro juntos'); }
    else el.textContent = '✨ Toca los objetos del apartamento · descubiertos ' + (7 - faltan.length) + ' / 7';
  }
  indicador();

  /* ---------- Lista de sueños (se guarda en este dispositivo) ---------- */
  function leerSuenos() {
    try { var s = JSON.parse(localStorage.getItem(CLAVE)); if (s && s.length) return s; } catch (e) {}
    return C.suenos.map(function (t) { return { texto: t, hecho: false }; });
  }
  function guardarSuenos(s) { try { localStorage.setItem(CLAVE, JSON.stringify(s)); } catch (e) {} }
  function abrirSuenos() {
    var lista = leerSuenos();
    var m = Museo.modal({ titulo: 'Nuestra lista de sueños', html: '<div class="progreso-suenos"><i></i></div><p id="txtProg" style="text-align:center;margin:6px 0 0;font-size:1rem;opacity:.8"></p><ul class="lista-suenos"></ul>' +
      '<form class="agregar-sueno"><input maxlength="90" placeholder="Escribe un nuevo sueño…"><button class="btn">Agregar</button></form>' });
    var ul = m.querySelector('.lista-suenos');
    function pintar() {
      ul.innerHTML = lista.map(function (s, i) {
        return '<li class="' + (s.hecho ? 'cumplido' : '') + '"><input type="checkbox" data-i="' + i + '" ' + (s.hecho ? 'checked' : '') + '><span>' + Museo.esc(s.texto) + '</span><button data-b="' + i + '" title="Quitar">✕</button></li>';
      }).join('');
      var h = lista.filter(function (s) { return s.hecho; }).length;
      m.querySelector('.progreso-suenos i').style.width = (lista.length ? h / lista.length * 100 : 0) + '%';
      m.querySelector('#txtProg').textContent = h + ' de ' + lista.length + ' sueños cumplidos';
      ul.querySelectorAll('input').forEach(function (c) {
        c.onchange = function () {
          lista[c.dataset.i].hecho = c.checked; guardarSuenos(lista); pintar();
          if (c.checked) { Museo.sonido('exito'); Museo.corazones(24); Museo.toast('🎉 ¡Un sueño cumplido!'); }
        };
      });
      ul.querySelectorAll('button').forEach(function (b) { b.onclick = function () { lista.splice(+b.dataset.b, 1); guardarSuenos(lista); pintar(); }; });
    }
    m.querySelector('form').onsubmit = function (e) {
      e.preventDefault(); var inp = this.querySelector('input'), t = inp.value.trim();
      if (t) { lista.push({ texto: t, hecho: false }); guardarSuenos(lista); inp.value = ''; pintar(); Museo.sonido('brillo'); }
    };
    pintar();
    return m;
  }

  /* ---------- Ciudad iluminada por la ventana ---------- */
  var cv = document.getElementById('ciudad'), x = cv.getContext('2d'), W = cv.width, H = cv.height;
  var edificios = [], estrellas = [], fugaz = null;
  var px = 0;
  while (px < W) {
    var w = 30 + Math.random() * 60, h = 90 + Math.random() * 220, ventanas = [];
    for (var vy = H - h + 12; vy < H - 10; vy += 16) for (var vx = px + 6; vx < px + w - 8; vx += 12) {
      if (Math.random() < 0.55) ventanas.push({ x: vx, y: vy, f: Math.random() * 100, c: Math.random() < 0.8 ? '#ffd88a' : '#9fd4ff' });
    }
    edificios.push({ x: px, w: w, h: h, v: ventanas, capa: Math.random() < 0.4 ? 0 : 1 });
    px += w + 2;
  }
  for (var i = 0; i < 80; i++) estrellas.push({ x: Math.random() * W, y: Math.random() * H * 0.55, f: Math.random() * 6 });
  (function dibujar(t) {
    var gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0b1030'); gr.addColorStop(0.7, '#3b2a5e'); gr.addColorStop(1, '#a8546c');
    x.fillStyle = gr; x.fillRect(0, 0, W, H);
    estrellas.forEach(function (e) { x.fillStyle = 'rgba(255,255,255,' + (0.35 + 0.35 * Math.sin(t / 600 + e.f)) + ')'; x.fillRect(e.x, e.y, 1.6, 1.6); });
    var lg = x.createRadialGradient(480, 80, 20, 480, 80, 70); lg.addColorStop(0, 'rgba(255,246,216,.5)'); lg.addColorStop(1, 'rgba(255,246,216,0)'); x.fillStyle = lg; x.fillRect(410, 10, 140, 140);
    x.fillStyle = '#fff6d8'; x.beginPath(); x.arc(480, 80, 28, 0, 7); x.fill();
    if (!fugaz && Math.random() < 0.004) fugaz = { x: Math.random() * W, y: 20 + Math.random() * 80, t: 0 };
    if (fugaz) {
      fugaz.t += 1; var fx = fugaz.x - fugaz.t * 6, fy = fugaz.y + fugaz.t * 2.5;
      var g2 = x.createLinearGradient(fx, fy, fx + 70, fy - 28); g2.addColorStop(0, '#fff'); g2.addColorStop(1, 'rgba(255,255,255,0)');
      x.strokeStyle = g2; x.lineWidth = 2; x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx + 70, fy - 28); x.stroke();
      if (fugaz.t > 40) fugaz = null;
    }
    [0, 1].forEach(function (capa) {
      edificios.forEach(function (b) {
        if (b.capa !== capa) return;
        var esc = capa ? 1 : 0.8, bh = b.h * esc;
        x.fillStyle = capa ? '#14102a' : '#231c40'; x.fillRect(b.x, H - bh, b.w, bh);
        b.v.forEach(function (v) {
          if (capa === 0) return;
          var on = Math.sin(t / 3000 + v.f) > -0.7;
          if (on) { x.fillStyle = v.c; x.globalAlpha = 0.85; x.fillRect(v.x, v.y, 6, 8); x.globalAlpha = 1; }
        });
      });
    });
    requestAnimationFrame(dibujar);
  })(0);
})();
