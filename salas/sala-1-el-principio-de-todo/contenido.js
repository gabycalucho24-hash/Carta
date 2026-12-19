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
    titulo: 'Nuestra Historia',
    fecha: '05 de Abril de 2024',
    historia: 'Este nuestro viaje magico. Cuando empezamos ninguno de los dos sabía todavía todo lo que iba a venir, pero si miras bien, ya se notaba algo en la forma en que sonreíamos.'
  },

  // El libro de "Cómo comenzó nuestra historia" (cada elemento es una página)
  comoComenzo: [
    { titulo: 'Capítulo 1', texto: 'Todo empezó un día de juego de call of duty que me enamoré de tuss bromas aunque ahora dices que ya no me gustan.' },
    { titulo: 'Capítulo 2', texto: 'Recuerdo nuestra primera conversación. Hablabamos de bobadas y aun asi los dos nos enamoramos de las bobadas del otro, me enamoraste siendo tu mismo, siendo tu con su escencia magica' },
    { titulo: 'Capítulo 3', texto: 'Después nos dejamos de hablar por meses y fueron uno de lo más dolorosos de mi vida, y cuando nos volvimos a hablar sabiamos cuanto amor nos teniamos' },
    { titulo: 'Capítulo 4', texto: 'Y un día lo supe: quería que esta historia fuera nuestra para siempre.' }
  ],

  // Línea del tiempo: cada fecha abre una cápsula
  // Cada cápsula puede tener: fotos (lista), texto, video (archivo en videos/) y audio (archivo en musica/)
  lineaDelTiempo: [
    { fecha: 'Julio 2023', titulo: 'Sé que nos conocimos en Junio, pero cuando nos habalmos directamente fue el dia de tu cumpleaños', texto: 'El universo nos puso en el mismo lugar, a la misma hora. Gracias, casualidad.', fotos: ['fotos/capsula-1.jpeg'] },
    { fecha: 'Enero 2024', titulo: 'Nuestra primera cita', texto: 'Estaba tan nerviosa que casi no comí. Recuerdo tanto ese huevo kinder.', fotos: ['fotos/capsula-2a.webp', 'fotos/capsula-2b.jpg'] },
    { fecha: 'Mar 2024', titulo: 'El primer "te quiero"', texto: 'Lo dijimos casi al mismo tiempo, e tan hermoso que aun sigamos siendo tan cursis.', fotos: ['fotos/capsula-3.webp'], audio: 'musica/audio-capsula.mp3' },
    { fecha: 'Febrero 2025', titulo: 'Nuestro primer viaje', texto: 'Nuestro primer viaje fue en 2025, fue tan magico que fue hasta a Ambato mismo, de hecho nuestra primera vez durmiendo juntos fue allá.', fotos: ['fotos/capsula-4a.jpg', 'fotos/capsula-4b.jpg', 'fotos/capsula-4c.jpg'] },
    { fecha: 'Febero 2024', titulo: 'Nuestro primer beso', texto: 'Ese día entendí que mi lugar favorito en el mundo es a tu lado.', fotos: ['fotos/capsula-5.webp'], video: 'videos/capsula-video.mp4' },
    { fecha: 'Hoy', titulo: 'Y seguimos escribiendo', texto: 'Cada día contigo es una página nueva. Esta cápsula sigue abierta, esperando lo que viene.', fotos: ['fotos/capsula-6.jpg'] }
  ],

  // Fotos que flotan por la habitación (clic para verlas)
  fotosFlotantes: [
    { foto: 'fotos/flotante-1.jpg', texto: 'Eres el amor de mi vida.' },
    { foto: 'fotos/flotante-2.jpg', texto: 'Estoy enamorada de esos ojos.' },
    { foto: 'fotos/flotante-3.jpg', texto: 'Me haces tan feliz.' },
    { foto: 'fotos/flotante-4.jpg', texto: 'Me gustas tanto.' },
    { foto: 'fotos/flotante-5.jpg', texto: 'Soy feliz a tu lado.' },
    { foto: 'fotos/flotante-6.jpg', texto: 'Tú, siendo tú. Mi favorito.' }
  ],

  // Objetos de la mesa con mensajes escondidos
  objetos: [
    { icono: '💌', nombre: 'Una carta sin abrir', mensaje: 'Si estás leyendo esto, quiero que sepas que fuiste lo mejor que me pasó ese año… y todos los que vinieron después.' },
    { icono: '🌹', nombre: 'Una rosa', mensaje: 'Las rosas se marchitan, pero lo que siento por ti florece un poquito más cada día.' },
    { icono: '🎟️', nombre: 'Un boleto viejo', mensaje: 'Guardé el boleto de nuestra primera salida. Sí, soy de esas personas. Y no me arrepiento.' },
    { icono: '🕯️', nombre: 'Una vela', mensaje: 'Tú llegaste a iluminar hasta los días en los que yo no tenía luz.' },
    { icono: '🎁', nombre: 'Una cajita de música', mensaje: 'Si nuestra historia tuviera una canción, definitivamente seria Lifetime-Justin Bieber' }
  ]
};
