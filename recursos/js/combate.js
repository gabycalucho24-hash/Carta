/* =========================================================
   MOTOR DE COMBATE ARCADE (caricaturesco, sin violencia gráfica)
   Lo usan la Sala 9 (octágono) y la Sala 11 (arenas fantásticas).
   - 1 jugador contra la computadora, o 2 jugadores en el mismo teclado
   - Barra de energía, defensa, esquivar, especial, puntos, rondas y tiempo
   - Controles táctiles para celular
   ========================================================= */
(function () {
  var W = 1280, H = 720, PISO = 600;

  function Combate(op) {
    var self = this;
    this.op = op;
    this.cont = op.contenedor;
    this.cv = document.createElement('canvas');
    this.cv.className = 'lienzo-combate';
    this.cont.appendChild(this.cv);
    this.g = this.cv.getContext('2d');
    this.dosJugadores = !!op.dosJugadores;
    this.rondasGanar = op.rondasGanar || 2;
    this.duracion = op.duracionRonda || 35;
    this.ronda = 1; this.victorias = [0, 0];
    this.efectos = []; this.proyectiles = []; this.mensajes = [];
    this.estado = 'intro'; this.tEstado = 0;
    this.p = [nuevo(op.p1, 340, 1), nuevo(op.p2, 940, -1)];
    this.p[0].puntos = 0; this.p[1].puntos = 0;
    this.teclas = {};
    this._ajustar = function () {
      var r = self.cont.getBoundingClientRect(), d = Math.min(1.5, window.devicePixelRatio || 1);
      self.cv.width = r.width * d; self.cv.height = r.height * d;
      self.esc = Math.min(r.width / W, r.height / H) * d;
      self.ox = (self.cv.width - W * self.esc) / 2; self.oy = (self.cv.height - H * self.esc) / 2;
    };
    addEventListener('resize', this._ajustar); this._ajustar();
    this._kd = function (e) { if (self.vivo) { self.teclas[e.code] = true; if (/Arrow|Space/.test(e.code)) e.preventDefault(); } };
    this._ku = function (e) { self.teclas[e.code] = false; };
    addEventListener('keydown', this._kd); addEventListener('keyup', this._ku);
    this._tactiles();
    this.vivo = true;
    this.ultimo = performance.now();
    this.iniciarRonda();
    requestAnimationFrame(function bucle(t) { if (!self.vivo) return; self.paso(t); requestAnimationFrame(bucle); });
  }

  function nuevo(d, x, dir) {
    var f = { d: d, x: x, y: PISO, vx: 0, vy: 0, dir: dir, hp: 100, esp: 0, estado: 'quieto', t: 0, enfriar: 0, inv: 0, golpeado: 0, foto: null };
    if (d.foto) { var im = new Image(); im.onload = function () { f.foto = im; }; im.src = d.foto; }
    return f;
  }

  var P = Combate.prototype;

  P.iniciarRonda = function () {
    var p = this.p;
    p[0].x = 340; p[1].x = 940; p[0].hp = p[1].hp = 100; p[0].estado = p[1].estado = 'quieto';
    p[0].esp = Math.min(p[0].esp, 40); p[1].esp = Math.min(p[1].esp, 40);
    this.tiempo = this.duracion; this.proyectiles = [];
    this.estado = 'intro'; this.tEstado = 0;
    this.anuncio('RONDA ' + this.ronda, '¡A PELEAR!');
    if (window.Museo) Museo.sonido('tocar');
  };
  P.anuncio = function (a, b) { this.banner = { a: a, b: b, t: 0 }; };
  P.mensaje = function (txt, color) { if (this.mensajes.some(function (m) { return m.txt === txt; })) return; this.mensajes.push({ txt: txt, t: 0, color: color || '#fff' }); if (this.mensajes.length > 2) this.mensajes.shift(); };

  /* ---------- Controles ---------- */
  var MAPA = [
    { izq: 'KeyA', der: 'KeyD', golpe: 'KeyF', defensa: 'KeyG', esquivar: 'KeyH', especial: 'KeyR', salto: 'KeyW' },
    { izq: 'ArrowLeft', der: 'ArrowRight', golpe: 'KeyJ', defensa: 'KeyK', esquivar: 'KeyL', especial: 'KeyI', salto: 'ArrowUp' }
  ];
  P._tactiles = function () {
    var self = this, d = document.createElement('div');
    d.className = 'controles-combate';
    d.innerHTML = '<div class="cc-mover"><button data-a="izq">◀</button><button data-a="salto">▲</button><button data-a="der">▶</button></div>' +
      '<div class="cc-acciones"><button data-a="golpe">👊<span>Golpe</span></button><button data-a="defensa">🛡️<span>Defensa</span></button>' +
      '<button data-a="esquivar">💨<span>Esquivar</span></button><button data-a="especial" class="cc-esp">✨<span>Especial</span></button></div>';
    d.querySelectorAll('button').forEach(function (b) {
      var a = b.dataset.a, code = MAPA[0][a];
      var on = function (e) { e.preventDefault(); self.teclas[code] = true; b.classList.add('on'); };
      var off = function () { self.teclas[code] = false; b.classList.remove('on'); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
    });
    this.cont.appendChild(d); this.tactil = d;
  };
  P.entrada = function (i) {
    var k = MAPA[i], T = this.teclas;
    if (i === 1 && !this.dosJugadores) return this.ia();
    return { izq: T[k.izq], der: T[k.der], golpe: T[k.golpe], defensa: T[k.defensa], esquivar: T[k.esquivar], especial: T[k.especial], salto: T[k.salto] };
  };
  P.ia = function () {
    var yo = this.p[1], otro = this.p[0], d = Math.abs(yo.x - otro.x), r = {};
    this._iaT = (this._iaT || 0) - 1;
    if (this._iaT > 0) return this._iaUlt;
    this._iaT = 6 + Math.random() * 10;
    if (yo.esp >= 100 && Math.random() < 0.5) r.especial = true;
    else if (d > 150) { if (otro.x < yo.x) r.izq = true; else r.der = true; }
    else {
      var x = Math.random();
      if (otro.estado === 'golpe' && x < 0.45) r.defensa = true;
      else if (x < 0.55) r.golpe = true;
      else if (x < 0.65) r.esquivar = true;
      else if (x < 0.75) { if (otro.x < yo.x) r.der = true; else r.izq = true; }
      else if (x < 0.8) r.salto = true;
    }
    this._iaUlt = r; return r;
  };

  /* ---------- Lógica ---------- */
  P.paso = function (t) {
    var dt = Math.min(0.05, (t - this.ultimo) / 1000); this.ultimo = t;
    this.tEstado += dt;
    if (this.banner) { this.banner.t += dt; if (this.banner.t > 1.8) this.banner = null; }
    if (this.estado === 'intro' && this.tEstado > 1.6) { this.estado = 'pelea'; this.tEstado = 0; }
    if (this.estado === 'pelea' && !(window.Museo && Museo.modalAbierto)) {
      this.tiempo -= dt;
      for (var i = 0; i < 2; i++) this.actualizar(i, dt);
      this.actualizarProyectiles(dt);
      if (this.p[0].hp <= 0 || this.p[1].hp <= 0 || this.tiempo <= 0) this.finRonda();
    } else if (this.estado === 'pelea') {
      // pausado mientras hay una ventana abierta
    } else {
      for (var j = 0; j < 2; j++) this.fisica(this.p[j], dt);
    }
    if (this.estado === 'finRonda' && this.tEstado > 2.6) {
      if (this.victorias[0] >= this.rondasGanar || this.victorias[1] >= this.rondasGanar) this.terminar();
      else { this.ronda++; this.iniciarRonda(); }
    }
    this.efectos = this.efectos.filter(function (e) { e.t += dt; return e.t < e.vida; });
    this.mensajes = this.mensajes.filter(function (m) { m.t += dt; return m.t < 2.6; });
    this.dibujar(t / 1000);
  };

  P.actualizar = function (i, dt) {
    var f = this.p[i], o = this.p[1 - i], c = this.entrada(i);
    f.t += dt; f.enfriar -= dt; f.inv -= dt; f.golpeado -= dt;
    if (f.estado === 'mareado') { this.fisica(f, dt); return; }
    var ocupado = f.estado === 'golpe' || f.estado === 'especial' || f.estado === 'esquiva' || f.golpeado > 0;
    if (!ocupado) {
      f.estado = c.defensa ? 'defensa' : 'quieto';
      var mov = (c.der ? 1 : 0) - (c.izq ? 1 : 0);
      f.vx = f.estado === 'defensa' ? mov * 120 : mov * 330;
      if (mov && f.estado !== 'defensa') f.estado = 'camina';
      if (c.salto && f.y >= PISO) f.vy = -820;
      if (c.golpe && f.enfriar <= 0) { f.estado = 'golpe'; f.t = 0; f.enfriar = 0.38; f.pego = false; if (window.Museo) Museo.sonido('click'); }
      else if (c.esquivar && f.enfriar <= 0) { f.estado = 'esquiva'; f.t = 0; f.enfriar = 0.6; f.inv = 0.4; f.vx = -f.dir * 620; }
      else if (c.especial && f.esp >= 100) {
        f.estado = 'especial'; f.t = 0; f.esp = 0; f.enfriar = 0.8;
        this.proyectiles.push({ x: f.x + f.dir * 70, y: f.y - 150, vx: f.dir * 720, de: i, t: 0 });
        this.anuncioCorto(f.d.especial || '¡ESPECIAL!', f.d.color);
        if (window.Museo) Museo.sonido('brillo');
      }
    }
    if (f.estado === 'golpe') {
      f.vx = 0;
      if (f.t > 0.1 && !f.pego) { f.pego = true; this.intentarGolpe(i); }
      if (f.t > 0.3) f.estado = 'quieto';
    }
    if (f.estado === 'esquiva' && f.t > 0.32) { f.estado = 'quieto'; f.vx = 0; }
    if (f.estado === 'especial' && f.t > 0.5) f.estado = 'quieto';
    f.dir = o.x > f.x ? 1 : -1;
    this.fisica(f, dt);
    // no atravesarse
    var sep = 90 - Math.abs(f.x - o.x);
    if (sep > 0) { f.x -= f.dir * sep / 2; }
  };
  P.fisica = function (f, dt) {
    f.vy += 2200 * dt; f.y += f.vy * dt;
    if (f.y > PISO) { f.y = PISO; f.vy = 0; }
    f.x += f.vx * dt; f.x = Math.max(90, Math.min(W - 90, f.x));
    if (f.golpeado > 0) f.vx *= 0.88;
  };
  P.intentarGolpe = function (i) {
    var f = this.p[i], o = this.p[1 - i];
    var d = (o.x - f.x) * f.dir;
    if (d < 0 || d > 140 || Math.abs(o.y - f.y) > 120) return;
    this.recibir(i, 1 - i, 8 + Math.random() * 3, f.x + f.dir * 90, f.y - 160, false);
  };
  P.recibir = function (deI, aI, dano, ex, ey, especial) {
    var f = this.p[deI], o = this.p[aI];
    if (o.inv > 0 || o.estado === 'mareado') {
      this.texto(ex, ey, '¡ESQUIVÓ!', '#8fd3ff'); o.puntos += 5; return;
    }
    if (o.estado === 'defensa') {
      o.hp -= dano * 0.15; o.puntos += 5; f.puntos += 2;
      this.texto(ex, ey, '¡BLOQUEO!', '#ffd23f'); o.vx = f.dir * 160; o.golpeado = 0.12;
      if (window.Museo) Museo.sonido('paso');
      return;
    }
    o.hp -= dano; o.golpeado = especial ? 0.5 : 0.25; o.vx = f.dir * (especial ? 520 : 300);
    if (especial) o.vy = -500;
    f.puntos += especial ? 30 : 10; f.esp = Math.min(100, f.esp + 14); o.esp = Math.min(100, o.esp + 8);
    var palabras = especial ? ['¡SÚPER AMOR!', '¡KABOOM!', '¡WOW!'] : ['¡POW!', '¡ZAS!', '¡PUM!', '¡BAM!', '¡PAF!'];
    this.texto(ex, ey, palabras[Math.random() * palabras.length | 0], especial ? '#ff6f9c' : '#fff');
    for (var k = 0; k < (especial ? 16 : 7); k++) this.efectos.push({ tipo: k % 3 ? 'estrella' : 'corazon', x: ex, y: ey, vx: (Math.random() - .5) * 500, vy: -Math.random() * 400, t: 0, vida: 0.8 });
    if (window.Museo) Museo.sonido(especial ? 'exito' : 'moneda');
    if (Math.random() < 0.35 && this.op.frases && this.op.frases.length) this.mensaje(this.op.frases[Math.random() * this.op.frases.length | 0], f.d.color);
    if (o.hp <= 0) { o.hp = 0; o.estado = 'mareado'; }
  };
  P.actualizarProyectiles = function (dt) {
    var self = this;
    this.proyectiles = this.proyectiles.filter(function (pr) {
      pr.t += dt; pr.x += pr.vx * dt;
      var o = self.p[1 - pr.de];
      if (Math.abs(pr.x - o.x) < 70 && Math.abs(pr.y - (o.y - 150)) < 140) { self.recibir(pr.de, 1 - pr.de, 18, pr.x, pr.y, true); return false; }
      return pr.x > -100 && pr.x < W + 100;
    });
  };
  P.texto = function (x, y, txt, color) { this.efectos.push({ tipo: 'texto', x: x, y: y, txt: txt, color: color, t: 0, vida: 0.9 }); };
  P.anuncioCorto = function (txt, color) { this.efectos.push({ tipo: 'centro', txt: txt, color: color, t: 0, vida: 1.1 }); };

  P.finRonda = function () {
    var a = this.p[0], b = this.p[1], g;
    if (a.hp !== b.hp) g = a.hp > b.hp ? 0 : 1; else g = a.puntos >= b.puntos ? 0 : 1;
    this.victorias[g]++;
    this.estado = 'finRonda'; this.tEstado = 0;
    this.p[1 - g].estado = 'mareado'; this.p[g].estado = 'celebra';
    this.anuncio(this.tiempo <= 0 ? '¡TIEMPO!' : '¡K.O. DE AMOR!', this.p[g].d.nombre + ' gana la ronda');
    if (window.Museo) Museo.sonido('exito');
  };
  P.terminar = function () {
    this.estado = 'fin';
    var g = this.victorias[0] > this.victorias[1] ? 0 : 1;
    if (this.op.alTerminar) this.op.alTerminar({ ganador: g, nombre: this.p[g].d.nombre, victorias: this.victorias.slice(), puntos: [this.p[0].puntos, this.p[1].puntos] });
  };
  P.destruir = function () {
    this.vivo = false;
    removeEventListener('resize', this._ajustar); removeEventListener('keydown', this._kd); removeEventListener('keyup', this._ku);
    this.cv.remove(); if (this.tactil) this.tactil.remove();
  };

  /* ---------- Dibujo ---------- */
  P.dibujar = function (ts) {
    var g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, this.cv.width, this.cv.height);
    g.setTransform(this.esc, 0, 0, this.esc, this.ox, this.oy);
    g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip();
    if (this.op.fondo) this.op.fondo(g, ts, W, H, PISO); else { g.fillStyle = '#222'; g.fillRect(0, 0, W, H); }
    var self = this;
    this.p.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (f) { self.luchador(f, ts); });
    this.proyectiles.forEach(function (pr) {
      g.save(); g.translate(pr.x, pr.y); g.rotate(pr.t * 12);
      g.font = '90px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(self.op.iconoEspecial || '💖', 0, 0); g.restore();
    });
    this.efectos.forEach(function (e) {
      var k = e.t / e.vida; g.globalAlpha = 1 - k;
      if (e.tipo === 'texto') {
        g.font = '900 ' + (54 + k * 20) + 'px Impact, sans-serif'; g.textAlign = 'center'; g.lineWidth = 8; g.strokeStyle = '#000';
        g.strokeText(e.txt, e.x, e.y - k * 60); g.fillStyle = e.color; g.fillText(e.txt, e.x, e.y - k * 60);
      } else if (e.tipo === 'centro') {
        g.font = '900 ' + (90 - k * 10) + 'px Impact, sans-serif'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#000';
        g.strokeText(e.txt, W / 2, 300); g.fillStyle = e.color || '#ffd23f'; g.fillText(e.txt, W / 2, 300);
      } else {
        e.x += e.vx * 0.016; e.y += e.vy * 0.016; e.vy += 18;
        g.font = '34px serif'; g.textAlign = 'center'; g.fillText(e.tipo === 'corazon' ? '💖' : '⭐', e.x, e.y);
      }
      g.globalAlpha = 1;
    });
    this.hud(ts);
    g.restore();
  };

  P.luchador = function (f, ts) {
    var g = this.g, d = f.d, s = 1;
    var resp = Math.sin(ts * 6 + f.x) * 4;
    var golpeX = f.estado === 'golpe' ? Math.sin(Math.min(1, f.t / 0.3) * Math.PI) * 70 : 0;
    g.save(); g.translate(f.x, f.y);
    // sombra
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 0, 70, 16, 0, 0, 7); g.fill();
    if (f.inv > 0) g.globalAlpha = 0.5;
    if (f.golpeado > 0) g.translate(Math.sin(ts * 80) * 4, 0);
    g.scale(f.dir, 1);
    var cuerpo = d.color || '#ff6f9c', sec = d.color2 || '#2b2d6e';
    // piernas
    var paso = f.estado === 'camina' ? Math.sin(ts * 14) * 14 : 0;
    g.fillStyle = sec;
    g.fillRect(-30 + paso, -110, 24, 110); g.fillRect(8 - paso, -110, 24, 110);
    g.fillStyle = '#222'; g.fillRect(-34 + paso, -10, 32, 12); g.fillRect(6 - paso, -10, 32, 12);
    // torso
    g.fillStyle = cuerpo; roundRect(g, -45, -250 + resp, 90, 150, 30); g.fill();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '36px serif'; g.textAlign = 'center'; g.fillText(d.emblema || '❤', 0, -160 + resp);
    // cinturón / faja
    g.fillStyle = d.faja || '#ffd23f'; g.fillRect(-46, -118, 92, 16);
    // brazos y guantes
    var guante = d.guante || '#e63946';
    var defensa = f.estado === 'defensa';
    g.strokeStyle = cuerpo; g.lineWidth = 22; g.lineCap = 'round';
    var bx = defensa ? 40 : 45 + golpeX, by = defensa ? -235 : -200 + (f.estado === 'golpe' ? -15 : 0);
    g.beginPath(); g.moveTo(20, -215 + resp); g.lineTo(bx, by); g.stroke();
    g.beginPath(); g.moveTo(-10, -215 + resp); g.lineTo(defensa ? 30 : 20, defensa ? -260 : -185); g.stroke();
    g.fillStyle = guante;
    g.beginPath(); g.arc(bx + 6, by, 26, 0, 7); g.fill();
    g.beginPath(); g.arc(defensa ? 36 : 26, defensa ? -262 : -185, 24, 0, 7); g.fill();
    if (f.estado === 'especial') { g.fillStyle = 'rgba(255,215,90,.5)'; g.beginPath(); g.arc(0, -180, 130 + Math.sin(ts * 30) * 10, 0, 7); g.fill(); }
    // cabeza con foto
    var hy = -300 + resp;
    g.fillStyle = '#f2c9a0'; g.beginPath(); g.arc(0, hy, 56, 0, 7); g.fill();
    if (f.foto) {
      g.save(); g.beginPath(); g.arc(0, hy, 54, 0, 7); g.clip();
      g.scale(f.dir, 1); // la foto nunca se ve al revés
      var im = f.foto, r = Math.max(108 / im.width, 108 / im.height);
      g.drawImage(im, -im.width * r / 2, hy - im.height * r / 2, im.width * r, im.height * r);
      g.restore();
    } else {
      g.fillStyle = '#222'; g.beginPath(); g.arc(16, hy - 8, 6, 0, 7); g.arc(-10, hy - 8, 6, 0, 7); g.fill();
      g.strokeStyle = '#222'; g.lineWidth = 4; g.beginPath(); g.arc(4, hy + 12, 16, 0.2, Math.PI - 0.2); g.stroke();
    }
    g.lineWidth = 6; g.strokeStyle = d.color || '#fff'; g.beginPath(); g.arc(0, hy, 56, 0, 7); g.stroke();
    if (d.accesorio) { g.font = '56px serif'; g.textAlign = 'center'; g.fillText(d.accesorio, 0, hy - 52); }
    if (f.estado === 'mareado') {
      for (var k = 0; k < 3; k++) { var a = ts * 4 + k * 2.1; g.font = '30px serif'; g.fillText(k === 1 ? '💫' : '🐤', Math.cos(a) * 70, hy - 70 + Math.sin(a) * 18); }
    }
    if (f.estado === 'celebra') { g.font = '50px serif'; g.fillText('🏆', 0, hy - 110 + Math.sin(ts * 8) * 8); }
    g.restore();
  };

  P.hud = function (ts) {
    var g = this.g, self = this;
    g.save(); g.translate(0, 50);
    [0, 1].forEach(function (i) {
      var f = self.p[i], izq = i === 0, x = izq ? 40 : W - 40 - 480;
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(x - 6, 30, 492, 48);
      var w = 480 * Math.max(0, f.hp) / 100;
      var gr = g.createLinearGradient(x, 0, x + 480, 0); gr.addColorStop(0, f.d.color || '#ff6f9c'); gr.addColorStop(1, '#ffd23f');
      g.fillStyle = gr; g.fillRect(izq ? x : x + 480 - w, 36, w, 26);
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x, 36, 480, 8);
      g.fillStyle = '#5bc0ff'; var we = 300 * f.esp / 100; g.fillRect(izq ? x : x + 480 - we, 66, we, 8);
      if (f.esp >= 100 && Math.floor(ts * 4) % 2) { g.fillStyle = '#fff'; g.font = 'bold 16px Montserrat, sans-serif'; g.textAlign = izq ? 'left' : 'right'; g.fillText('¡ESPECIAL LISTO!', izq ? x + 310 : x + 170, 75); }
      g.font = '900 30px Impact, sans-serif'; g.textAlign = izq ? 'left' : 'right'; g.fillStyle = '#fff'; g.lineWidth = 5; g.strokeStyle = '#000';
      var nom = f.d.nombre.toUpperCase();
      g.strokeText(nom, izq ? x : x + 480, 112); g.fillText(nom, izq ? x : x + 480, 112);
      g.font = 'bold 18px Montserrat, sans-serif'; g.fillStyle = '#ffd23f';
      g.fillText(f.puntos + ' pts', izq ? x : x + 480, 136);
      for (var v = 0; v < self.rondasGanar; v++) { g.fillStyle = v < self.victorias[i] ? '#ffd23f' : 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(izq ? x + 130 + v * 24 : x + 350 - v * 24, 130, 9, 0, 7); g.fill(); }
    });
    g.fillStyle = 'rgba(0,0,0,.7)'; roundRect(g, W / 2 - 60, 20, 120, 70, 12); g.fill();
    g.fillStyle = this.tiempo < 8 ? '#ff6f6f' : '#fff'; g.font = '900 50px Impact, sans-serif'; g.textAlign = 'center';
    g.fillText(Math.max(0, Math.ceil(this.tiempo)), W / 2, 75);
    g.font = 'bold 14px Montserrat, sans-serif'; g.fillStyle = '#ffd23f'; g.fillText('RONDA ' + this.ronda, W / 2, 110);
    g.restore();
    // mensajes graciosos / románticos
    this.mensajes.forEach(function (m, k) {
      var a = Math.min(1, m.t * 3) * Math.min(1, (2.6 - m.t) * 2);
      g.globalAlpha = a; g.font = 'italic 600 26px Georgia, serif'; g.textAlign = 'center';
      var tw = g.measureText(m.txt).width + 40;
      g.fillStyle = 'rgba(0,0,0,.65)'; roundRect(g, W / 2 - tw / 2, 200 + k * 52, tw, 44, 22); g.fill();
      g.fillStyle = '#fff'; g.fillText(m.txt, W / 2, 231 + k * 52); g.globalAlpha = 1;
    });
    if (this.banner) {
      var b = this.banner, e = Math.min(1, b.t * 4), fuera = b.t > 1.4 ? (b.t - 1.4) * 2.5 : 0;
      g.globalAlpha = Math.max(0, 1 - fuera);
      g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 280, W, 170);
      g.font = '900 ' + (120 * (0.6 + 0.4 * e)) + 'px Impact, sans-serif'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = '#000';
      g.strokeText(b.a, W / 2, 390); g.fillStyle = this.op.colorBanner || '#ffd23f'; g.fillText(b.a, W / 2, 390);
      g.font = 'bold 30px Montserrat, sans-serif'; g.fillStyle = '#fff'; g.fillText(b.b, W / 2, 435); g.globalAlpha = 1;
    }
  };

  function roundRect(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  Combate.roundRect = roundRect;
  window.Combate = Combate;
})();
