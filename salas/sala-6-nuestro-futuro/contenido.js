/* =========================================================
   SALA 6 · NUESTRO FUTURO — CONTENIDO PERSONALIZABLE
   - Fotos:   carpeta  fotos/
   - Música:  carpeta  musica/
   ========================================================= */
window.SALA6 = {
  musica: 'musica/ciudad-de-noche.mp3',

  objetos: {
    llave: { titulo: 'La llave de nuestra casa', mensaje: 'Esta llave todavía no abre ninguna puerta… pero algún día abrirá la nuestra. Una casa con tu alocado sentido del orden y mi desorden, con olor a vainilla como tanto te gusta y con Linkin Park sonando de fondo.' },
    maleta: { titulo: 'Nuestra maleta de viajes', mensaje: 'Quiero llenar esta maleta de recuerdos: aeropuertos, playas, ciudades nuevas y fotos borrosas porque nos estábamos riendo.',
      sellos: ['🗼 Canadá', '🏝️ Hawai', '🗻 Japón', '🏔️ Patagonia', '🌋 Auroras Boreales', '🎡 Inglaterra'] },
    calendario: { titulo: 'Un calendario de sueños', mensaje: 'Un sueño para cada mes. Algunos pequeños, otros enormes. Todos contigo.',
      meses: ['Ver un amanecer juntos', 'Cocinar una receta nueva', 'Escapada de fin de semana', 'Aprender a bailar', 'Acampar bajo las estrellas', 'Hacer un picnic', 'Viajar a la playa', 'Adoptar una plantita', 'Maratón de películas', 'Escribirnos cartas', 'Celebrarnos', 'Navidad en nuestra casa'] },
    album: { titulo: 'Lugares que queremos conocer', mensaje: 'Nuestro álbum todavía tiene páginas en blanco. Estos son los lugares que vamos a llenar juntos:',
      lugares: [
        { nombre: 'Canadá', foto: 'fotos/lugar-paris.jpg' },
        { nombre: 'Islandia', foto: 'fotos/lugar-galapagos.jpg' },
        { nombre: 'Japón', foto: 'fotos/lugar-kioto.jpg' },
        { nombre: 'Ushuaia, Argetina', foto: 'fotos/lugar-machu-picchu.jpg' },
        { nombre: 'Auroras Boreales', foto: 'fotos/lugar-santorini.jpg' },
        { nombre: 'El mundo', foto: 'fotos/lugar-auroras.jpg' }
      ] },
    mesa: { titulo: 'Una mesa para dos', mensaje: 'Quiero muchas cenas así: velas, conversación sin prisa y tú al frente. Aunque cenemos pan con café, si es contigo, es una cena perfecta.' },
    foto: { titulo: 'Nosotros en el futuro', foto: 'fotos/nosotros-futuro.jpg', mensaje: 'Esta es la foto que todavía no nos hemos tomado. Imagínanos con unos años más, las mismas risas y el mismo amor. Esa foto va a existir. Te lo prometo.' }
  },

  // Lista de sueños (se pueden marcar como cumplidos; también puedes agregar más desde la página)
  suenos: [
    'Vivir juntos',
    'Hacer un viaje en avión los dos',
    'Tener un carro',
    'Ver la nieve juntos',
    'Celebrar nuestro aniversario en un lugar especial',
    'Recorrer el mundo',
    'Dormir en un glamping'
  ]
};
