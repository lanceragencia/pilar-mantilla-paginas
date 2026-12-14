# Páginas · Pilar Mantilla

Páginas de Pilar Mantilla publicadas con GitHub Pages. GoHighLevel carga cada página con un bloque de código (sin iframe), así que los cambios se hacen aquí y no en el constructor.

| Carpeta | Página |
|---|---|
| `webinar/` | Landing del webinar grabado de la Lista Cero. Links, video, foto y testimonios se cambian en `webinar/cargar.js` (bloque CONFIG); el texto y el diseño, en `webinar/contenido.html`. |

## Cómo va en GoHighLevel

En la página de GHL (con el dominio y el píxel), un solo elemento **Código personalizado** con:

```html
<div id="pm-webinar"><a href="https://www.pilarmantilla.co/listacero">Quiero entrar a la Lista Cero</a></div>
<script src="https://lanceragencia.github.io/pilar-mantilla-paginas/webinar/cargar.js"></script>
```

La sección y la fila de GHL van en "Full width", con padding 0 y fondo blanco. Si GitHub fallara, queda visible el botón de respaldo.

Eventos del píxel: `ClicListaCero` (clic en cualquier botón), `PlayWebinar`, `Webinar50` y `Webinar90` (solo con el MP4, no con YouTube).

Vista previa: https://lanceragencia.github.io/pilar-mantilla-paginas/webinar/
