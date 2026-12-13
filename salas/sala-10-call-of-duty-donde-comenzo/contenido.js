/* =========================================================
   SALA 10 · DONDE COMENZÓ NUESTRA HISTORIA — CONTENIDO PERSONALIZABLE
   (inspirada en los videojuegos de acción militar; mapa y estética originales)
   - Fotos: carpeta  fotos/   ·   Música: carpeta  musica/
   ========================================================= */
window.SALA10 = {
  musica: 'musica/operacion-nocturna.mp3',
  operacion: 'OPERACIÓN: EL DESTINO NOS ENCONTRÓ',
  historia: 'Entre tantas partidas, tantos jugadores y tantos lugares del mundo, nunca imaginé que una partida terminaría llevándome hasta ti.',

  // Sala de espera: el lugar donde comenzó nuestra historia
  lobby: {
    titulo: 'SALA DE ESPERA · PARTIDA PRIVADA',
    subtitulo: 'Aquí comenzó todo.',
    jugadores: [
      { gamertag: 'GabCalucho', nivel: 'Nivel 155', emblema: '🦋', foto: 'fotos/gabriela.jpg' },
      { gamertag: 'Thorfin', nivel: 'Nivel 155', emblema: '🐺', foto: 'fotos/roberto.jpg' }
    ],
    chat: [
      { de: 'Thorfin', texto: 'Messi es mejor que Cristiano' },
      { de: 'GabCalucho', texto: 'estas soñando tu' },
      { de: 'Thorfin', texto: '¿jugamos otra?' },
      { de: 'GabCalucho', texto: 'Jsjsjs si' },
      { de: 'Sistema', texto: '>> Se ha formado un Duo que durará para siempre.' }
    ]
  },

  // Pantalla de selección de misiones
  misiones: [
    { nombre: 'OPERACIÓN: EL DESTINO NOS ENCONTRÓ', estado: 'disponible', texto: 'Encuentra los recuerdos escondidos en la ciudad y llega al punto de extracción.' },
    { nombre: 'OPERACIÓN: PRIMER ENCUENTRO', estado: 'completada', texto: 'Misión cumplida: el día que dejamos de ser solo compañeros de equipo.' },
    { nombre: 'OPERACIÓN: TODAS LAS PARTIDAS QUE FALTAN', estado: 'clasificada', texto: 'Información clasificada. Se desbloquea con el tiempo… juntos.' }
  ],

  // Fotografías escondidas en el mapa (x, y = posición en el mapa de 2600 × 1800)
  fotos: [
    { x: 420, y: 360, foto: 'fotos/foto-1.jpg', titulo: 'Nuestra primera partida juntos', texto: 'Ese día no sabía que estaba conociendo a alguien tan importante.' },
    { x: 1350, y: 300, foto: 'fotos/foto-2.jpg', titulo: 'Las tardes jugando', texto: '«Una más y ya»… nunca era una más.' },
    { x: 2200, y: 520, foto: 'fotos/foto-3.jpg', titulo: 'Cuando hablamos por primera vez', texto: 'Tu voz y tus chistes agrios por los audífonos se volvió mi sonido favorito.' },
    { x: 700, y: 1350, foto: 'fotos/foto-4.jpg', titulo: 'Nuestro primer encuentro', texto: 'Dejaste de ser Thorfin en la pantalla para ser mi Roberto.' },
    { x: 1900, y: 1400, foto: 'fotos/foto-5.jpg', titulo: 'Equipo para siempre', texto: 'El mejor Duo es el que formamos tú y yo.' }
  ],

  // Coleccionables: placas con momentos de la relación
  placas: [
    { x: 260, y: 900, nombre: 'Placa: "Messi es mejor que Cristiano"', texto: 'La primera babosada que nos dijiste fue esa.' },
    { x: 1050, y: 820, nombre: 'Placa: "Revive"', texto: 'Cada vez que caía, tú venías a revivirme. En el juego y en la vida.' },
    { x: 1620, y: 900, nombre: 'Placa: "Escuadrón"', texto: 'Nunca me sentí tan en equipo como contigo.' },
    { x: 2420, y: 1100, nombre: 'Placa: "Racha"', texto: 'Nuestra mejor racha: todos los días que llevamos juntos.' },
    { x: 1250, y: 1620, nombre: 'Placa: "Victoria"', texto: 'La victoria más importante no estaba en el marcador.' }
  ],

  zonas: [
    { x: 420, y: 360, nombre: 'ZONA ALFA · EL PRIMER LOBBY' },
    { x: 1350, y: 300, nombre: 'PUESTO BRAVO · TARDES' },
    { x: 2200, y: 520, nombre: 'TORRE CHARLIE · EL PRIMER AUDIO' },
    { x: 700, y: 1350, nombre: 'BASE DELTA · EL ENCUENTRO' },
    { x: 1900, y: 1400, nombre: 'SECTOR ECO · ESCUADRÓN' }
  ],

  extraccion: { x: 1300, y: 950 },

  final: {
    mensaje: 'Misión cumplida. De todos los servidores del mundo, el destino eligió el nuestro.',
    foto: 'fotos/recompensa.jpg',
    frase: 'Vine a jugar una partida y terminé encontrando a una de mis personas favoritas en este mundo.'
  }
};
