# Felialej

Página oficial estática, diseñada primero para teléfonos móviles y publicada con GitHub Pages. Usa HTML, CSS y JavaScript, sin proceso de compilación ni dependencias de ejecución.

## Vista previa

Abre `index.html` en el navegador o sirve esta carpeta con un servidor local. Por ejemplo: `python -m http.server 5500`, y visita `http://localhost:5500`.

## Contenido

- `index.html`: bienvenida, música, presentación, contacto y enlaces oficiales.
- `styles.css`: diseño adaptable y preferencias de movimiento reducido.
- `script.js`: nombre del encabezado según scroll, menú y reproductor bajo demanda.
- `assets/img/optimized/`: versiones WebP para la web; los originales se conservan en `assets/img/`.

El nombre pequeño del encabezado se oculta en la parte superior y aparece cuando hay desplazamiento. El menú permanece disponible. Spotify se carga solamente al pulsar «Abrir reproductor»; la reproducción depende del servicio y del navegador. Los enlaces a plataformas siguen disponibles sin JavaScript.

Al abrir, recargar o volver a la página, la vista comienza arriba. Los fragmentos de entrada como `#musica` se retiran conservando los parámetros del enlace. La navegación entre secciones durante la visita y la posición al cerrar el selector siguen funcionando.

«Escucha aquí», tanto en el inicio como en el menú, abre un selector de Spotify, Apple Music, YouTube y Deezer con el fondo difuminado. Cada opción abre el perfil oficial en otra pestaña. Se cierra con la X, Escape o tocando fuera, y devuelve el foco y la posición de la página. Sin JavaScript o sin soporte de diálogo, el enlace sigue llevando a la sección de música.

La imagen de Origen usa el material existente del proyecto. La sección «Detrás de todo» contiene la biografía en tres párrafos y el retrato original en blanco y negro, con bordes fundidos con el fondo. En celular el texto aparece encima del retrato; desde 960px se distribuyen en dos columnas, con el texto a la izquierda y la imagen y el contacto a la derecha. El botón de contacto abre el Instagram oficial; puede cambiarse cuando se defina un correo para colaboraciones.

## Tipografía de la marca

El nombre de artista del inicio, encabezado y pie usa Flood Std Regular, peso 400, mediante el proyecto Adobe Fonts «Felialej - Flood» (kit `apq6ltm`). La hoja de estilos autorizada es https://use.typekit.net/apq6ltm.css. Dominios configurados: `localhost`, `127.0.0.1` y `felialej.github.io`. Si cambia el dominio del sitio, actualizar el proyecto de Adobe Fonts.

Los títulos usan Acumin Pro Regular, peso 400, mediante el proyecto Adobe Fonts «Felialej - Acumin» (kit `qyp1foj`), conectado con https://use.typekit.net/qyp1foj.css y los mismos dominios del proyecto de Flood. Los textos generales y botones mantienen Arial. La fuente de marca se carga desde Adobe; no se incluyen archivos de muestra como fuentes de producción.

La biografía usa la misma tipografía del texto general de la página (Arial/Helvetica/sans-serif), en peso normal 400 y sin cursiva. Su tamaño es de 18px en móvil y 20px desde 960px, con interlineado 1.65.
