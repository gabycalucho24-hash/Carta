/* SALA 2 · NUESTRO MUNDO PIXELADO
   Un pequeño mundo voxel explorable (estética original). */
(function () {
  var C = window.SALA2;
  var B = 80;                 // tamaño de un bloque en píxeles
  var N = 12;                 // el mundo va de -N a N-1 bloques
  var TEX = 'texturas/';
  var DIST = 420;             // distancia para interactuar
  var estado = { diamantes: 0, cofres: {}, bloques: {}, libro: false, castillo: false, casa: false, recompensa: false };

  Museo.iniciarSala({ numero: 2, romano: 'II', titulo: 'Nuestro mundo pixelado', musica: C.musica, volumen: 0.28 });

  var solidos = [];
  var mundo = new Mundo3D({
    inicio: { x: 0, z: 9 * B, yaw: 0 }, ojo: 140, velocidad: 380, radio: 26, solidos: solidos,
    limites: { xMin: -N * B + 40, xMax: N * B - 40, zMin: -N * B + 40, zMax: N * B - 40 },
    alCuadro: revisarZonas
  });
  Museo.cruceta();

  function tex(n) { return 'background-image:url(' + TEX + n + '.png)'; }

  /* ---------- Cajas grandes (paredes enteras en pocas caras = más fluido) ---------- */
  var OSC = [0, 0.12, 0.26, 0.4];
  function estiloTex(n, o) {
    var a = OSC[o || 0];
    return 'background-image:' + (a ? 'linear-gradient(rgba(0,0,0,' + a + '),rgba(0,0,0,' + a + ')),' : '') + 'url(' + TEX + n + '.png);background-size:' + (a ? '100% 100%,' : '') + B + 'px ' + B + 'px';
  }
  // Caja en coordenadas de bloque: x0..x1, y0..y1 (capas), z0..z1 (fin exclusivo)
  function caja(x0, y0, z0, x1, y1, z1, lado, arriba, padre) {
    arriba = arriba || lado;
    var W = (x1 - x0) * B, H = (y1 - y0) * B, D = (z1 - z0) * B;
    var cx = (x0 + x1) / 2 * B, cy = -(y0 + y1) / 2 * B, cz = (z0 + z1) / 2 * B;
    var p = padre || bloques;
    mundo.plano({ padre: p, x: cx, y: cy, z: z1 * B, w: W, h: H, estilo: estiloTex(lado, 1) });
    mundo.plano({ padre: p, x: cx, y: cy, z: z0 * B, ry: 180, w: W, h: H, estilo: estiloTex(lado, 2) });
    mundo.plano({ padre: p, x: x1 * B, y: cy, z: cz, ry: 90, w: D, h: H, estilo: estiloTex(lado, 2) });
    mundo.plano({ padre: p, x: x0 * B, y: cy, z: cz, ry: -90, w: D, h: H, estilo: estiloTex(lado, 1) });
    mundo.plano({ padre: p, x: cx, y: -y1 * B, z: cz, rx: 90, w: W, h: D, estilo: estiloTex(arriba, 0) });
    if (y0 > 0) mundo.plano({ padre: p, x: cx, y: -y0 * B, z: cz, rx: -90, w: W, h: D, estilo: estiloTex(arriba, 3) });
  }
  var bloques = document.createElement('div'); bloques.className = 'grupo3d bloque'; mundo.camara.appendChild(bloques);

  /* ---------- Terreno: isla flotante ---------- */
  var T = 6 * B;
  for (var i = -N; i < N; i += 6) for (var j = -N; j < N; j += 6) {
    mundo.plano({ x: i * B + T / 2, y: 0, z: j * B + T / 2, w: T + 1, h: T + 1, rx: 90, clase: 'suelo-voxel', estilo: 'background-image:url(' + TEX + 'cesped-arriba.png)' });
  }
  for (var s0 = -N; s0 < N; s0 += 12) {
    var L = 12 * B, m = s0 * B + L / 2;
    [[m, N * B, 0, 'z'], [m, -N * B, 180, 'z'], [N * B, m, 90, 'x'], [-N * B, m, -90, 'x']].forEach(function (b) {
      var px = b[3] === 'z' ? b[0] : b[0], pz = b[3] === 'z' ? b[1] : b[1];
      mundo.plano({ x: px, y: B / 2, z: pz, w: L, h: B, ry: b[2], clase: 'borde-isla', estilo: 'background-image:url(' + TEX + 'cesped-lado.png)' });
      mundo.plano({ x: px, y: B * 2, z: pz, w: L, h: B * 2, ry: b[2], clase: 'borde-isla', estilo: estiloTex('tierra', 2) });
    });
  }
  // Estanque con arena
  mundo.plano({ x: -7.5 * B + B / 2, y: -1, z: 1 * B + B / 2, w: 6 * B, h: 5 * B, rx: 90, estilo: estiloTex('arena', 0) });
  mundo.plano({ x: -7.5 * B + B / 2, y: -2, z: 1 * B + B / 2, w: 4 * B, h: 3 * B, rx: 90, clase: 'agua', estilo: 'background-image:url(' + TEX + 'agua.png)' });

  /* ---------- Castillo de Nosotros ---------- */
  var cx0 = -4, cx1 = 4, cz0 = -10, cz1 = -2;
  caja(-4, 0, -10, 5, 3, -9, 'ladrillo-castillo');              // muro trasero
  caja(-4, 0, -9, -3, 3, -1, 'ladrillo-castillo');              // muro izquierdo
  caja(4, 0, -9, 5, 3, -1, 'ladrillo-castillo');                // muro derecho
  caja(-3, 0, -2, -1, 3, -1, 'ladrillo-castillo');              // frente izq
  caja(2, 0, -2, 4, 3, -1, 'ladrillo-castillo');                // frente der
  caja(-1, 2, -2, 2, 3, -1, 'ladrillo-rosa');                   // arco del portón
  [[-5, -11], [4, -11], [-5, -2], [4, -2]].forEach(function (t) { // torres
    caja(t[0], 0, t[1], t[0] + 2, 3, t[1] + 2, 'ladrillo-castillo');
    caja(t[0], 3, t[1], t[0] + 2, 5, t[1] + 2, 'ladrillo-rosa');
  });
  [[-2, -2], [3, -2], [-1, -10], [1, -10], [-4, -7], [-4, -5], [4, -7], [4, -5]].forEach(function (c) { caja(c[0], 3, c[1], c[0] + 1, 4, c[1] + 1, 'ladrillo-castillo'); });
  // Muros como sólidos (dejando el portón)
  solidos.push({ x1: -5 * B, x2: 6 * B, z1: -11 * B, z2: -9 * B });
  solidos.push({ x1: -5 * B, x2: -3 * B, z1: -11 * B, z2: 0 });
  solidos.push({ x1: 4 * B, x2: 6 * B, z1: -11 * B, z2: 0 });
  solidos.push({ x1: -5 * B, x2: -1 * B, z1: -2 * B, z2: -1 * B });
  solidos.push({ x1: 2 * B, x2: 6 * B, z1: -2 * B, z2: -1 * B });
  // Corazón gigante flotando sobre el castillo
  var gC = mundo.grupo(B / 2, -7.5 * B, -6 * B + B / 2);
  var gC2 = document.createElement('div'); gC2.className = 'grupo3d gira'; gC2.style.animationDuration = '9s'; gC.appendChild(gC2);
  mundo.plano({ padre: gC2, w: 260, h: 260, clase: 'sprite', estilo: tex('corazon') });
  letrero(0.5, -1 * B + 30, 'Castillo de<br>Nosotros', 1.5 * B);

  /* ---------- Casa del futuro ---------- */
  var hx0 = 6, hx1 = 10, hz0 = 0, hz1 = 4;
  caja(6, 0, 0, 11, 3, 5, 'tablas');
  caja(6, 3, 0, 11, 4, 5, 'tejas');
  caja(7, 4, 1, 10, 5, 4, 'tejas');
  caja(8, 5, 2, 9, 6, 3, 'tejas');
  [[7.5, 5 * B + 2, 0], [9.5, 5 * B + 2, 0]].forEach(function (v) { mundo.plano({ x: v[0] * B, y: -1.5 * B, z: v[1], w: B, h: B, estilo: tex('vidrio') + ';background-size:100% 100%' }); });
  mundo.plano({ x: 6 * B - 2, y: -1.5 * B, z: 2.5 * B, ry: -90, w: B, h: B, estilo: tex('vidrio') + ';background-size:100% 100%' });
  solidos.push({ x1: hx0 * B, x2: (hx1 + 1) * B, z1: hz0 * B, z2: (hz1 + 1) * B });
  var puertaCasa = mundo.plano({ x: 8 * B + B / 2, y: -B, z: (hz1 + 1) * B + 2, w: B, h: 2 * B, clase: 'puerta-casa sprite', estilo: tex('puerta') });
  puertaCasa.onclick = function () { if (cerca(8 * B, 5 * B)) abrirCasa(); };
  letrero(6.3, 6 * B, 'Nuestra casa<br>del futuro', 0);

  /* ---------- Árboles ---------- */
  [[-9, -9], [-10, 6], [-6, 9], [10, -9], [6, -11], [11, 9], [-11, -3]].forEach(function (a) {
    var tx = a[0], tz = a[1];
    caja(tx, 0, tz, tx + 1, 3, tz + 1, 'tronco', 'tronco-arriba');
    caja(tx - 1, 3, tz - 1, tx + 2, 5, tz + 2, 'hojas');
    caja(tx, 5, tz, tx + 1, 6, tz + 1, 'hojas');
    solidos.push({ x1: tx * B, x2: (tx + 1) * B, z1: tz * B, z2: (tz + 1) * B });
  });

  /* ---------- Atril y libro mágico (dentro del castillo) ---------- */
  caja(0, 0, -7, 1, 1, -6, 'estanteria', 'tablas');
  solidos.push({ x1: 0, x2: B, z1: -7 * B, z2: -6 * B });

  var gL = mundo.grupo(B / 2, -B - 70, -6.5 * B);
  mundo.plano({ padre: gL, w: 220, h: 220, rx: 90, y: 60, clase: 'aura-libro' });
  var gL2 = document.createElement('div'); gL2.className = 'grupo3d flota'; gL.appendChild(gL2);
  var gL3 = document.createElement('div'); gL3.className = 'grupo3d gira'; gL3.style.animationDuration = '6s'; gL2.appendChild(gL3);
  var libro = mundo.plano({ padre: gL3, w: 90, h: 90, clase: 'sprite libro-magico', estilo: tex('libro') });
  libro.onclick = function () { if (cerca(B / 2, -6.5 * B)) abrirLibro(); };

  /* ---------- Cofres ---------- */
  var posCofres = [[-9, 3.5], [10, -5], [-11, -6], [4, 9], [3, -9]];
  C.cofres.forEach(function (c, i) {
    var p = posCofres[i % posCofres.length], px = p[0] * B + B / 2, pz = p[1] * B + B / 2;
    var g = mundo.grupo(px, -35, pz, 0, null, 'cofre bloque');
    var s = 70, h = s / 2;
    mundo.plano({ padre: g, z: h, w: s, h: s, estilo: estiloTex('cofre-frente', 1) + ';background-size:100% 100%' });
    mundo.plano({ padre: g, z: -h, ry: 180, w: s, h: s, estilo: estiloTex('cofre-lado', 2) + ';background-size:100% 100%' });
    mundo.plano({ padre: g, x: h, ry: 90, w: s, h: s, estilo: estiloTex('cofre-lado', 2) + ';background-size:100% 100%' });
    mundo.plano({ padre: g, x: -h, ry: -90, w: s, h: s, estilo: estiloTex('cofre-lado', 1) + ';background-size:100% 100%' });
    var tapa = mundo.grupo(0, -h, 0, 0, g, 'tapa');
    mundo.plano({ padre: tapa, rx: 90, w: s, h: s, estilo: tex('cofre-lado') });
    mundo.plano({ padre: g, y: -260, w: 60, h: 440, clase: 'rayo' });
    solidos.push({ x1: px - 40, x2: px + 40, z1: pz - 40, z2: pz + 40 });
    g.addEventListener('click', function () {
      if (!cerca(px, pz)) return;
      g.classList.add('abierto');
      if (!estado.cofres[i]) { estado.cofres[i] = true; Museo.sonido('abrir'); actualizarHUD(); }
      setTimeout(function () {
        Museo.modal({ titulo: '📦 ' + Museo.esc(c.titulo), clase: 'pixel', html: Museo.img(c.foto, c.titulo) + '<p style="text-align:center">' + Museo.esc(c.mensaje) + '</p>' });
      }, 500);
    });
  });

  /* ---------- Bloques misteriosos ---------- */
  var posBloques = [[-4, 4], [6, -3], [-7, -6], [8, 8]];
  C.bloques.forEach(function (msg, i) {
    var p = posBloques[i % posBloques.length], px = p[0] * B + B / 2, pz = p[1] * B + B / 2;
    var g = mundo.grupo(px, -B / 2, pz, 0, null, 'misterio bloque'), h = B / 2;
    [{ z: h }, { z: -h, ry: 180 }, { x: h, ry: 90 }, { x: -h, ry: -90 }, { y: -h, rx: 90 }].forEach(function (o, k) {
      o.padre = g; o.w = B; o.h = B; o.estilo = estiloTex('bloque-misterio', k === 1 || k === 2 ? 1 : 0) + ';background-size:100% 100%'; o.clase = 'f' + k;
      mundo.plano(o);
    });
    var solido = { x1: px - h, x2: px + h, z1: pz - h, z2: pz + h }; solidos.push(solido);
    g.addEventListener('click', function () {
      if (estado.bloques[i] || !cerca(px, pz)) return;
      estado.bloques[i] = true; g.classList.add('roto'); Museo.sonido('moneda');
      solidos.splice(solidos.indexOf(solido), 1);
      setTimeout(function () { g.remove(); }, 800);
      setTimeout(function () { Museo.modal({ titulo: '❓ ¡Mensaje escondido!', clase: 'pixel', html: '<p style="text-align:center">' + Museo.esc(msg) + '</p>' }); actualizarHUD(); }, 450);
    });
  });

  /* ---------- Diamantes ---------- */
  var posDiam = [[-10, 10], [-5, -11], [11, 11], [0, -4], [7, -10], [-2, 6], [-7, 1], [11, 1], [-1, -11]];
  for (var d = 0; d < Math.min(C.diamantes, posDiam.length); d++) (function (p) {
    var px = p[0] * B + B / 2, pz = p[1] * B + B / 2;
    var g = mundo.grupo(px, -80, pz), g2 = document.createElement('div');
    g2.className = 'grupo3d flota'; g2.style.animationDelay = (-Math.random() * 2) + 's'; g.appendChild(g2);
    var g3 = document.createElement('div'); g3.className = 'grupo3d gira'; g2.appendChild(g3);
    var el = mundo.plano({ padre: g3, w: 64, h: 64, clase: 'sprite diamante', estilo: tex('diamante') });
    el.onclick = function () {
      if (!cerca(px, pz)) return;
      el.classList.add('recogido'); Museo.sonido('brillo'); estado.diamantes++;
      Museo.toast('💎 ¡Diamante! ' + estado.diamantes + ' / ' + C.diamantes);
      actualizarHUD();
      setTimeout(function () { g.remove(); }, 700);
    };
  })(posDiam[d]);

  /* ---------- Corazones y nubes decorativos ---------- */
  [[-6, -3, 5], [9, -2, 6], [-3, 10, 4.5], [5, -7, 6.5]].forEach(function (p) {
    var g = mundo.grupo(p[0] * B, -p[2] * B, p[1] * B), g2 = document.createElement('div');
    g2.className = 'grupo3d gira'; g2.style.animationDuration = (5 + Math.random() * 4) + 's'; g.appendChild(g2);
    mundo.plano({ padre: g2, w: 70, h: 70, clase: 'sprite', estilo: tex('corazon') });
  });
  [[-1400, -1300, -1500], [900, -1200, -1700], [1600, -1400, 300]].forEach(function (n) {
    mundo.plano({ x: n[0], y: n[1], z: n[2], w: 520, h: 260, rx: 90, clase: 'nube3d', estilo: tex('nube') });
  });

  /* ---------- Utilidades ---------- */
  function letrero(bx, pz, texto, offx) {
    var x = bx * B + (offx || 0), z = pz;
    mundo.plano({ x: x, y: -45, z: z, w: 10, h: 90, clase: 'poste' });
    mundo.plano({ x: x, y: -110, z: z + 6, w: 190, h: 80, clase: 'letrero', html: texto });
    mundo.plano({ x: x, y: -110, z: z - 6, w: 190, h: 80, ry: 180, clase: 'letrero', html: texto });
  }
  function cerca(x, z) {
    if (mundo.distancia(x, z) <= DIST) return true;
    Museo.sonido('error'); Museo.toast('Acércate un poco más 👣'); return false;
  }
  function abrirLibro() {
    estado.libro = true; actualizarHUD();
    Museo.modal({ titulo: '📖 ' + Museo.esc(C.libro.titulo), clase: 'pixel libro-carta', html: Museo.parrafos(C.libro.carta) });
  }
  function abrirCasa() {
    estado.casa = true; actualizarHUD();
    Museo.modal({ titulo: '🏡 ' + Museo.esc(C.casa.nombre), clase: 'pixel', html: '<p style="text-align:center">' + Museo.esc(C.casa.mensaje) + '</p>' });
  }
  function revisarZonas(m) {
    // Entrar al patio del castillo
    if (!estado.castillo && m.x > -3 * B && m.x < 4 * B && m.z > -9 * B && m.z < -2 * B) {
      estado.castillo = true; actualizarHUD(); Museo.sonido('exito');
      Museo.modal({ titulo: '🏰 ' + Museo.esc(C.castillo.nombre), clase: 'pixel', html: '<p style="text-align:center">' + Museo.esc(C.castillo.mensaje) + '</p><p style="text-align:center;color:#ffe066">Busca el libro mágico ✨</p>' });
    }
  }

  /* ---------- HUD de misiones e inventario ---------- */
  function actualizarHUD() {
    var nc = Object.keys(estado.cofres).length, nb = Object.keys(estado.bloques).length;
    var item = function (ok, t) { return '<div class="' + (ok ? 'ok' : '') + '">' + (ok ? '■' : '□') + ' ' + t + '</div>'; };
    document.getElementById('misiones').innerHTML = '<h3>MISIONES</h3>' +
      item(estado.castillo, 'Entra al castillo') +
      item(estado.libro, 'Lee el libro mágico') +
      item(nc === C.cofres.length, 'Abre los cofres ' + nc + '/' + C.cofres.length) +
      item(nb === C.bloques.length, 'Rompe bloques ❓ ' + nb + '/' + C.bloques.length) +
      item(estado.diamantes >= C.diamantes, 'Diamantes ' + estado.diamantes + '/' + C.diamantes) +
      item(estado.casa, 'Visita la casa del futuro');
    var slot = function (img, txt, n, lleno) { return '<div class="ranura ' + (lleno ? 'lleno' : '') + '">' + img + '<b>' + n + '</b></div>'; };
    document.getElementById('inventario').innerHTML =
      slot('<img src="' + TEX + 'diamante.png">', '', estado.diamantes, estado.diamantes >= C.diamantes) +
      slot('<img src="' + TEX + 'cofre-frente.png">', '', nc, nc === C.cofres.length) +
      slot('<img src="' + TEX + 'bloque-misterio.png">', '', nb, nb === C.bloques.length) +
      slot('<img src="' + TEX + 'libro.png">', '', estado.libro ? 1 : 0, estado.libro);
    var todo = estado.castillo && estado.libro && estado.casa && nc === C.cofres.length && nb === C.bloques.length && estado.diamantes >= C.diamantes;
    if (estado.diamantes >= C.diamantes && !estado.recompensa) {
      estado.recompensa = true;
      setTimeout(function () {
        Museo.sonido('exito'); Museo.corazones(40);
        Museo.modal({ titulo: '🏆 ¡LOGRO DESBLOQUEADO!', clase: 'pixel', html: '<div class="logro"><div class="medalla">💎</div><p>' + Museo.esc(C.recompensa) + '</p></div>' });
      }, 900);
    }
    if (todo) Museo.completar(2, '¡Exploraste todo nuestro mundo pixelado!');
  }
  actualizarHUD();
  setTimeout(function () { var a = document.getElementById('ayuda'); if (a) a.style.opacity = 0; }, 12000);
})();
