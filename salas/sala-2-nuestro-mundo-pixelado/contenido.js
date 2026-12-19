/* =========================================================
   SALA 2 · NUESTRO MUNDO PIXELADO — CONTENIDO PERSONALIZABLE
   - Fotos de los cofres: carpeta  fotos/
   - Música:              carpeta  musica/
   - Texturas pixeladas:  carpeta  texturas/ (originales)
   ========================================================= */
window.SALA2 = {
  musica: 'musica/aventura-pixel.mp3',

  castillo: {
    nombre: 'El Castillo de Nosotros',
    mensaje: 'Este castillo representa nuestra relación: lo construimos bloque a bloque, con paciencia, con peleas, con risas y con muchísimo amor. Cada muro es un día que elegimos quedarnos.'
  },

  casa: {
    nombre: 'Nuestra casa del futuro',
    mensaje: 'Algún día tendremos una casa de verdad: con plantas, una cocina donde bailemos mientras cocinamos, y una puerta que siempre se abra para ti.'
  },

  // Cofres: cada uno guarda un recuerdo, una foto o un mensaje
  cofres: [
    { titulo: 'Cofre del primer recuerdo', foto: 'fotos/cofre-1.webp', mensaje: 'El primer recuerdo que guardé de ti fue tu risa. Desde entonces la busco todos los días.' },
    { titulo: 'Cofre de las aventuras', foto: 'fotos/cofre-2.webp', mensaje: 'Contigo hasta perderse es una aventura bonita.' },
    { titulo: 'Cofre de los abrazos', foto: 'fotos/cofre-3.jpg', mensaje: 'Si pudiera guardar un abrazo tuyo en un cofre, lo abriría en cada día gris.' },
    { titulo: 'Cofre de las risas', foto: 'fotos/cofre-4.jpg', mensaje: 'Nadie me hace reír como tú. Nadie.' },
    { titulo: 'Cofre del tesoro real', foto: 'fotos/cofre-5.webp', mensaje: 'Busqué tesoros por todo este mundo, pero el verdadero tesoro siempre fuiste tú.' }
  ],

  // Bloques misteriosos que esconden mensajes
  bloques: [
    'Bloque roto, mensaje encontrado: te amo más que a los diamantes.',
    'Dato secreto: cuando me escribes, sonrío como tonta.',
    'Si este mundo tuviera un modo creativo, crearía mil días más contigo.',
    'Nivel de amor: infinito. No hay barra que lo mida.'
  ],

  // Libro mágico con una carta
  libro: {
    titulo: 'El libro mágico',
    carta: 'Mi amor:\n\nSi llegaste hasta aquí es porque exploraste todo nuestro pequeño mundo. Así eres tú: curioso, valiente y siempre dispuesto a descubrir algo nuevo conmigo.\n\nQuiero que sepas que cada bloque de este mundo lo puse pensando en ti. Que si la vida fuera un juego, tú serías mi jugador dos favorito, mi compañero de aventuras y mi lugar seguro para reaparecer.\n\nTe amo, hoy y en cada partida que venga.'
  },

  diamantes: 7,
  recompensa: '¡Encontraste todos los diamantes! Tu recompensa: un vale por un día entero de aventuras conmigo, sin celulares, solo nosotros, con millones de risas y muchos muchos besos. 💎'
};
