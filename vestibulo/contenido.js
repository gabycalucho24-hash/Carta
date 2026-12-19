/* =========================================================
   CONTENIDO DEL PASILLO PRINCIPAL (VESTÍBULO)
   Aquí puedes cambiar los textos de la entrada, los nombres
   de las puertas y los cuadros que cuelgan en el pasillo.
   Las fotos de los cuadros están en: vestibulo/fotos/
   La música del pasillo está en:      vestibulo/musica/
   ========================================================= */
window.VESTIBULO = {
  tituloMuseo: 'El Museo de Nuestro Amor',
  subtitulo: 'Una exposición permanente de todo lo que somos',
  textoPuerta: 'Toca la puerta para entrar',
  musica: 'vestibulo/musica/pasillo.mp3',

  salas: [
    { numero: 1, romano: 'I',   titulo: 'El principio de todo',      icono: '🕰️', color: '#f3b664', carpeta: 'salas/sala-1-el-principio-de-todo/' },
    { numero: 2, romano: 'II',  titulo: 'Nuestro mundo pixelado',    icono: '💎', color: '#6fdc8c', carpeta: 'salas/sala-2-nuestro-mundo-pixelado/' },
    { numero: 3, romano: 'III', titulo: 'Nuestra misión',            icono: '🎯', color: '#59b8ff', carpeta: 'salas/sala-3-nuestra-mision/' },
    { numero: 4, romano: 'IV',  titulo: 'Galería de recuerdos',      icono: '🖼️', color: '#e8c27a', carpeta: 'salas/sala-4-galeria-de-recuerdos/' },
    { numero: 5, romano: 'V',   titulo: 'Si pudiera guardar tu voz', icono: '🎙️', color: '#c79bff', carpeta: 'salas/sala-5-si-pudiera-guardar-tu-voz/' },
    { numero: 6, romano: 'VI',  titulo: 'Nuestro futuro',            icono: '🗝️', color: '#ffd27a', carpeta: 'salas/sala-6-nuestro-futuro/' },
    { numero: 7, romano: 'VII', titulo: '¿Cuánto nos conocemos?',    icono: '💘', color: '#ff7aa2', carpeta: 'salas/sala-7-cuanto-nos-conocemos/' },
    { numero: 9, romano: 'IX', titulo: 'The Love Championship',       icono: '🥊', color: '#e10600', carpeta: 'salas/sala-9-ufc-the-love-championship/' },
    { numero: 10, romano: 'X', titulo: 'Donde comenzó nuestra historia', icono: '🎖️', color: '#9bd94a', carpeta: 'salas/sala-10-call-of-duty-donde-comenzo/' },
    { numero: 11, romano: 'XI', titulo: 'Nuestro combate favorito',   icono: '🐉', color: '#ff6a00', carpeta: 'salas/sala-11-mortal-kombat-nuestro-combate/' },
    { numero: 12, romano: 'XII', titulo: 'Coachella: Our Little Universe', icono: '🎡', color: '#ff7eb6', carpeta: 'salas/sala-12-coachella-our-little-universe/' }
  ],

  cuartoSecreto: {
    numero: 8, romano: 'VIII', titulo: 'El cuarto secreto', carpeta: 'salas/sala-8-cuarto-secreto/',
    inscripcion: 'Hay algo que todavía no te he contado...'
  },

  // Cuadros que decoran las paredes del pasillo
  cuadros: [
    { foto: 'vestibulo/fotos/cuadro-1.jpg', titulo: 'Jueguitos del shopping' },
    { foto: 'vestibulo/fotos/cuadro-2.jpg', titulo: 'Primer beso' },
    { foto: 'vestibulo/fotos/cuadro-3.jpg', titulo: 'Mariana Fest' },
    { foto: 'vestibulo/fotos/cuadro-4.jpg', titulo: 'Ojitos lindos' },
    { foto: 'vestibulo/fotos/cuadro-5.jpg', titulo: 'Cenita' },
    { foto: 'vestibulo/fotos/cuadro-6.jpg', titulo: 'Concierto Duki' },
    { foto: 'vestibulo/fotos/cuadro-7.jpg', titulo: 'Besito en el Chimborazo' },
    { foto: 'vestibulo/fotos/cuadro-8.jpg', titulo: 'Lugar feliz' },
    { foto: 'vestibulo/fotos/cuadro-9.jpg', titulo: 'Baños' },
    { foto: 'vestibulo/fotos/cuadro-10.jpg', titulo: 'Tributo JB' },
    { foto: 'vestibulo/fotos/cuadro-11.jpg', titulo: 'Mi felicidad está a tu lado' }
  ]
};
