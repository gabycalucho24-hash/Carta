/* =========================================================
   SALA 5 · SI PUDIERA GUARDAR TU VOZ — CONTENIDO PERSONALIZABLE
   - Tus grabaciones de voz: carpeta  audios/
     (reemplaza los archivos de ejemplo por tus audios .mp3
      con el MISMO nombre, o cambia el nombre aquí abajo)
   - Música de fondo:        carpeta  musica/
   - Fotos:                  carpeta  fotos/
   ========================================================= */
window.SALA5 = {
  musica: 'musica/ambiente-intimo.mp3',
  fotoMesita: 'fotos/nosotros.jpg',

  grabaciones: [
    { archivo: 'audios/bienvenida.mp3', titulo: 'Bienvenida', color: '#ff9eb5',
      descripcion: 'Lo primero que quería que escucharas al entrar a esta habitación: mi voz diciéndote hola, como cada mañana.' },
    { archivo: 'audios/cuanto-te-amo.mp3', titulo: 'Cuánto te amo', color: '#ff6f91',
      descripcion: 'Intenté explicarlo con palabras y no alcanzaron. Así que te lo digo con mi voz, que tiembla un poquito cuando hablo de ti.' },
    { archivo: 'audios/recuerdo-1.mp3', titulo: 'Recuerdo: la primera vez', color: '#ffc46b',
      descripcion: 'Te cuento cómo me sentí la primera vez que te vi. Spoiler: nerviosa.' },
    { archivo: 'audios/recuerdo-2.mp3', titulo: 'Recuerdo: nuestro lugar', color: '#8fd3c1',
      descripcion: 'Un audio sobre ese lugar que ahora es nuestro y que siempre me hace pensar en ti.' },
    { archivo: 'audios/recuerdo-3.mp3', titulo: 'Recuerdo: lo que me enseñaste', color: '#a9b8ff',
      descripcion: 'Todo lo que aprendí a tu lado, contado con calma.' },
    { archivo: 'audios/mensaje-sorpresa.mp3', titulo: 'Mensaje sorpresa', color: '#e2b6ff', sorpresa: true,
      descripcion: 'Este mensaje estaba guardado bajo llave. Escúchalo con los ojos cerrados.' }
  ],

  // Cuántos audios hay que escuchar para desbloquear el mensaje sorpresa
  escucharParaSorpresa: 3
};
