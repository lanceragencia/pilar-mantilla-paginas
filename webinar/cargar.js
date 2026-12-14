/*
  Landing del webinar \u00b7 Lista Cero \u00b7 Pilar Mantilla
  Carga la p\u00e1gina desde GitHub dentro de la p\u00e1gina de GoHighLevel (sin iframe, para que el p\u00edxel vea los clics).

  En GHL va un solo elemento "C\u00f3digo personalizado" con lo que est\u00e1 en README.md
  (carga este archivo con ?v=hora para que cada cambio se vea de inmediato).

  Si GitHub fallara, se queda visible el bot\u00f3n de respaldo del div.
*/
(function () {
  /* ======== CONFIG: cambia aquí y se aplica en toda la página ======== */
  var CONFIG = {
    // Grupo de WhatsApp de la Lista Cero
    LISTA_CERO_URL: 'https://chat.whatsapp.com/D6Rj4zVjXDG5rR0eRfb199?mode=gi_t',
    // Link MP4 de la multimedia de GHL (o un link de YouTube mientras tanto). Vacío = recuadro de espera.
    VIDEO_URL: 'https://files.leadconnectorhq.com/file/6b1f91f691afa8343543504b/webinar-invierte-en-pamplona-retocado-final.mp4',
    // Imagen de portada del video antes de darle play (opcional).
    VIDEO_POSTER: '',
    // Foto de Pilar para "Soy Pilar" (opcional; sin foto la sección se centra).
    FOTO_PILAR: '',
    // Testimonios con permiso: { foto: 'url', frase: 'texto literal del video', nombre: 'Nombre · Proyecto' }
    TESTIMONIOS: [],
    // El botón a la Lista Cero aparece cuando la persona llega a este punto del video.
    // Segundos desde el inicio (ej. 510 = 8:30, cuando Pilar hace el llamado). null = 20 segundos antes del final.
    BOTON_DESDE_SEG: null,
    // true = los botones se esconden hasta ese punto (solo con el MP4).
    BLOQUEAR_HASTA_FINAL: false,
    // true = al pausar sale un aviso para que reanude la clase.
    AVISO_PAUSA: true,
    // true = no se puede adelantar más allá de lo que ya vio (sí puede devolverse).
    NO_ADELANTAR: true,
    // Eventos del píxel de Meta (el píxel se instala en GHL, no aquí)
    EVENTO_CLIC: 'ClicListaCero',
    EVENTO_PLAY: 'PlayWebinar',
    EVENTO_AVANCE: { 50: 'Webinar50', 90: 'Webinar90' },
    EVENTO_DESBLOQUEO: 'BotonListaCero'
  };
  /* =================================================================== */

  var SCRIPT = document.currentScript;
  var BASE = (function () {
    var s = SCRIPT && SCRIPT.src;
    return s ? s.replace(/cargar\.js.*$/, '') : 'https://lanceragencia.github.io/pilar-mantilla-paginas/webinar/';
  })();

  function px(nombre) { try { if (window.fbq) window.fbq('trackCustom', nombre); } catch (e) {} }

  function fuentes() {
    if (document.getElementById('pmw-fuentes')) return;
    var l = document.createElement('link');
    l.id = 'pmw-fuentes'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap';
    document.head.appendChild(l);
  }

  function contenedor() {
    // si el código quedó pegado dos veces en GHL, se usa el primero y se esconden los demás
    var todos = document.querySelectorAll('[id="pm-webinar"]');
    for (var i = 1; i < todos.length; i++) { var w = todos[i].closest('.c-custom-code') || todos[i]; w.style.display = 'none'; }
    var c = todos[0];
    if (!c) { c = document.createElement('div'); c.id = 'pm-webinar'; if (SCRIPT && SCRIPT.parentNode) SCRIPT.parentNode.insertBefore(c, SCRIPT); else document.body.appendChild(c); }
    return c;
  }

  function linkListaCero() {
    var u = CONFIG.LISTA_CERO_URL;
    try {
      var url = new URL(u), q = new URLSearchParams(location.search);
      if (/whatsapp\.com$|wa\.me$/.test(url.hostname)) return u; // a WhatsApp no se le pasan UTM
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(function (k) {
        if (q.get(k) && !url.searchParams.get(k)) url.searchParams.set(k, q.get(k));
      });
      if (!url.searchParams.get('utm_source')) url.searchParams.set('utm_source', 'landing-webinar');
      u = url.toString();
    } catch (e) {}
    return u;
  }

  function youtubeId(u) {
    var m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : null;
  }

  var CLAVE = 'pmw_webinar_';
  function guardar(k, v) { try { localStorage.setItem(CLAVE + k, v); } catch (e) {} }
  function leer(k) { try { return localStorage.getItem(CLAVE + k); } catch (e) { return null; } }

  function desbloquear(raiz, animar) {
    if (!raiz.classList.contains('bloqueado')) return;
    raiz.classList.remove('bloqueado');
    guardar('listo', '1');
    if (animar) {
      raiz.querySelectorAll('.cta-bloque').forEach(function (b) { b.classList.add('aparece'); });
      px(CONFIG.EVENTO_DESBLOQUEO);
    }
  }

  function montarVideo(raiz) {
    var caja = raiz.querySelector('[data-pm="video"]');
    if (!caja || !CONFIG.VIDEO_URL) return;
    var yt = youtubeId(CONFIG.VIDEO_URL);
    if (yt) {
      caja.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + yt + '?rel=0&modestbranding=1&playsinline=1" title="Clase gratuita de Pilar Mantilla" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>';
      return;
    }
    var v = document.createElement('video');
    v.controls = true; v.playsInline = true; v.preload = 'metadata';
    v.setAttribute('playsinline', ''); v.setAttribute('controlsList', 'nodownload noplaybackrate');
    v.disablePictureInPicture = true;
    if (CONFIG.VIDEO_POSTER) v.poster = CONFIG.VIDEO_POSTER;
    v.src = CONFIG.VIDEO_URL + (CONFIG.VIDEO_URL.indexOf('#') < 0 && !CONFIG.VIDEO_POSTER ? '#t=0.5' : '');

    // Pantalla final sobre el video, con el botón
    var fin = document.createElement('div');
    fin.className = 'fin';
    fin.innerHTML = '<p>Ya viste la clase. Ahora da el siguiente paso.</p>' +
      '<a class="btn" data-pm="cta" href="#">Quiero entrar a la Lista Cero</a>' +
      '<button type="button" class="otra">Ver de nuevo</button>';
    fin.querySelector('.otra').addEventListener('click', function () { fin.classList.remove('ver'); v.currentTime = 0; v.play(); });

    // Aviso al pausar
    var pausa = document.createElement('div');
    pausa.className = 'fin pausa';
    pausa.innerHTML = '<span class="alerta">Atenci\u00f3n</span>' +
      '<p>Esta oportunidad puede desaparecer si cierras esta p\u00e1gina.</p>' +
      '<button type="button" class="btn">Reanudar la clase</button>';
    pausa.querySelector('button').addEventListener('click', function () { pausa.classList.remove('ver'); v.play(); });

    // Hasta dónde ha visto (se recuerda si vuelve a entrar)
    var maxVisto = parseFloat(leer('visto')) || 0, ultimoGuardado = 0;
    if (CONFIG.BLOQUEAR_HASTA_FINAL && leer('listo') !== '1') raiz.classList.add('bloqueado');

    function puntoBoton() {
      if (CONFIG.BOTON_DESDE_SEG != null) return CONFIG.BOTON_DESDE_SEG;
      return v.duration ? Math.max(0, v.duration - 20) : Infinity;
    }

    var jugo = false, hitos = {}, corrigiendo = false;
    v.addEventListener('pause', function () {
      if (!CONFIG.AVISO_PAUSA || v.ended || v.seeking || v.currentTime < 1 || (v.duration && v.duration - v.currentTime < 1)) return;
      pausa.classList.add('ver');
    });
    v.addEventListener('play', function () { pausa.classList.remove('ver'); fin.classList.remove('ver'); if (!jugo) { jugo = true; px(CONFIG.EVENTO_PLAY); } });
    v.addEventListener('timeupdate', function () {
      if (!v.duration) return;
      if (!v.seeking && v.currentTime <= maxVisto + 2) maxVisto = Math.max(maxVisto, v.currentTime);
      if (maxVisto - ultimoGuardado > 5) { ultimoGuardado = maxVisto; guardar('visto', maxVisto.toFixed(1)); }
      if (v.currentTime >= puntoBoton()) desbloquear(raiz, true);
      var p = v.currentTime / v.duration * 100;
      Object.keys(CONFIG.EVENTO_AVANCE).forEach(function (k) {
        if (p >= +k && !hitos[k]) { hitos[k] = true; px(CONFIG.EVENTO_AVANCE[k]); }
      });
    });
    if (CONFIG.NO_ADELANTAR) {
      v.addEventListener('seeking', function () {
        if (corrigiendo) { corrigiendo = false; return; }
        if (v.currentTime > maxVisto + 1) { corrigiendo = true; v.currentTime = maxVisto; }
      });
    }
    v.addEventListener('ended', function () { pausa.classList.remove('ver'); desbloquear(raiz, true); fin.classList.add('ver'); });

    caja.innerHTML = ''; caja.appendChild(v); caja.appendChild(fin); caja.appendChild(pausa);
  }

  function montarTestimonios(raiz) {
    var t = raiz.querySelector('[data-pm="testimonios"]');
    if (!t || !CONFIG.TESTIMONIOS.length) return;
    t.innerHTML = CONFIG.TESTIMONIOS.map(function (x) {
      var e = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      return '<div class="testi">' + (x.foto ? '<img src="' + e(x.foto) + '" alt="' + e(x.nombre) + '" loading="lazy">' : '') +
        '<q>' + e(x.frase) + '</q><small>' + e(x.nombre) + '</small></div>';
    }).join('');
  }

  function montar(c, html) {
    c.innerHTML = html;
    var raiz = c.querySelector('#pmw') || c;
    montarVideo(raiz);
    var link = linkListaCero();
    raiz.querySelectorAll('[data-pm="cta"]').forEach(function (a) {
      a.href = link; a.target = '_top';
      a.addEventListener('click', function () { px(CONFIG.EVENTO_CLIC); });
    });
    montarTestimonios(raiz);
    if (CONFIG.FOTO_PILAR) {
      var b = raiz.querySelector('[data-pm="pilar"]'), img = raiz.querySelector('[data-pm="foto"]');
      if (b && img) { img.src = CONFIG.FOTO_PILAR; b.classList.remove('sinfoto'); }
    }
    // evita la barra horizontal por el ancho completo
    document.documentElement.style.overflowX = 'hidden';
    document.body.style.overflowX = 'hidden';
  }

  function iniciar() {
    fuentes();
    var c = contenedor();
    var respaldo = c.querySelector('a');
    if (respaldo) respaldo.href = linkListaCero();
    // siempre la última versión publicada
    fetch(BASE + 'contenido.html?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (html) { montar(c, html); })
      .catch(function () { /* se queda el bot\u00f3n de respaldo */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
