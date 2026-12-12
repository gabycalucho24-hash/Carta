/* =========================================================
   MOTOR 3D LIGERO (CSS 3D, sin librerías externas)
   - Flechas / WASD para caminar, Q/E para girar
   - Arrastrar el mouse (o el dedo) para mirar alrededor
   - Funciona en computadora y celular
   Unidades: píxeles. El eje Y crece hacia ABAJO (como en CSS):
   el suelo está en y = 0 y el techo en y negativo.
   ========================================================= */
(function () {
  function Mundo3D(op) {
    var self = this;
    this.op = op;
    this.vista = document.createElement('div');
    this.vista.className = 'vista3d ' + (op.clase || '');
    this.camara = document.createElement('div');
    this.camara.className = 'camara3d';
    this.vista.appendChild(this.camara);
    (op.contenedor || document.body).appendChild(this.vista);

    this.x = op.inicio ? op.inicio.x : 0;
    this.z = op.inicio ? op.inicio.z : 0;
    this.yaw = op.inicio && op.inicio.yaw || 0;   // radianes; 0 = mirando hacia -Z
    this.pitch = 0;
    this.ojo = op.ojo || 165;                      // altura de los ojos
    this.velocidad = op.velocidad || 420;          // px por segundo
    this.radio = op.radio || 30;
    this.solidos = op.solidos || [];
    this.bloqueado = false;
    this.movimientoAuto = null;
    this.tiempoPaso = 0;

    this._ajustarPerspectiva();
    addEventListener('resize', function () { self._ajustarPerspectiva(); });
    this._controlesMirar();
    this._ultimo = performance.now();
    requestAnimationFrame(function bucle(t) { self._cuadro(t); requestAnimationFrame(bucle); });
  }

  Mundo3D.prototype._ajustarPerspectiva = function () {
    this.P = Math.round(Math.max(innerHeight, innerWidth * 0.62) * 0.85);
    this.vista.style.perspective = this.P + 'px';
  };

  /* ---- Mirar con mouse / dedo ---- */
  Mundo3D.prototype._controlesMirar = function () {
    var self = this, activo = false, px = 0, py = 0, movido = 0, idPuntero = null;
    this.vista.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.cruceta, button, a')) return;
      activo = true; movido = 0; px = e.clientX; py = e.clientY; idPuntero = e.pointerId;
    });
    addEventListener('pointermove', function (e) {
      if (!activo || e.pointerId !== idPuntero || self.bloqueado) return;
      var dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
      movido += Math.abs(dx) + Math.abs(dy);
      if (movido > 6) self.vista.classList.add('arrastrando');
      var k = e.pointerType === 'touch' ? 0.006 : 0.0045;
      self.yaw += dx * k;
      self.pitch = Math.max(-1.1, Math.min(1.1, self.pitch - dy * k));
    });
    addEventListener('pointerup', function (e) {
      if (e.pointerId !== idPuntero) return;
      activo = false; self.vista.classList.remove('arrastrando');
      self._arrastreReciente = movido > 8;
      setTimeout(function () { self._arrastreReciente = false; }, 30);
    });
    // Si se arrastró, no contar como clic sobre objetos
    this.vista.addEventListener('click', function (e) {
      if (self._arrastreReciente) { e.stopPropagation(); e.preventDefault(); }
    }, true);
  };

  /* ---- Bucle principal ---- */
  Mundo3D.prototype._cuadro = function (t) {
    var dt = Math.min(0.05, (t - this._ultimo) / 1000); this._ultimo = t;
    var T = window.Museo ? Museo.teclas : {};
    if (this.movimientoAuto) {
      var m = this.movimientoAuto; m.t += dt / m.dur;
      var k = m.t >= 1 ? 1 : 1 - Math.pow(1 - m.t, 3);
      this.x = m.x0 + (m.x1 - m.x0) * k; this.z = m.z0 + (m.z1 - m.z0) * k;
      this.yaw = m.yaw0 + (m.yaw1 - m.yaw0) * k; this.pitch = m.p0 + (m.p1 - m.p0) * k;
      if (m.t >= 1) { this.movimientoAuto = null; if (m.fin) m.fin(); }
    } else if (!this.bloqueado && !(window.Museo && Museo.modalAbierto)) {
      if (T.girarIzq) this.yaw -= 1.8 * dt;
      if (T.girarDer) this.yaw += 1.8 * dt;
      var av = (T.arriba ? 1 : 0) - (T.abajo ? 1 : 0);
      var lat = (T.der ? 1 : 0) - (T.izq ? 1 : 0);
      if (av || lat) {
        var len = Math.sqrt(av * av + lat * lat), v = this.velocidad * dt / len;
        var fx = Math.sin(this.yaw), fz = -Math.cos(this.yaw);   // hacia adelante
        var rx = Math.cos(this.yaw), rz = Math.sin(this.yaw);    // hacia la derecha
        this.mover((fx * av + rx * lat) * v, (fz * av + rz * lat) * v);
        this.tiempoPaso += dt;
        if (this.tiempoPaso > 0.38) { this.tiempoPaso = 0; if (window.Museo) Museo.sonido('paso'); }
      }
    }
    var tr = 'translateZ(' + this.P + 'px) rotateX(' + this.pitch.toFixed(4) + 'rad) rotateY(' + this.yaw.toFixed(4) + 'rad) translate3d(' +
      (-this.x).toFixed(1) + 'px,' + this.ojo.toFixed(1) + 'px,' + (-this.z).toFixed(1) + 'px)';
    if (tr !== this._ultimaTr) { this.camara.style.transform = tr; this._ultimaTr = tr; }
    if (this.op.alCuadro) this.op.alCuadro(this, dt);
  };

  Mundo3D.prototype.mover = function (dx, dz) {
    var L = this.op.limites;
    var nx = this.x + dx, nz = this.z + dz;
    if (L) { nx = Math.max(L.xMin, Math.min(L.xMax, nx)); nz = Math.max(L.zMin, Math.min(L.zMax, nz)); }
    if (!this._choca(nx, this.z)) this.x = nx;
    if (!this._choca(this.x, nz)) this.z = nz;
  };
  Mundo3D.prototype._choca = function (x, z) {
    var r = this.radio;
    for (var i = 0; i < this.solidos.length; i++) {
      var s = this.solidos[i];
      if (x > s.x1 - r && x < s.x2 + r && z > s.z1 - r && z < s.z2 + r) return true;
    }
    return false;
  };
  Mundo3D.prototype.distancia = function (x, z) { var dx = x - this.x, dz = z - this.z; return Math.sqrt(dx * dx + dz * dz); };

  /* Camina automáticamente hasta un punto (para entrar por las puertas) */
  Mundo3D.prototype.irA = function (x, z, yaw, dur, fin) {
    var y0 = this.yaw;
    // tomar el giro más corto
    while (yaw - y0 > Math.PI) yaw -= 2 * Math.PI;
    while (yaw - y0 < -Math.PI) yaw += 2 * Math.PI;
    this.movimientoAuto = { x0: this.x, z0: this.z, x1: x, z1: z, yaw0: y0, yaw1: yaw, p0: this.pitch, p1: 0, t: 0, dur: dur || 1, fin: fin };
  };

  /* ---- Construcción de la escena ---- */
  // Plano de ancho w y alto h con centro en (x,y,z). ry/rx en grados.
  Mundo3D.prototype.plano = function (o) {
    var d = document.createElement(o.etiqueta || 'div');
    d.className = 'cara ' + (o.clase || '');
    d.style.width = o.w + 'px'; d.style.height = o.h + 'px';
    d.style.left = (-o.w / 2) + 'px'; d.style.top = (-o.h / 2) + 'px';
    d.style.transform = 'translate3d(' + (o.x || 0) + 'px,' + (o.y || 0) + 'px,' + (o.z || 0) + 'px)' +
      (o.ry ? ' rotateY(' + o.ry + 'deg)' : '') + (o.rx ? ' rotateX(' + o.rx + 'deg)' : '') + (o.rz ? ' rotateZ(' + o.rz + 'deg)' : '');
    if (o.estilo) d.style.cssText += ';' + o.estilo;
    if (o.html) d.innerHTML = o.html;
    (o.padre || this.camara).appendChild(d);
    return d;
  };
  // Grupo posicionado (sus hijos usan coordenadas locales)
  Mundo3D.prototype.grupo = function (x, y, z, ry, padre, clase) {
    var g = document.createElement('div');
    g.className = 'grupo3d ' + (clase || '');
    g.style.transform = 'translate3d(' + x + 'px,' + y + 'px,' + z + 'px)' + (ry ? ' rotateY(' + ry + 'deg)' : '');
    (padre || this.camara).appendChild(g);
    return g;
  };
  // Superficie grande dividida en baldosas (evita errores de dibujo)
  Mundo3D.prototype.superficie = function (o) {
    var nx = Math.ceil(o.w / (o.paso || 400)), nz = Math.ceil(o.h / (o.paso || 400));
    var tw = o.w / nx, th = o.h / nz, res = [];
    for (var i = 0; i < nx; i++) for (var j = 0; j < nz; j++) {
      var lx = -o.w / 2 + tw * (i + 0.5), lz = -o.h / 2 + th * (j + 0.5);
      var p = { w: tw + 1, h: th + 1, clase: o.clase, estilo: (o.estilo || '') + ';background-position:' + (-tw * i) + 'px ' + (-th * j) + 'px', padre: o.padre };
      if (o.tipo === 'suelo') { p.x = o.x + lx; p.y = o.y; p.z = o.z + lz; p.rx = 90; }
      else if (o.tipo === 'techo') { p.x = o.x + lx; p.y = o.y; p.z = o.z + lz; p.rx = -90; }
      else if (o.tipo === 'paredX') { p.x = o.x; p.y = o.y + lz; p.z = o.z + lx; p.ry = o.ry; }   // pared a lo largo de Z
      else { p.x = o.x + lx; p.y = o.y + lz; p.z = o.z; p.ry = o.ry || 0; }                       // pared a lo largo de X
      res.push(this.plano(p));
    }
    return res;
  };

  window.Mundo3D = Mundo3D;
})();
