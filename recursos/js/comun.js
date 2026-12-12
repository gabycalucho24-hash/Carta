/* =========================================================
   UTILIDADES COMPARTIDAS DEL MUSEO
   Música, ventanas (modales), avisos, sonidos, controles
   táctiles y efectos. Las usan el pasillo y todas las salas.
   ========================================================= */
(function () {
  var Museo = {};
  window.Museo = Museo;

  /* ---------- Texto seguro ---------- */
  Museo.esc = function (t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  /* Permite saltos de línea en textos personalizados */
  Museo.parrafos = function (t) {
    return String(t || '').split(/\n\s*\n/).map(function (p) {
      return '<p>' + Museo.esc(p).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  };

  /* ---------- Imagen de respaldo si falta una foto ---------- */
  Museo.FOTO_RESPALDO = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7c6d0"/><stop offset="1" stop-color="#b98bd6"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><path d="M200 230 C120 170 100 120 140 95 C170 78 195 95 200 115 C205 95 230 78 260 95 C300 120 280 170 200 230Z" fill="#fff" opacity=".85"/><text x="200" y="270" font-family="Georgia" font-size="18" text-anchor="middle" fill="#fff">Tu foto aquí</text></svg>');
  Museo.img = function (src, alt, clase) {
    return '<img src="' + Museo.esc(src) + '" alt="' + Museo.esc(alt || '') + '" class="' + (clase || '') +
      '" loading="lazy" onerror="this.onerror=null;this.src=Museo.FOTO_RESPALDO">';
  };

  /* ---------- Sonidos sintetizados (no necesitan archivos) ---------- */
  var ctxAudio = null;
  function ctx() {
    if (!ctxAudio) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctxAudio = new C();
    }
    if (ctxAudio.state === 'suspended') ctxAudio.resume();
    return ctxAudio;
  }
  Museo.contextoAudio = ctx;
  function nota(f, t0, dur, tipo, vol) {
    var c = ctx(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = tipo || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, c.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.15, c.currentTime + t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + 0.05);
  }
  Museo.sonido = function (tipo) {
    if (Museo.silencio) return;
    try {
      switch (tipo) {
        case 'click': nota(660, 0, 0.08, 'triangle', 0.08); break;
        case 'brillo': [880, 1175, 1568].forEach(function (f, i) { nota(f, i * 0.07, 0.35, 'sine', 0.09); }); break;
        case 'moneda': nota(988, 0, 0.08, 'square', 0.06); nota(1319, 0.08, 0.25, 'square', 0.06); break;
        case 'abrir': [392, 523, 659, 784].forEach(function (f, i) { nota(f, i * 0.06, 0.3, 'triangle', 0.08); }); break;
        case 'error': nota(220, 0, 0.18, 'sawtooth', 0.05); nota(180, 0.12, 0.25, 'sawtooth', 0.05); break;
        case 'exito': [523, 659, 784, 1047, 1319].forEach(function (f, i) { nota(f, i * 0.09, 0.5, 'triangle', 0.09); }); break;
        case 'tocar': nota(110, 0, 0.12, 'sine', 0.35); nota(100, 0.28, 0.12, 'sine', 0.35); nota(105, 0.56, 0.14, 'sine', 0.35); break;
        case 'paso': nota(140 + Math.random() * 30, 0, 0.05, 'sine', 0.04); break;
      }
    } catch (e) {}
  };

  /* ---------- Música de ambiente ---------- */
  var CLAVE_SILENCIO = 'museoAmor.silencio';
  try { Museo.silencio = localStorage.getItem(CLAVE_SILENCIO) === '1'; } catch (e) { Museo.silencio = false; }
  Museo.musica = function (src, volumen) {
    var a = new Audio();
    a.src = src; a.loop = true; a.volume = volumen == null ? 0.35 : volumen; a.preload = 'auto';
    Museo.audioAmbiente = a;
    function intentar() { if (!Museo.silencio && a.paused && !Museo.musicaPausadaPorOtro) a.play().catch(function () {}); }
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
      window.addEventListener(ev, intentar, { once: false, passive: true });
    });
    intentar();
    return a;
  };
  Museo.alternarSilencio = function (boton) {
    Museo.silencio = !Museo.silencio;
    try { localStorage.setItem(CLAVE_SILENCIO, Museo.silencio ? '1' : '0'); } catch (e) {}
    if (Museo.audioAmbiente) { if (Museo.silencio) Museo.audioAmbiente.pause(); else Museo.audioAmbiente.play().catch(function () {}); }
    if (boton) boton.textContent = Museo.silencio ? '🔇' : '🎵';
  };
  /* Baja la música mientras suena otra cosa (voz, video) */
  Museo.pausarAmbiente = function (si) {
    Museo.musicaPausadaPorOtro = si;
    var a = Museo.audioAmbiente; if (!a) return;
    if (si) a.pause(); else if (!Museo.silencio) a.play().catch(function () {});
  };

  /* ---------- Avisos ---------- */
  Museo.toast = function (texto, ms) {
    var cont = document.querySelector('.toasts');
    if (!cont) { cont = document.createElement('div'); cont.className = 'toasts'; document.body.appendChild(cont); }
    var t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = texto;
    cont.appendChild(t);
    setTimeout(function () { t.classList.add('fuera'); }, ms || 2800);
    setTimeout(function () { t.remove(); }, (ms || 2800) + 600);
  };

  /* ---------- Ventanas (modales) ---------- */
  Museo.modal = function (op) {
    op = op || {};
    var fondo = document.createElement('div');
    fondo.className = 'modal-fondo ' + (op.claseFondo || '');
    fondo.innerHTML = '<div class="modal ' + (op.clase || '') + '" role="dialog" aria-modal="true">' +
      '<button class="modal-cerrar" aria-label="Cerrar">✕</button>' +
      (op.titulo ? '<h2 class="modal-titulo">' + op.titulo + '</h2>' : '') +
      '<div class="modal-cuerpo">' + (op.html || '') + '</div></div>';
    document.body.appendChild(fondo);
    requestAnimationFrame(function () { fondo.classList.add('visible'); });
    Museo.modalAbierto = true;
    function cerrar() {
      if (fondo.cerrando) return; fondo.cerrando = true;
      fondo.classList.remove('visible');
      fondo.querySelectorAll('video,audio').forEach(function (m) { m.pause(); });
      document.removeEventListener('keydown', tecla);
      setTimeout(function () { fondo.remove(); Museo.modalAbierto = !!document.querySelector('.modal-fondo'); if (op.alCerrar) op.alCerrar(); }, 350);
    }
    function tecla(e) { if (e.key === 'Escape') cerrar(); }
    document.addEventListener('keydown', tecla);
    fondo.querySelector('.modal-cerrar').onclick = cerrar;
    fondo.addEventListener('pointerdown', function (e) { if (e.target === fondo) cerrar(); });
    fondo.cerrar = cerrar;
    fondo.cuerpo = fondo.querySelector('.modal-cuerpo');
    Museo.sonido('abrir');
    return fondo;
  };

  /* ---------- Lluvia y explosión de corazones ---------- */
  Museo.corazones = function (n, origen) {
    n = n || 30;
    var simbolos = ['❤', '💖', '💕', '💗', '✨'];
    for (var i = 0; i < n; i++) {
      var c = document.createElement('div');
      c.className = 'corazon-vuela';
      c.textContent = simbolos[i % simbolos.length];
      var x = origen ? origen.x : Math.random() * innerWidth;
      var y = origen ? origen.y : innerHeight + 20;
      c.style.left = x + 'px'; c.style.top = y + 'px';
      c.style.setProperty('--dx', (Math.random() * 2 - 1) * (origen ? 260 : 80) + 'px');
      c.style.setProperty('--dy', -(origen ? 120 + Math.random() * 260 : innerHeight * (0.6 + Math.random() * 0.5)) + 'px');
      c.style.fontSize = 14 + Math.random() * 22 + 'px';
      c.style.animationDelay = Math.random() * (origen ? 0.15 : 1.2) + 's';
      document.body.appendChild(c);
      setTimeout(function (el) { el.remove(); }, 3800, c);
    }
  };

  /* ---------- Guardar el estado de cada sala (en este dispositivo) ---------- */
  Museo.estadoSala = function (n, valores) {
    var k = 'museoAmor.sala.' + n, e = {};
    try { e = JSON.parse(localStorage.getItem(k)) || {}; } catch (er) {}
    if (valores) { for (var c in valores) e[c] = valores[c]; try { localStorage.setItem(k, JSON.stringify(e)); } catch (er) {} }
    return e;
  };

  /* ---------- Marcar sala como completada ---------- */
  Museo.completar = function (n, mensaje) {
    var yaEstaba = window.Progreso && Progreso.completada(n);
    if (window.Progreso) Progreso.completar(n);
    if (yaEstaba) return;
    setTimeout(function () {
      Museo.toast('💝 ' + (mensaje || '¡Sala completada!') + '<br><small>Salas completadas: ' + Progreso.cuentaCompletas() + ' / ' + Progreso.SALAS.length + '</small>', 4200);
      if (Progreso.secretoDesbloqueado()) {
        setTimeout(function () { Museo.toast('🗝️ Algo ha cambiado al final del pasillo…', 5000); }, 2200);
      }
    }, 400);
  };

  /* ---------- Barra superior de cada sala ---------- */
  Museo.iniciarSala = function (op) {
    if (window.Progreso) Progreso.visitar(op.numero);
    var barra = document.createElement('div');
    barra.className = 'barra-sala';
    barra.innerHTML = '<a class="btn-volver" href="../../index.html?desde=' + op.numero + '">← Volver al pasillo</a>' +
      '<div class="barra-titulo"><span>Sala ' + op.romano + '</span>' + Museo.esc(op.titulo) + '</div>' +
      '<button class="btn-musica" title="Música">' + (Museo.silencio ? '🔇' : '🎵') + '</button>';
    document.body.appendChild(barra);
    barra.querySelector('.btn-musica').onclick = function () { Museo.alternarSilencio(this); };
    if (op.musica) Museo.musica(op.musica, op.volumen);
    // Cortina de entrada
    var cortina = document.createElement('div');
    cortina.className = 'cortina-entrada';
    cortina.innerHTML = '<div><small>Sala ' + op.romano + '</small><h1>' + Museo.esc(op.titulo) + '</h1></div>';
    document.body.appendChild(cortina);
    setTimeout(function () { cortina.classList.add('fuera'); }, 1300);
    setTimeout(function () { cortina.remove(); }, 2400);
  };

  /* ---------- Escenario escalable (para salas ilustradas) ---------- */
  Museo.escenario = function (el, ancho, alto) {
    function ajustar() {
      var s = Math.min(innerWidth / ancho, innerHeight / alto);
      el.style.width = ancho + 'px'; el.style.height = alto + 'px';
      el.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
    }
    el.classList.add('escenario');
    addEventListener('resize', ajustar); ajustar();
    // Sugerencia de girar el teléfono
    if (innerHeight > innerWidth && 'ontouchstart' in window && ancho > alto) {
      Museo.toast('📱↻ Gira tu teléfono para verlo mejor', 4500);
    }
  };

  /* ---------- Teclas de movimiento + cruceta táctil ---------- */
  Museo.teclas = { arriba: false, abajo: false, izq: false, der: false, girarIzq: false, girarDer: false };
  var mapa = {
    ArrowUp: 'arriba', KeyW: 'arriba', ArrowDown: 'abajo', KeyS: 'abajo',
    ArrowLeft: 'izq', KeyA: 'izq', ArrowRight: 'der', KeyD: 'der', KeyQ: 'girarIzq', KeyE: 'girarDer'
  };
  addEventListener('keydown', function (e) {
    var k = mapa[e.code];
    if (k && !Museo.modalAbierto && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable) {
      Museo.teclas[k] = true; e.preventDefault();
    }
  });
  addEventListener('keyup', function (e) { var k = mapa[e.code]; if (k) Museo.teclas[k] = false; });
  addEventListener('blur', function () { for (var k in Museo.teclas) Museo.teclas[k] = false; });

  /* Texto de ayuda distinto en celulares */
  document.addEventListener('DOMContentLoaded', function () {
    if (window.matchMedia && matchMedia('(pointer: coarse)').matches) {
      document.querySelectorAll('.ayuda-controles').forEach(function (a) {
        a.textContent = a.dataset.movil || 'Usa la cruceta para caminar · desliza el dedo para mirar · toca los objetos';
      });
    }
  });

  Museo.cruceta = function (op) {
    op = op || {};
    var d = document.createElement('div');
    d.className = 'cruceta' + (op.siempre ? ' siempre' : '');
    d.innerHTML = '<button data-k="arriba">▲</button><button data-k="izq">◀</button><button data-k="der">▶</button><button data-k="abajo">▼</button>';
    d.querySelectorAll('button').forEach(function (b) {
      var k = b.dataset.k;
      function on(e) { e.preventDefault(); Museo.teclas[k] = true; b.classList.add('activo'); }
      function off(e) { Museo.teclas[k] = false; b.classList.remove('activo'); }
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off);
      b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
    });
    document.body.appendChild(d);
    return d;
  };
})();
