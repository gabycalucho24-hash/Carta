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

  /* ---------- Bloques con caras ocultas eliminadas ---------- */
  var mapa = {};      // "x,y,z" -> tipo
  var TIPOS = {
    piedraC: { top: 'ladrillo-castillo', side: 'ladrillo-castillo' },
    rosa: { top: 'ladrillo-rosa', side: 'ladrillo-rosa' },
    tronco: { top: 'tronco-arriba', side: 'tronco' },
    hojas: { top: 'hojas', side: 'hojas' },
    tablas: { top: 'tablas', side: 'tablas' },
    tejas: { top: 'tejas', side: 'tejas' },
    vidrio: { top: 'vidrio', side: 'vidrio', transparente: true },
    estante: { top: 'tablas', side: 'estanteria' },
    arena: { top: 'arena', side: 'arena' }
  };
  function poner(x, y, z, t) { mapa[x + ',' + y + ',' + z] = t; }
  function hay(x, y, z) { var t = mapa[x + ',' + y + ',' + z]; return t && !TIPOS[t].transparente; }

  function construirBloques() {
    var cont = document.createElement('div'); cont.className = 'grupo3d bloque'; mundo.camara.appendChild(cont);
    var frag = document.createDocumentFragment();
    Object.keys(mapa).forEach(function (k) {
      var p = k.split(',').map(Number), x = p[0], y = p[1], z = p[2], t = TIPOS[mapa[k]];
      var cx = x * B + B / 2, cy = -(y * B + B / 2), cz = z * B + B / 2, h = B / 2;
      var caras = [
        [!hay(x, y, z + 1), { x: cx, y: cy, z: cz + h }, t.side, 'oscuro1'],
        [!hay(x, y, z - 1), { x: cx, y: cy, z: cz - h, ry: 180 }, t.side, 'oscuro2'],
        [!hay(x + 1, y, z), { x: cx + h, y: cy, z: cz, ry: 90 }, t.side, 'oscuro2'],
        [!hay(x - 1, y, z), { x: cx - h, y: cy, z: cz, ry: -90 }, t.side, 'oscuro1'],
        [!hay(x, y + 1, z), { x: cx, y: cy - h, z: cz, rx: 90 }, t.top, ''],
        [y > 0 && !hay(x, y - 1, z), { x: cx, y: cy + h, z: cz, rx: -90 }, t.top, 'oscuro3']
      ];
      caras.forEach(function (c) {
        if (!c[0]) return;
        var o = c[1]; o.w = B + 0.6; o.h = B + 0.6; o.clase = c[3]; o.estilo = tex(c[2]); o.padre = frag;
        mundo.plano(o);
      });
    });
    cont.appendChild(frag);
  }

  /* ---------- Terreno: isla flotante ---------- */
  var T = 4 * B;
  for (var i = -N; i < N; i += 4) for (var j = -N; j < N; j += 4) {
    mundo.plano({ x: i * B + T / 2, y: 0, z: j * B + T / 2, w: T + 1, h: T + 1, rx: 90, clase: 'suelo-voxel', estilo: tex('cesped-arriba') });
  }
  // Bordes de la isla (césped + tierra)
  for (var s = -N; s < N; s += 4) {
    [[s * B + T / 2, N * B, 0], [s * B + T / 2, -N * B, 180]].forEach(function (b) {
      mundo.plano({ x: b[0], y: -B / 2 + B, z: b[1], w: T, h: B, ry: b[2], clase: 'borde-isla', estilo: tex('cesped-lado') });
      mundo.plano({ x: b[0], y: B * 1.5 + B / 2, z: b[1], w: T, h: B * 2, ry: b[2], clase: 'borde-isla oscuro1', estilo: tex('tierra') });
    });
    [[N * B, s * B + T / 2, 90], [-N * B, s * B + T / 2, -90]].forEach(function (b) {
      mundo.plano({ x: b[0], y: -B / 2 + B, z: b[1], w: T, h: B, ry: b[2], clase: 'borde-isla', estilo: tex('cesped-lado') });
      mundo.plano({ x: b[0], y: B * 1.5 + B / 2, z: b[1], w: T, h: B * 2, ry: b[2], clase: 'borde-isla oscuro1', estilo: tex('tierra') });
    });
  }
  // Pequeño estanque con arena
  for (var ax = -10; ax <= -5; ax++) for (var az = -1; az <= 3; az++) {
    if (ax === -10 || ax === -5 || az === -1 || az === 3) mundo.plano({ x: ax * B + B / 2, y: -1, z: az * B + B / 2, w: B, h: B, rx: 90, estilo: tex('arena') + ';background-size:100% 100%' });
  }
  mundo.plano({ x: -7.5 * B + B / 2, y: -2, z: 1 * B + B / 2, w: 4 * B, h: 3 * B, rx: 90, clase: 'agua', estilo: tex('agua') });

  /* ---------- Castillo de Nosotros ---------- */
  var cx0 = -4, cx1 = 4, cz0 = -10, cz1 = -2;
  for (var x = cx0; x <= cx1; x++) for (var z = cz0; z <= cz1; z++) {
    var borde = x === cx0 || x === cx1 || z === cz0 || z === cz1;
    if (!borde) continue;
    var esquina = (x === cx0 || x === cx1) && (z === cz0 || z === cz1);
    var alto = esquina ? 5 : 3;
    for (var y = 0; y < alto; y++) {
      if (z === cz1 && Math.abs(x) <= 1 && y < 2) continue;          // portón
      poner(x, y, z, (esquina && y >= 3) || (z === cz1 && y === 2 && Math.abs(x) <= 1) ? 'rosa' : 'piedraC');
    }
    if (!esquina && (x + z) % 2 === 0) poner(x, 3, z, 'piedraC');     // almenas
    if (esquina) poner(x, 5, z, 'rosa');
  }
  // Muros como sólidos (dejando el portón)
  solidos.push({ x1: cx0 * B, x2: (cx1 + 1) * B, z1: cz0 * B, z2: (cz0 + 1) * B });
  solidos.push({ x1: cx0 * B, x2: (cx0 + 1) * B, z1: cz0 * B, z2: (cz1 + 1) * B });
  solidos.push({ x1: cx1 * B, x2: (cx1 + 1) * B, z1: cz0 * B, z2: (cz1 + 1) * B });
  solidos.push({ x1: cx0 * B, x2: -1 * B, z1: cz1 * B, z2: (cz1 + 1) * B });
  solidos.push({ x1: 2 * B, x2: (cx1 + 1) * B, z1: cz1 * B, z2: (cz1 + 1) * B });
  // Corazón gigante flotando sobre el castillo
  var gC = mundo.grupo(B / 2, -7.5 * B, -6 * B + B / 2);
  var gC2 = document.createElement('div'); gC2.className = 'grupo3d gira'; gC2.style.animationDuration = '9s'; gC.appendChild(gC2);
  mundo.plano({ padre: gC2, w: 260, h: 260, clase: 'sprite', estilo: tex('corazon') });
  letrero(0.5, -1 * B + 30, 'Castillo de<br>Nosotros', 1.5 * B);

  /* ---------- Casa del futuro ---------- */
  var hx0 = 6, hx1 = 10, hz0 = 0, hz1 = 4;
  for (x = hx0; x <= hx1; x++) for (z = hz0; z <= hz1; z++) {
    var bordeC = x === hx0 || x === hx1 || z === hz0 || z === hz1;
    for (y = 0; y < 3 && bordeC; y++) {
      if (z === hz1 && x === 8 && y < 2) continue;                           // puerta
      if (z === hz1 && (x === 7 || x === 9) && y === 1) { poner(x, y, z, 'vidrio'); continue; }
      if (x === hx0 && z === 2 && y === 1) { poner(x, y, z, 'vidrio'); continue; }
      poner(x, y, z, 'tablas');
    }
    poner(x, 3, z, 'tejas');
    if (x > hx0 && x < hx1 && z > hz0 && z < hz1) poner(x, 4, z, 'tejas');
  }
  poner(8, 5, 2, 'tejas');
  solidos.push({ x1: hx0 * B, x2: (hx1 + 1) * B, z1: hz0 * B, z2: (hz1 + 1) * B });
  var puertaCasa = mundo.plano({ x: 8 * B + B / 2, y: -B, z: (hz1 + 1) * B - 6, w: B, h: 2 * B, clase: 'puerta-casa sprite', estilo: tex('puerta') });
  puertaCasa.onclick = function () { if (cerca(8 * B, 5 * B)) abrirCasa(); };
  letrero(6.3 * B / B, 6 * B, 'Nuestra casa<br>del futuro', 0);

  /* ---------- Árboles ---------- */
  [[-9, -9], [-10, 6], [-6, 9], [10, -9], [6, -11], [11, 9], [-11, -3]].forEach(function (a) {
    var tx = a[0], tz = a[1];
    for (var y = 0; y < 4; y++) poner(tx, y, tz, 'tronco');
    for (var dx = -1; dx <= 1; dx++) for (var dz = -1; dz <= 1; dz++) for (var dy = 3; dy <= 4; dy++) {
      if (dx === 0 && dz === 0 && dy === 3) continue;
      if (Math.abs(dx) + Math.abs(dz) === 2 && dy === 4) continue;
      poner(tx + dx, dy, tz + dz, 'hojas');
    }
    poner(tx, 5, tz, 'hojas');
    solidos.push({ x1: tx * B, x2: (tx + 1) * B, z1: tz * B, z2: (tz + 1) * B });
  });

  /* ---------- Atril y libro mágico (dentro del castillo) ---------- */
  poner(0, 0, -7, 'estante');
  solidos.push({ x1: 0, x2: B, z1: -7 * B, z2: -6 * B });

  construirBloques();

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
    mundo.plano({ padre: g, z: h, w: s, h: s, estilo: tex('cofre-frente'), clase: 'oscuro1' });
    mundo.plano({ padre: g, z: -h, ry: 180, w: s, h: s, estilo: tex('cofre-lado'), clase: 'oscuro2' });
    mundo.plano({ padre: g, x: h, ry: 90, w: s, h: s, estilo: tex('cofre-lado'), clase: 'oscuro2' });
    mundo.plano({ padre: g, x: -h, ry: -90, w: s, h: s, estilo: tex('cofre-lado'), clase: 'oscuro1' });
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
      o.padre = g; o.w = B; o.h = B; o.estilo = tex('bloque-misterio'); o.clase = 'f' + k + (k === 1 || k === 2 ? ' oscuro1' : '');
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
  [[-1400, -1300, -1500], [900, -1200, -1700], [1600, -1400, 300], [-1700, -1100, 600], [200, -1500, 1500]].forEach(function (n) {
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
