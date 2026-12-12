/* =========================================================
   SALA 3 · NUESTRA MISIÓN — CONTENIDO PERSONALIZABLE
   - Fotos de los recuerdos y la caja: carpeta  fotos/
   - Música:                           carpeta  musica/
   ========================================================= */
window.SALA3 = {
  musica: 'musica/mision.mp3',
  nombreMision: 'LA MISIÓN: ENCONTRARNOS SIEMPRE',
  briefing: 'Agente, tu objetivo es recorrer el mapa de nuestra historia. Encuentra los corazones escondidos, recoge nuestros recuerdos, responde las preguntas de la Torre del Saber… y descubre la caja especial que te espera al final.',

  // Lugares del mapa: cada uno guarda un recuerdo
  ubicaciones: [
    { nombre: 'Café de la Primera Cita', icono: '☕', color: '#ff9f68', x: 420, y: 380,
      recuerdo: { titulo: 'Nuestra primera cita', texto: 'Dos cafés, mil nervios y una conversación que no queríamos terminar.', foto: 'fotos/recuerdo-cafe.jpg' } },
    { nombre: 'Parque del Primer Beso', icono: '🌳', color: '#7bd389', x: 900, y: 620,
      recuerdo: { titulo: 'El primer beso', texto: 'El mundo se detuvo un segundo. Y desde entonces, gira distinto.', foto: 'fotos/recuerdo-parque.jpg' } },
    { nombre: 'Mirador de las Estrellas', icono: '🔭', color: '#8f9cff', x: 2020, y: 320,
      recuerdo: { titulo: 'Contando estrellas', texto: 'Esa noche te dije que eras mi estrella favorita. Lo sostengo.', foto: 'fotos/recuerdo-mirador.jpg' } },
    { nombre: 'Cine de las Risas', icono: '🎬', color: '#ff6f9c', x: 480, y: 1420,
      recuerdo: { titulo: 'La película que no vimos', texto: 'Nos reímos tanto que no recuerdo de qué trataba la película. Solo te recuerdo a ti.', foto: 'fotos/recuerdo-cine.jpg' } },
    { nombre: 'Playa de los Atardeceres', icono: '🏖️', color: '#ffd166', x: 2060, y: 1480,
      recuerdo: { titulo: 'Nuestro atardecer', texto: 'El sol se escondía y yo solo pensaba: quiero ver todos los atardeceres contigo.', foto: 'fotos/recuerdo-playa.jpg' } }
  ],

  // Torre del Saber: preguntas sobre nuestra historia (correcta = número de la opción, empezando en 0)
  torre: { nombre: 'Torre del Saber', x: 1500, y: 1060 },
  preguntas: [
    { pregunta: '¿Dónde fue nuestra primera cita?', opciones: ['En un café', 'En el cine', 'En la playa', 'En un parque'], correcta: 0 },
    { pregunta: '¿Qué es lo que más nos gusta hacer juntos?', opciones: ['Pelear por el control', 'Reírnos de todo', 'Dormir', 'Nada'], correcta: 1 },
    { pregunta: '¿Cuál es nuestra frase?', opciones: ['Hasta mañana', 'Encontrarnos siempre', 'Nos vemos', 'Ya fue'], correcta: 1 }
  ],

  corazones: 8,

  recompensas: [
    { mision: 'corazones', nombre: 'Gesto: "Baile del enamorado"', icono: '💃' },
    { mision: 'recuerdos', nombre: 'Planeador: "Alas de corazón"', icono: '🪽' },
    { mision: 'preguntas', nombre: 'Traje: "Agente del amor"', icono: '🕶️' }
  ],

  cajaEspecial: {
    x: 1180, y: 860,
    titulo: 'La caja especial',
    foto: 'fotos/caja-especial.jpg',
    carta: 'Agente:\n\nCompletaste todas las misiones, pero la verdad es que la misión más importante ya la cumpliste hace tiempo: encontrarme.\n\nY si algún día nos perdemos en el mapa, prometo saltar del autobús, cruzar ríos y buscarte en cada rincón. Porque esta misión no termina nunca: encontrarnos siempre.\n\nCon todo mi amor.'
  },

  final: { titulo: '¡MISIÓN COMPLETADA!', subtitulo: '#1 EN MI CORAZÓN', mensaje: 'Ganaste la partida más importante: la de nosotros.' }
};
