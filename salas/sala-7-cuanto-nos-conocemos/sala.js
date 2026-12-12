/* SALA 7 · ¿CUÁNTO NOS CONOCEMOS? — juego de preguntas */
(function () {
  var C = window.SALA7, Q = C.preguntas;
  var i = 0, puntos = 0, resultados = [];
  var panel = document.getElementById('panel');
  Museo.iniciarSala({ numero: 7, romano: 'VII', titulo: '¿Cuánto nos conocemos?', musica: C.musica, volumen: 0.25 });

  var luces = ''; for (var k = 0; k < 18; k++) luces += '<i style="animation-delay:' + (k % 3) * 0.33 + 's"></i>';
  document.getElementById('luces').innerHTML = luces;

  function animar() { panel.style.animation = 'none'; void panel.offsetWidth; panel.style.animation = ''; }
  function marcador() {
    document.getElementById('marcador').innerHTML = Q.map(function (q, k) {
      var s = resultados[k] === true ? '💖' : resultados[k] === false ? '💔' : '🤍';
      return '<i class="' + (k === i && resultados.length < Q.length ? 'actual' : '') + '">' + s + '</i>';
    }).join('');
  }

  function inicio() {
    panel.innerHTML = '<div class="sub">El gran concurso del amor</div><h1>¿Cuánto nos conocemos?</h1>' +
      '<p>' + Q.length + ' preguntas sobre nuestra historia. Cada respuesta correcta suma un corazón.<br>¿Estás listo?</p>' +
      '<button class="btn lleno boton-show" id="empezar">💘 ¡Empezar el juego!</button>';
    document.getElementById('empezar').onclick = function () { Museo.sonido('exito'); i = 0; puntos = 0; resultados = []; pregunta(); };
    marcador();
  }

  function pregunta() {
    var q = Q[i]; animar(); marcador();
    panel.innerHTML = '<div class="num-pregunta">PREGUNTA ' + (i + 1) + ' DE ' + Q.length + '</div><div class="pregunta">' + Museo.esc(q.pregunta) + '</div>' +
      '<div class="opciones7">' + q.opciones.map(function (o, k) { return '<button class="op7" data-k="' + k + '"><b>' + 'ABCD'[k] + '</b>' + Museo.esc(o) + '</button>'; }).join('') + '</div><div id="zonaNota"></div>';
    panel.querySelectorAll('.op7').forEach(function (b) {
      b.onclick = function () {
        var ok = +b.dataset.k === q.correcta;
        panel.querySelectorAll('.op7').forEach(function (x) { x.disabled = true; if (+x.dataset.k === q.correcta) x.classList.add('bien'); });
        if (ok) { puntos++; Museo.sonido('exito'); var r = b.getBoundingClientRect(); Museo.corazones(18, { x: r.left + r.width / 2, y: r.top }); }
        else { b.classList.add('mal'); Museo.sonido('error'); }
        resultados[i] = ok; marcador();
        document.getElementById('zonaNota').innerHTML = '<div class="nota">' + (ok ? '¡Exacto! ' : 'Casi… ') + Museo.esc(q.nota || '') + '</div>' +
          '<button class="btn lleno boton-show" id="siguiente">' + (i < Q.length - 1 ? 'Siguiente pregunta →' : 'Ver mi resultado ✨') + '</button>';
        document.getElementById('siguiente').onclick = function () { i++; if (i < Q.length) pregunta(); else final(); };
      };
    });
  }

  function final() {
    animar(); marcador();
    var p = puntos / Q.length;
    var r = C.resultados.filter(function (x) { return p >= x.minimo; })[0] || C.resultados[C.resultados.length - 1];
    panel.innerHTML = '<div class="sub">Resultado final</div><div class="puntaje">' + puntos + ' / ' + Q.length + '</div>' +
      '<div class="medidor"><i id="medidor"></i></div><h1 style="font-size:clamp(2rem,6vw,3.2rem)">' + Museo.esc(r.titulo) + '</h1><p>' + Museo.esc(r.mensaje) + '</p>' +
      '<button class="btn lleno boton-show" id="verRecompensa">🎁 Recibir mi recompensa</button> <button class="btn boton-show" id="otra">↻ Jugar otra vez</button>';
    setTimeout(function () { document.getElementById('medidor').style.width = p * 100 + '%'; }, 100);
    Museo.sonido('exito'); Museo.corazones(30);
    document.getElementById('otra').onclick = inicio;
    document.getElementById('verRecompensa').onclick = function () {
      var rc = C.recompensa;
      this.remove();
      panel.insertAdjacentHTML('beforeend', '<div class="certificado"><div class="sub" style="color:#8a5a2a">Certificado oficial</div><h3>' + Museo.esc(rc.titulo) + '</h3>' +
        Museo.img(rc.foto, rc.titulo) + '<p>' + Museo.esc(rc.mensaje) + '</p><div class="sello-cert">AMOR<br>VERIFICADO<br>❤</div></div>');
      Museo.sonido('brillo'); Museo.corazones(50);
      Museo.completar(7, '¡Terminaste el juego de cuánto nos conocemos!');
      setTimeout(function () { panel.querySelector('.certificado').scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300);
    };
  }

  inicio();
})();
