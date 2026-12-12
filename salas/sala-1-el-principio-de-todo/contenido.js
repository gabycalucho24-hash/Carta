/* =========================================================
   SALA 1 · EL PRINCIPIO DE TODO — CONTENIDO PERSONALIZABLE
   - Fotos:   pon tus imágenes en la carpeta  fotos/
   - Música:  carpeta  musica/
   - Videos:  carpeta  videos/
   Cambia los textos entre comillas. Para un salto de línea
   escribe \n y para un párrafo nuevo \n\n
   ========================================================= */
window.SALA1 = {
  musica: 'musica/caja-de-musica.mp3',

  primeraFoto: {
    foto: 'fotos/primera-foto.jpg',
    titulo: 'Nuestra primera fotografía',
    fecha: '14 de febrero de 2024',
    historia: 'Esta es la primera foto que tenemos juntos. Ninguno de los dos sabía todavía todo lo que iba a venir, pero si miras bien, ya se notaba algo en la forma en que sonreíamos.'
  },

  // El libro de "Cómo comenzó nuestra historia" (cada elemento es una página)
  comoComenzo: [
    { titulo: 'Capítulo 1', texto: 'Todo empezó un día que estaba perdida. Yo no estaba buscando a nadie… y entonces apareciste tú.' },
    { titulo: 'Capítulo 2', texto: 'Recuerdo nuestra primera conversación. Hablamos de todo y de nada, y cuando me di cuenta ya era tardísimo.' },
    { titulo: 'Capítulo 3', texto: 'Después vinieron los mensajes de buenos días, las risas sin razón y esa sensación de que contigo todo era fácil.' },
    { titulo: 'Capítulo 4', texto: 'Y un día lo supe: quería que esta historia fuera nuestra para siempre.' }
  ],

  // Línea del tiempo: cada fecha abre una cápsula
  // Cada cápsula puede tener: fotos (lista), texto, video (archivo en videos/) y audio (archivo en musica/)
  lineaDelTiempo: [
    { fecha: 'Ene 2024', titulo: 'El día que nos conocimos', texto: 'El universo nos puso en el mismo lugar, a la misma hora. Gracias, casualidad.', fotos: ['fotos/capsula-1.jpg'] },
    { fecha: 'Feb 2024', titulo: 'Nuestra primera cita', texto: 'Estaba tan nerviosa que casi no comí. Tú me hiciste reír toda la noche.', fotos: ['fotos/capsula-2a.jpg', 'fotos/capsula-2b.jpg'] },
    { fecha: 'Mar 2024', titulo: 'El primer "te quiero"', texto: 'Lo dijimos casi al mismo tiempo, y nos reímos de lo cursis que éramos. Lo sigo siendo.', fotos: ['fotos/capsula-3.jpg'], audio: 'musica/audio-capsula.mp3' },
    { fecha: 'Jun 2024', titulo: 'Nuestro primer viaje', texto: 'Carretera, música, snacks y tú. No necesitaba nada más.', fotos: ['fotos/capsula-4a.jpg', 'fotos/capsula-4b.jpg', 'fotos/capsula-4c.jpg'] },
    { fecha: 'Dic 2024', titulo: 'Nuestra primera Navidad', texto: 'Ese día entendí que mi lugar favorito en el mundo es a tu lado.', fotos: ['fotos/capsula-5.jpg'], video: 'videos/capsula-video.mp4' },
    { fecha: 'Hoy', titulo: 'Y seguimos escribiendo', texto: 'Cada día contigo es una página nueva. Esta cápsula sigue abierta, esperando lo que viene.', fotos: ['fotos/capsula-6.jpg'] }
  ],

  // Fotos que flotan por la habitación (clic para verlas)
  fotosFlotantes: [
    { foto: 'fotos/flotante-1.jpg', texto: 'Esa tarde que no queríamos que terminara.' },
    { foto: 'fotos/flotante-2.jpg', texto: 'Tu cara cuando te sorprendí.' },
    { foto: 'fotos/flotante-3.jpg', texto: 'Nuestro primer selfie oficial.' },
    { foto: 'fotos/flotante-4.jpg', texto: 'Ese abrazo largo, largo.' },
    { foto: 'fotos/flotante-5.jpg', texto: 'Riéndonos de cualquier cosa.' },
    { foto: 'fotos/flotante-6.jpg', texto: 'Tú, siendo tú. Mi favorito.' }
  ],

  // Objetos de la mesa con mensajes escondidos
  objetos: [
    { icono: '💌', nombre: 'Una carta sin abrir', mensaje: 'Si estás leyendo esto, quiero que sepas que fuiste lo mejor que me pasó ese año… y todos los que vinieron después.' },
    { icono: '🌹', nombre: 'Una rosa', mensaje: 'Las rosas se marchitan, pero lo que siento por ti florece un poquito más cada día.' },
    { icono: '🎟️', nombre: 'Un boleto viejo', mensaje: 'Guardé el boleto de nuestra primera salida. Sí, soy de esas personas. Y no me arrepiento.' },
    { icono: '🕯️', nombre: 'Una vela', mensaje: 'Tú llegaste a iluminar hasta los días en los que yo no tenía luz.' },
    { icono: '🎁', nombre: 'Una cajita de música', mensaje: 'Si nuestra historia tuviera una canción, sonaría exactamente así: suave, bonita y para siempre.' }
  ]
};
