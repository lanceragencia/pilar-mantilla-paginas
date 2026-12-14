/*
  Landing del webinar · Lista Cero · Pilar Mantilla
  Carga la página desde GitHub dentro de la página de GoHighLevel (sin iframe, para que el píxel vea los clics).

  En GHL va un solo elemento "Código personalizado" con esto:
    <div id="pm-webinar"><a href="https://www.pilarmantilla.co/listacero">Quiero entrar a la Lista Cero</a></div>
    <script src="https://lanceragencia.github.io/pilar-mantilla-paginas/webinar/cargar.js"></script>

  Si GitHub fallara, se queda visible el botón de respaldo del div.
*/
(function () {
  /* ======== CONFIG: cambia aquí y se aplica en toda la página ======== */
  var CONFIG = {
    LISTA_CERO_URL: 'https://www.pilarmantilla.co/listacero',
    // Link MP4 de la multimedia de GHL (o un link de YouTube mientras tanto). Vacío = recuadro de espera.
    VIDEO_URL: 'https://files.leadconnectorhq.com/file/6b1f91f691afa8343543504b/webinar-invierte-en-pamplona-retocado-final.mp4',
    // Imagen de portada del video antes de darle play (opcional).
    VIDEO_POSTER: '',
    // Foto de Pilar para "Soy Pilar" (opcional; sin foto la sección se centra).
    FOTO_PILAR: '',
    // Testimonios con permiso: { foto: 'url', frase: 'texto literal del video', nombre: 'Nombre · Proyecto' }
    TESTIMONIOS: [],
    // Eventos del píxel de Meta (el píxel se instala en GHL, no aquí)
    EVENTO_CLIC: 'ClicListaCero',
    EVENTO_PLAY: 'PlayWebinar',
    EVENTO_AVANCE: { 50: 'Webinar50', 90: 'Webinar90' }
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
    var c = document.getElementById('pm-webinar');
    if (!c) { c = document.createElement('div'); c.id = 'pm-webinar'; if (SCRIPT && SCRIPT.parentNode) SCRIPT.parentNode.insertBefore(c, SCRIPT); else document.body.appendChild(c); }
    return c;
  }

  function linkListaCero() {
    var u = CONFIG.LISTA_CERO_URL;
    try {
      var url = new URL(u), q = new URLSearchParams(location.search);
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
    v.setAttribute('playsinline', ''); v.setAttribute('controlsList', 'nodownload');
    if (CONFIG.VIDEO_POSTER) v.poster = CONFIG.VIDEO_POSTER;
    v.src = CONFIG.VIDEO_URL + (CONFIG.VIDEO_URL.indexOf('#') < 0 && !CONFIG.VIDEO_POSTER ? '#t=0.5' : '');
    var jugo = false, hitos = {};
    v.addEventListener('play', function () { if (!jugo) { jugo = true; px(CONFIG.EVENTO_PLAY); } });
    v.addEventListener('timeupdate', function () {
      if (!v.duration) return;
      var p = v.currentTime / v.duration * 100;
      Object.keys(CONFIG.EVENTO_AVANCE).forEach(function (k) {
        if (p >= +k && !hitos[k]) { hitos[k] = true; px(CONFIG.EVENTO_AVANCE[k]); }
      });
    });
    caja.innerHTML = ''; caja.appendChild(v);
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
    var link = linkListaCero();
    raiz.querySelectorAll('[data-pm="cta"]').forEach(function (a) {
      a.href = link; a.target = '_top';
      a.addEventListener('click', function () { px(CONFIG.EVENTO_CLIC); });
    });
    montarVideo(raiz);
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
    // cambia cada 5 minutos para que los cambios se vean pronto sin perder la caché
    var v = Math.floor(Date.now() / 300000);
    fetch(BASE + 'contenido.html?v=' + v, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (html) { montar(c, html); })
      .catch(function () { /* se queda el botón de respaldo */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
