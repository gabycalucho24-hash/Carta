/* =========================================================
   SALA 7 · ¿CUÁNTO NOS CONOCEMOS? — CONTENIDO PERSONALIZABLE
   - Cambia las preguntas, opciones y la respuesta correcta
     (correcta = número de la opción, empezando en 0).
   - "nota" es el mensaje que aparece después de responder.
   - Fotos: carpeta  fotos/   ·   Música: carpeta  musica/
   ========================================================= */
window.SALA7 = {
  musica: 'musica/concurso.mp3',

  preguntas: [
    { pregunta: '¿Cuál fue uno de nuestros momentos más especiales?',
      opciones: ['Nuestra primera cita', 'El primer viaje juntos', 'Aquella noche viendo estrellas', 'Todos, no puedo elegir'], correcta: 3,
      nota: 'Lo sé, era trampa. Pero es la verdad: cada momento contigo es especial.' },
    { pregunta: '¿Qué lugar soñamos conocer juntos?',
      opciones: ['Canadá', 'Japón', 'Ushuaia', 'La Luna'], correcta: 3,
      nota: 'Algún día caminaremos entre mucha nieve, tomados de la mano.' },
    { pregunta: '¿Qué recuerdo siempre nos hace sonreír?',
      opciones: ['Cuando vimos a la señora que parecia gallina', 'Cuando celebramos nuestro primer aniversario', 'El día que conocimos el chimborazo', 'Cuando cocinamos y se quemó todo'], correcta: 0,
      nota: 'Todavía me río cuando me acuerdo. Tu risa es mi sonido favorito.' },
    { pregunta: '¿Qué es lo que más admiro de ti?',
      opciones: ['Tu corazón noble', 'Tu forma de ver la vida', 'Lo fuerte que eres', 'Tu sonrisa'], correcta: 0,
      nota: 'Tienes el corazón más bonito que conozco. Y tengo la suerte de que sea mío.' },
    { pregunta: '¿Qué sueño quiero cumplir contigo?',
      opciones: ['Viajar por el mundo', 'Tener nuestra casa', 'Envejecer juntos', 'Todos los anteriores'], correcta: 3,
      nota: 'Quiero cumplirlos todos. Uno por uno. Contigo.' },
    { pregunta: '¿Qué comida nunca falla en nuestras citas?',
      opciones: ['Papas fritas', 'Sushi', 'Hamburguesas', 'Helado'], correcta: 0,
      nota: 'Papas y tú: la combinación perfecta.' },
    { pregunta: '¿Quién dijo "te amo" primero?',
      opciones: ['Yo', 'Tú', 'Al mismo tiempo', 'Ninguno se acuerda'], correcta: 0,
      nota: 'Y desde entonces no hemos dejado de decirlo.' }
  ],

  // Mensajes según el puntaje (se elige el primero cuyo "minimo" se cumpla, de mayor a menor)
  resultados: [
    { minimo: 1.0, titulo: '¡Perfecto! Me conoces de memoria', mensaje: 'Acertaste todo. Eres, oficialmente, la persona que mejor me conoce en el universo.' },
    { minimo: 0.7, titulo: '¡Casi perfecto!', mensaje: 'Me conoces muchísimo. Y lo que falta, lo descubriremos juntos con el tiempo.' },
    { minimo: 0.4, titulo: '¡Vamos bien!', mensaje: 'Todavía tenemos historias por contarnos, y eso me encanta: significa que hay mucho más por vivir.' },
    { minimo: 0.0, titulo: '¡Necesitamos más citas!', mensaje: 'No pasa nada: tendremos toda la vida para conocernos mejor. (Pero esta noche, repaso.)' }
  ],

  recompensa: {
    titulo: 'Tu recompensa',
    foto: 'fotos/recompensa.jpg',
    mensaje: 'Sin importar el puntaje, ganaste: me ganaste a mí. Este certificado vale por un abrazo largo, un beso en la frente y una cita sorpresa planeada por mí.'
  }
};
