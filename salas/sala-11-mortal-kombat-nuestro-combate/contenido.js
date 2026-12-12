/* =========================================================
   SALA 11 · NUESTRO COMBATE FAVORITO — CONTENIDO PERSONALIZABLE
   (inspirada en los juegos de pelea fantásticos; personajes originales)
   - Fotos: carpeta  fotos/   ·   Música: carpeta  musica/
   ========================================================= */
window.SALA11 = {
  musica: 'musica/arena-de-fuego.mp3',
  titulo: 'NUESTRO COMBATE FAVORITO',
  subtitulo: 'Un torneo legendario entre dos corazones',

  // PLAYER 1 y PLAYER 2 (en este orden)
  personajes: [
    { nombre: 'Roberto', titulo: 'El Guerrero del Trueno', foto: 'fotos/roberto.jpg', color: '#3fa9ff', color2: '#0b1e3a', guante: '#ffe14d', faja: '#ffe14d',
      emblema: '⚡', accesorio: '', especial: '¡RAYO DEL CORAZÓN!', descripcion: 'Maestro de los combos y de los abrazos por sorpresa. Su poder: hacerme reír en medio de cualquier batalla.' },
    { nombre: 'Gabriela', titulo: 'La Hechicera del Fuego', foto: 'fotos/gabriela.jpg', color: '#ff5a3c', color2: '#3a0b12', guante: '#ffb02e', faja: '#ffd6e0',
      emblema: '🔥', accesorio: '', especial: '¡LLAMA DE AMOR!', descripcion: 'Domina el fuego… y el corazón de su rival. Su poder: convertir cualquier derrota en una cita.' }
  ],

  escenarios: [
    { id: 'templo', nombre: 'Templo de Fuego', colores: ['#3a0a00', '#ff6a00'] },
    { id: 'portal', nombre: 'Portal de las Estrellas', colores: ['#0b0326', '#8a2be2'] },
    { id: 'puente', nombre: 'Puente sobre la Lava', colores: ['#1a0500', '#ff2a00'] },
    { id: 'bosque', nombre: 'Bosque de las Linternas', colores: ['#03140d', '#2bd98a'] }
  ],

  // Mensajes graciosos y románticos durante el combate
  frases: [
    '¡Combo de cosquillas!',
    'Ese golpe olía a perfume…',
    '¿Pelea o coqueteo? El público no sabe',
    '¡Movimiento especial: mirada enamorada!',
    'Te dejo ganar esta ronda… mentira 😜',
    'Hasta el fuego se derrite contigo',
    '¡Cuidado! Distracción con sonrisa'
  ],

  final: 'Puedes ganar mil combates, pero conmigo ya ganaste una historia que vale la pena jugar.',

  // Recompensa secreta: los amuletos escondidos revelan el combo
  amuletos: [
    { id: 'a1', icono: '🔺', paso: '←', pista: 'El primer amuleto dice: «Siempre empieza retrocediendo un paso… para abrazar mejor». Combo, paso 1: ←' },
    { id: 'a2', icono: '🔷', paso: '→', pista: 'El segundo amuleto dice: «Luego acércate sin miedo». Combo, paso 2: →' },
    { id: 'a3', icono: '🟣', paso: '↓', pista: 'El tercer amuleto dice: «Baja la guardia: conmigo no hace falta». Combo, paso 3: ↓' }
  ],
  // El combo completo es: los tres pasos de los amuletos + ❤
  mensajeSecreto: 'Desbloqueaste el movimiento más poderoso del torneo: EL ABRAZO FINAL.\n\nNo existe combo que me gane cuando me miras así. Eres mi jugador favorito, mi rival preferido y la persona con la que quiero jugar todas las partidas que nos queden. Te amo.'
};
