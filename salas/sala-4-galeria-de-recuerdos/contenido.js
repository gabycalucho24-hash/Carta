/* =========================================================
   SALA 4 · GALERÍA DE RECUERDOS — CONTENIDO PERSONALIZABLE
   - Fotos:   carpeta  fotos/
   - Videos:  carpeta  videos/   (formato .mp4 recomendado)
   - Música:  carpeta  musica/
   Cada cuadro tiene su propia historia o frase.
   ========================================================= */
window.SALA4 = {
  musica: 'musica/vals-galeria.mp3',

  // Cuadros colgados en las paredes (5 a la izquierda y 5 a la derecha)
  cuadros: [
    { foto: 'fotos/obra-01.jpg', titulo: 'Primer día',         fecha: 'Enero 2024',     historia: 'El inicio de todo. Todavía no lo sabíamos, pero ya éramos nosotros.' },
    { foto: 'fotos/obra-02.jpg', titulo: 'Tu sonrisa',         fecha: 'Febrero 2024',   historia: 'Podría colgar mil cuadros de tu sonrisa y seguiría faltando uno.' },
    { foto: 'fotos/obra-03.jpg', titulo: 'Domingo perfecto',   fecha: 'Marzo 2024',     historia: 'Sin planes, sin prisa, solo nosotros. El mejor tipo de domingo.' },
    { foto: 'fotos/obra-04.jpg', titulo: 'La aventura',        fecha: 'Abril 2024',     historia: 'Nos perdimos, nos reímos y encontramos un lugar precioso.' },
    { foto: 'fotos/obra-05.jpg', titulo: 'Bajo la lluvia',     fecha: 'Mayo 2024',      historia: 'Nos empapamos y no nos importó. Contigo hasta la lluvia es bonita.' },
    { foto: 'fotos/obra-06.jpg', titulo: 'Atardecer nuestro',  fecha: 'Junio 2024',     historia: 'El cielo se pintó de naranja, pero yo te estaba mirando a ti.' },
    { foto: 'fotos/obra-07.jpg', titulo: 'Celebrando',         fecha: 'Agosto 2024',    historia: 'Cada logro tuyo lo celebro como si fuera mío. Porque lo es.' },
    { foto: 'fotos/obra-08.jpg', titulo: 'Tú y yo',            fecha: 'Octubre 2024',   historia: 'Dos personas distintas que juntas tienen todo sentido.' },
    { foto: 'fotos/obra-09.jpg', titulo: 'Fiesta de fin de año', fecha: 'Diciembre 2024', historia: 'Mi deseo de las doce campanadas fue el mismo doce veces: tú.' },
    { foto: 'fotos/obra-10.jpg', titulo: 'Hoy',                fecha: '2025',           historia: 'La obra más reciente de esta colección. Y sé que vendrán muchas más.' }
  ],

  // Fotos del carrusel giratorio del centro de la sala
  carrusel: [
    { foto: 'fotos/carrusel-1.jpg', texto: 'Momentos pequeños que se vuelven enormes' },
    { foto: 'fotos/carrusel-2.jpg', texto: 'Tu mano en la mía' },
    { foto: 'fotos/carrusel-3.jpg', texto: 'Esa cara que pones cuando te ríes' },
    { foto: 'fotos/carrusel-4.jpg', texto: 'Un viaje inolvidable' },
    { foto: 'fotos/carrusel-5.jpg', texto: 'Cocinando (o intentándolo) juntos' },
    { foto: 'fotos/carrusel-6.jpg', texto: 'Paseos sin rumbo' },
    { foto: 'fotos/carrusel-7.jpg', texto: 'Selfie número mil' },
    { foto: 'fotos/carrusel-8.jpg', texto: 'Siempre tú' }
  ],

  // Videos (pantalla al fondo de la sala)
  videos: [
    { src: 'videos/video-1.mp4', titulo: 'Nuestro primer video juntos' },
    { src: 'videos/video-2.mp4', titulo: 'Un día cualquiera, contigo' }
  ]
};
