# ❤ El Museo de Nuestro Amor

Un museo interactivo para recorrer nuestra historia: una entrada misteriosa, un pasillo en 3D por el que se camina con las flechas y se mira alrededor con el mouse, y 8 salas con su propia ambientación, mecánicas y actividades.

No usa librerías externas: todo está hecho con HTML, CSS y JavaScript, así que funciona en computadora y celular.

## Cómo se juega

| Acción | Computadora | Celular |
|---|---|---|
| Caminar | Flechas ⬆⬇⬅➡ o W A S D | Cruceta en pantalla |
| Girar | Arrastrar el mouse (o Q / E) | Deslizar el dedo |
| Entrar a una sala | Clic en su puerta | Tocar la puerta |

El **Cuarto Secreto (Sala 8)** solo se abre cuando se visitan y completan las 7 salas. El progreso se guarda en el navegador de cada dispositivo.

> Para probarlo sin completar todo, abre la página con `?llave=amor` al final de la dirección. Para borrar el progreso usa `?reiniciar=1`.

## Organización de carpetas

```
index.html                     ← entrada misteriosa + pasillo 3D
vestibulo/
  contenido.js                 ← textos de la entrada, nombres de puertas, cuadros del pasillo
  fotos/                       ← fotos de los cuadros del pasillo
  musica/                      ← música del pasillo
recursos/                      ← código compartido (no hace falta tocarlo)
  css/base.css
  js/comun.js  js/motor3d.js  js/progreso.js
salas/
  sala-1-el-principio-de-todo/     fotos/  musica/  videos/
  sala-2-nuestro-mundo-pixelado/   fotos/  musica/  texturas/
  sala-3-nuestra-mision/           fotos/  musica/
  sala-4-galeria-de-recuerdos/     fotos/  musica/  videos/
  sala-5-si-pudiera-guardar-tu-voz/ fotos/ musica/  audios/
  sala-6-nuestro-futuro/           fotos/  musica/
  sala-7-cuanto-nos-conocemos/     fotos/  musica/
  sala-8-cuarto-secreto/           fotos/  musica/  audios/
```

Cada sala tiene siempre los mismos archivos:

- `index.html` – la estructura de la sala
- `estilo.css` – su diseño
- `sala.js` – sus mecánicas
- **`contenido.js` – los textos, fechas, preguntas y nombres de archivos. Es el único archivo que necesitas editar para personalizarla.**

## Cómo personalizarlo

1. **Fotos:** reemplaza las imágenes de ejemplo de la carpeta `fotos/` de cada sala por las tuyas **usando el mismo nombre de archivo** (cada foto de ejemplo muestra su nombre, por ejemplo «Reemplaza: obra-01.jpg»). Si prefieres otros nombres, cámbialos en el `contenido.js` de esa sala.
2. **Música:** cambia el archivo de `musica/` (mismo nombre) o la ruta `musica:` en `contenido.js`.
3. **Tu voz (Sala 5 y Sala 8):** graba tus audios en `.mp3` y colócalos en la carpeta `audios/` con los nombres indicados en `contenido.js`. Los audios incluidos son solo de ejemplo.
4. **Videos (Sala 1 y Sala 4):** coloca tus videos `.mp4` en `videos/`.
5. **Textos:** abre `contenido.js` con cualquier editor (por ejemplo, Visual Studio Code o el Bloc de notas) y cambia lo que está entre comillas. Usa `\n\n` para separar párrafos.
6. **La carta del Cuarto Secreto:** está en `salas/sala-8-cuarto-secreto/contenido.js`. También puedes probar cambios con el botón «Editar carta» dentro de la sala y luego copiarlos a ese archivo.

Después de cambiar algo, sube los archivos de nuevo a GitHub y la página se actualiza sola en uno o dos minutos.

## Verlo en tu computadora

Abre `index.html` en el navegador. (Si alguna función no carga, usa la extensión «Live Server» de Visual Studio Code.)

---

Hecho con todo el amor del mundo. Toda la música, texturas pixeladas e ilustraciones de ejemplo son originales y se generaron por código.
