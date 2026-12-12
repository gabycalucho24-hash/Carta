/* =========================================================
   SALA 12 · COACHELLA: OUR LITTLE UNIVERSE — CONTENIDO PERSONALIZABLE
   (festival virtual original inspirado en los festivales al aire libre)

   🎵 MÚSICA — IMPORTANTE
   Esta sala NO descarga ni incluye canciones de Justin Bieber ni de otros
   artistas. Para escucharlas aquí:
     1. Coloca en la carpeta  musica/  los archivos .mp3 que tengas derecho
        a usar (por ejemplo, canciones que compraste).
     2. Agrégalos a la lista "canciones" de abajo, con su nombre de archivo.
   La canción "Atardecer en el festival" es original del museo y sirve
   mientras agregas las tuyas.
   - Fotos: carpeta  fotos/
   ========================================================= */
window.SALA12 = {
  nombre: 'COACHELLA: OUR LITTLE UNIVERSE',

  canciones: [
    { titulo: 'Atardecer en el festival', artista: 'Museo de Nuestro Amor (original)', archivo: 'musica/festival-atardecer.mp3' }
    // Ejemplo (quita las dos barras // y cambia el nombre del archivo):
    // , { titulo: 'Nombre de la canción', artista: 'Justin Bieber', archivo: 'musica/mi-cancion-1.mp3' }
    // , { titulo: 'Otra canción', artista: 'Justin Bieber', archivo: 'musica/mi-cancion-2.mp3' }
  ],

  bienvenida: 'Si algún día estamos juntos en un festival, quiero que sea una noche que nunca olvidemos. Mientras tanto, te preparé nuestro propio Coachella.',
  final: 'Mi artista favorito de esta noche eres tú.',

  // Fotos que aparecen en las pantallas gigantes del escenario
  pantallas: ['fotos/escenario-1.jpg', 'fotos/escenario-2.jpg', 'fotos/escenario-3.jpg', 'fotos/escenario-4.jpg'],
  mensajeSorpresa: 'TE AMO ❤ GRACIAS POR SER MI PERSONA FAVORITA',

  // Zona de fotografías (cabina de fotos)
  zonaFotos: ['fotos/cabina-1.jpg', 'fotos/cabina-2.jpg', 'fotos/cabina-3.jpg'],

  // Rueda de la fortuna: un mensaje en cada cabina
  rueda: [
    'Desde arriba se ve todo el festival… pero yo solo te miro a ti.',
    'Si la rueda se detiene aquí, te robo un beso.',
    'Contigo, cualquier vuelta es mi favorita.',
    'Gracias por subirte a esta aventura conmigo.',
    'Prometo gritar todas nuestras canciones contigo.',
    'Eres la luz más bonita de este festival.'
  ],

  // Puesto de recuerdos
  puesto: [
    { icono: '🎟️', nombre: 'Entrada edición limitada', texto: 'Válida para todos los festivales de nuestra vida.' },
    { icono: '👕', nombre: 'Camiseta oficial', texto: 'Dice "Team Nosotros" por delante y "Para siempre" por detrás.' },
    { icono: '🖼️', nombre: 'Póster del line-up', texto: 'Cabeza de cartel: tú. Artista invitada: yo.' },
    { icono: '🧢', nombre: 'Gorra del festival', texto: 'Para protegerte del sol mientras bailamos todo el día.' }
  ],

  // Recuerdos escondidos por el festival (desbloquean la zona VIP)
  recuerdos: [
    { icono: '📿', nombre: 'Pulsera del festival', texto: 'La pulsera que nunca me quitaría porque me recuerda a ti.', x: 300 },
    { icono: '🌸', nombre: 'Corona de flores', texto: 'Para la persona más bonita de todo el festival.', x: 1080 },
    { icono: '🕶️', nombre: 'Lentes de sol', texto: 'Para ver el atardecer… y disimular que te estoy mirando.', x: 1750 },
    { icono: '💌', nombre: 'Nota en la arena', texto: 'Alguien escribió nuestros nombres dentro de un corazón.', x: 2480 },
    { icono: '✨', nombre: 'Barra luminosa', texto: 'Brilla igual que tus ojos cuando suena nuestra canción.', x: 2950 }
  ],

  vip: { foto: 'fotos/vip.jpg', texto: 'Bienvenidos a la zona VIP: solo caben dos personas y una historia.' }
};
