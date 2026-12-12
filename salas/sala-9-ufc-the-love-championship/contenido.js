/* =========================================================
   SALA 9 · THE LOVE CHAMPIONSHIP — CONTENIDO PERSONALIZABLE
   - Fotos de los peleadores y recuerdos: carpeta  fotos/
   - Música y ambiente de estadio:         carpeta  musica/
   ========================================================= */
window.SALA9 = {
  musica: 'musica/estadio.mp3',
  titulo: 'UFC: THE LOVE CHAMPIONSHIP',
  lema: 'SOLO HAY UN GANADOR EN EL AMOR',
  evento: 'Evento estelar · Cartelera principal · Pelea por el título',
  ticker: [
    'EN VIVO desde el octágono del amor',
    'Pelea estelar: GABRIELA vs. ROBERTO',
    'Asistencia récord: todos nuestros recuerdos',
    'En juego: el cinturón de campeones del corazón',
    'Reglas oficiales: se permiten abrazos, cosquillas y besos sorpresa'
  ],

  peleadores: [
    {
      nombre: 'Gabriela', apodo: '"La Reina del Corazón"', foto: 'fotos/gabriela.jpg',
      color: '#ff4f8b', color2: '#3a1240', guante: '#ffd23f', faja: '#ffffff', emblema: '👑',
      record: '∞ - 0 - 0', esquina: 'Esquina roja',
      frase: 'Vine a ganar… pero si pierdo contra ti, igual gano.',
      especial: '¡BESO VOLADOR!',
      stats: [
        { nombre: 'Sonrisas letales', valor: 99 },
        { nombre: 'Abrazos por minuto', valor: 95 },
        { nombre: 'Paciencia', valor: 80 },
        { nombre: 'Celos (cariñosos)', valor: 65 },
        { nombre: 'Ternura', valor: 100 }
      ],
      datos: ['Altura: perfecta para abrazos', 'Alcance: llega directo al corazón', 'Golpe favorito: el mensaje de buenos días']
    },
    {
      nombre: 'Roberto', apodo: '"El Campeón de mi Vida"', foto: 'fotos/roberto.jpg',
      color: '#3a86ff', color2: '#10203f', guante: '#e63946', faja: '#ffd23f', emblema: '⚡',
      record: '∞ - 0 - 0', esquina: 'Esquina azul',
      frase: 'Entrené toda la vida para este combate… y para conocerte.',
      especial: '¡ABRAZO DEMOLEDOR!',
      stats: [
        { nombre: 'Fuerza de abrazo', valor: 98 },
        { nombre: 'Humor', valor: 92 },
        { nombre: 'Puntería en videojuegos', valor: 90 },
        { nombre: 'Dormilón', valor: 75 },
        { nombre: 'Amor', valor: 100 }
      ],
      datos: ['Altura: la exacta para apoyar mi cabeza', 'Alcance: me encuentra en cualquier partida', 'Golpe favorito: la risa que me contagia']
    }
  ],

  // Frases que aparecen durante el combate
  frases: [
    '¡Ese golpe fue puro cariño!',
    'Te quiero, pero no te dejaré ganar 😏',
    'El público grita: ¡que se besen!',
    'Esto cuenta como cita, ¿verdad?',
    '¡Combinación de abrazos!',
    'El árbitro está enamorado de esta pelea',
    'Ni el mejor peleador resiste esa sonrisa'
  ],

  // Coleccionables escondidos en el octágono
  coleccionables: [
    { id: 'corazon', icono: '💛', nombre: 'Corazón dorado', texto: 'Este corazón dorado es tuyo desde el primer round.' },
    { id: 'foto', icono: '📸', nombre: 'Una fotografía de nosotros', texto: 'Mi foto favorita del evento: tú y yo.', foto: 'fotos/nosotros.jpg' },
    { id: 'carta', icono: '✉️', nombre: 'Una pequeña carta secreta', texto: 'Psst… aunque peleemos por el control del televisor, siempre estoy de tu lado.' }
  ],
  dedicatoria: 'Para mi campeón favorito: gracias por cada round compartido, por levantarme cuando caigo y por celebrar conmigo cada victoria. En esta esquina siempre voy a estar yo.',

  final: {
    mensaje: 'Después de tantos rounds, tantas partidas y tantos momentos, hay algo que tengo claro: mi campeonato favorito es compartir esta vida contigo.',
    cinturon: 'CAMPEONES DEL AMOR'
  }
};
