/* =========================================================
   PROGRESO DEL MUSEO
   Guarda qué salas se visitaron y completaron (en este
   dispositivo) para desbloquear el Cuarto Secreto (Sala 8).
   ========================================================= */
(function () {
  var CLAVE = 'museoAmor.progreso.v1';
  var SALAS_PRINCIPALES = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12];   // la 8 es el cuarto secreto
  var memoria = null; // respaldo si localStorage no está disponible

  function vacio() { return { visitadas: {}, completadas: {}, llave: false }; }

  function leer() {
    try {
      var p = JSON.parse(localStorage.getItem(CLAVE));
      return p && p.visitadas ? p : vacio();
    } catch (e) { return memoria || vacio(); }
  }
  function guardar(p) {
    memoria = p;
    try { localStorage.setItem(CLAVE, JSON.stringify(p)); } catch (e) {}
  }

  // Llave de prueba: añade ?llave=amor a la URL para abrir el cuarto secreto sin completar todo
  try {
    if (/[?&]llave=amor\b/.test(location.search)) { var p0 = leer(); p0.llave = true; guardar(p0); }
    if (/[?&]reiniciar=1\b/.test(location.search)) { localStorage.removeItem(CLAVE); }
  } catch (e) {}

  window.Progreso = {
    SALAS: SALAS_PRINCIPALES,
    leer: leer,
    visitar: function (n) { var p = leer(); p.visitadas[n] = true; guardar(p); },
    completar: function (n) { var p = leer(); p.visitadas[n] = true; p.completadas[n] = true; guardar(p); },
    visitada: function (n) { return !!leer().visitadas[n]; },
    completada: function (n) { return !!leer().completadas[n]; },
    cuentaCompletas: function () {
      var p = leer();
      return SALAS_PRINCIPALES.filter(function (n) { return p.completadas[n]; }).length;
    },
    secretoDesbloqueado: function () {
      var p = leer();
      return !!p.llave || SALAS_PRINCIPALES.every(function (n) { return p.visitadas[n] && p.completadas[n]; });
    },
    reiniciar: function () { try { localStorage.removeItem(CLAVE); } catch (e) {} memoria = null; }
  };
})();
