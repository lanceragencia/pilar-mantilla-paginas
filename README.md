# Páginas · Pilar Mantilla

Páginas de Pilar Mantilla publicadas con GitHub Pages. GoHighLevel carga cada página con un bloque de código (sin iframe), así que los cambios se hacen aquí y no en el constructor.

| Carpeta | Página |
|---|---|
| `recursos/` | Recursos de la Lista Cero. Una sola página de GHL (`/recursos-page`); cada recurso sale con `?r=constructora`, `?r=credito`, `?r=arriendo` o `?r=renta`. Para uno nuevo: `recursos/<nombre>.html` y sumarlo a `RECURSOS` en `recursos/cargar.js`. |
| `webinar/` | Landing del webinar grabado de la Lista Cero. Links, video, foto y testimonios se cambian en `webinar/cargar.js` (bloque CONFIG); el texto y el diseño, en `webinar/contenido.html`. |

## Cómo va en GoHighLevel

En la página de GHL (con el dominio y el píxel), un solo elemento **Código personalizado** con:

```html
<div id="pm-webinar"><a href="https://chat.whatsapp.com/D6Rj4zVjXDG5rR0eRfb199?mode=gi_t">Quiero entrar a la Lista Cero</a></div>
<script>
(function(){var s=document.createElement('script');s.src='https://lanceragencia.github.io/pilar-mantilla-paginas/webinar/cargar.js?v='+Date.now();document.getElementById('pm-webinar').insertAdjacentElement('afterend',s);})();
</script>
```

La sección y la fila de GHL van en "Full width", con padding 0 y fondo blanco. Si GitHub fallara, queda visible el botón de respaldo.

Eventos del píxel: `ClicListaCero` (clic en cualquier botón), `PlayWebinar`, `Webinar50`, `Webinar90` y `BotonListaCero` (se habilitó el botón). Solo con el MP4, no con YouTube.

Con el MP4, los botones aparecen al llegar a `BOTON_DESDE_SEG` (o 20 segundos antes del final) y el video no deja adelantar más allá de lo visto. Se apagan con `BLOQUEAR_HASTA_FINAL` y `NO_ADELANTAR` en `cargar.js`.

Vista previa: https://lanceragencia.github.io/pilar-mantilla-paginas/webinar/

## Recursos en GoHighLevel

Página `pilarmantilla.com/recursos-page` (links: `pilarmantilla.com/recursos-page?r=credito`, etc.), con el píxel, y un elemento de Código personalizado con:

```html
<div id="pm-recursos"></div>
<script>
(function(){var s=document.createElement('script');s.src='https://lanceragencia.github.io/pilar-mantilla-paginas/recursos/cargar.js?v='+Date.now();document.getElementById('pm-recursos').insertAdjacentElement('afterend',s);})();
</script>
```

Eventos del píxel (todos con el parámetro `recurso`): `VerRecurso`, `ClicOtroRecurso`, `UsoRecurso`, `UsoCalculadora`, `CompletoLista`, `ClicListaCero`, `ClicWebinar`.

Vista previa: https://lanceragencia.github.io/pilar-mantilla-paginas/recursos/?r=renta
