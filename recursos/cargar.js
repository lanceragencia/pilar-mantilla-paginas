/*
  Recursos de la Lista Cero \u00b7 Pilar Mantilla
  Una sola p\u00e1gina de GHL (pilarmantilla.com/recursos) muestra cualquier recurso seg\u00fan el link:
    /recursos?r=constructora \u00b7 ?r=credito \u00b7 ?r=arriendo \u00b7 ?r=renta
  Sin ?r muestra la lista de recursos. Para agregar uno nuevo: crear recursos/<nombre>.html y sumarlo a RECURSOS.
*/
(function () {
  /* ======== CONFIG ======== */
  var CONFIG = {
    LISTA_CERO_URL: 'https://chat.whatsapp.com/D6Rj4zVjXDG5rR0eRfb199?mode=gi_t',
    WEBINAR_URL: 'https://pilarmantilla.com/webinar-lista-cero-page',
    RECURSOS: {
      constructora: 'Las 6 preguntas antes de comprar sobre planos',
      credito: 'C\u00f3mo amarrar tu cr\u00e9dito desde la cuota inicial',
      arriendo: 'La cuenta de arriendo contra cuota',
      renta: 'La cuenta de renta de un apartaestudio en Pamplona'
    }
  };
  /* ======================== */

  var SCRIPT = document.currentScript;
  var BASE = (SCRIPT && SCRIPT.src) ? SCRIPT.src.replace(/cargar\.js.*$/, '') : 'https://lanceragencia.github.io/pilar-mantilla-paginas/recursos/';
  var recurso = '';

  function px(nombre, extra) {
    try {
      if (!window.fbq) return;
      var d = { recurso: recurso }; for (var k in (extra || {})) d[k] = extra[k];
      window.fbq('trackCustom', nombre, d);
    } catch (e) {}
  }
  var una = {}; function pxUnaVez(n, e) { if (una[n]) return; una[n] = 1; px(n, e); }

  function cop(n) { return Math.round(n || 0).toLocaleString('es-CO') + ' COP'; }
  function num(el) { return parseFloat(String(el && el.value || '').replace(/\./g, '').replace(/,/g, '.').replace(/[^\d.]/g, '')) || 0; }
  function formatear(el) {
    el.addEventListener('input', function () {
      if (el.getAttribute('inputmode') !== 'numeric') return;
      var d = el.value.replace(/\D/g, ''); el.value = d ? (+d).toLocaleString('es-CO') : '';
    });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---- widgets ---- */
  function checklist(w) {
    var items = [].slice.call(w.querySelectorAll('.chk')), total = items.length;
    var conteo = w.querySelector('[data-pm="conteo"]'), barra = w.querySelector('[data-pm="barra"]'), faltan = w.querySelector('[data-pm="faltan"]');
    function pintar() {
      var hechos = items.filter(function (i) { return i.classList.contains('on'); });
      conteo.textContent = 'Revisaste ' + hechos.length + ' de ' + total;
      barra.style.width = (hechos.length / total * 100) + '%';
      var f = items.filter(function (i) { return !i.classList.contains('on'); }).map(function (i) { return i.querySelector('b').textContent.replace(/^\d+\.\s*/, ''); });
      faltan.textContent = hechos.length === total ? 'Las verificaste todas. As\u00ed se compra sobre planos.' : (hechos.length ? 'Te faltan: ' + f.join(' \u00b7 ') : '');
      if (hechos.length === total) pxUnaVez('CompletoLista');
    }
    items.forEach(function (i) { i.addEventListener('click', function () { i.classList.toggle('on'); pxUnaVez('UsoRecurso'); pintar(); }); });
    pintar();
  }

  function perfil(raiz) {
    var botones = [].slice.call(raiz.querySelectorAll('[data-perfil]'));
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        botones.forEach(function (x) { x.classList.toggle('on', x === b); });
        [].forEach.call(raiz.querySelectorAll('[data-papeles]'), function (p) { p.classList.toggle('oculto', p.getAttribute('data-papeles') !== b.getAttribute('data-perfil')); });
        pxUnaVez('CompletoLista', { perfil: b.getAttribute('data-perfil') });
      });
    });
  }

  function arriendo(w) {
    var i = function (n) { return w.querySelector('[data-in="' + n + '"]'); }, o = function (n) { return w.querySelector('[data-out="' + n + '"]'); };
    ['arriendo', 'cuota', 'meses'].forEach(function (n) { formatear(i(n)); i(n).addEventListener('input', function () { pxUnaVez('UsoCalculadora'); calc(); }); });
    function calc() {
      var a = num(i('arriendo')), anos = [1, 5, 10], max = a * 120;
      o('total10').textContent = cop(a * 120);
      o('barras').innerHTML = anos.map(function (y) {
        var v = a * 12 * y, pct = max ? Math.max(18, v / max * 100) : 18;
        return '<div class="fila"><span>' + y + (y === 1 ? ' a\u00f1o' : ' a\u00f1os') + '</span><div class="b" style="width:' + pct + '%">' + cop(v) + '</div></div>';
      }).join('');
      var c = num(i('cuota')), m = num(i('meses'));
      var vs = o('vs');
      if (c && m) { vs.classList.remove('oculto'); o('vsArriendo').textContent = cop(a); o('vsCuota').textContent = cop(c / m); }
      else vs.classList.add('oculto');
    }
    calc();
  }

  function capacidad(w) {
    var i = w.querySelector('[data-in="ingresos"]'), o = w.querySelector('[data-out="cuotaMax"]');
    formatear(i);
    function calc() { o.textContent = cop(num(i) * 0.4); }
    i.addEventListener('input', function () { pxUnaVez('UsoCalculadora'); calc(); });
    calc();
  }

  function masRecursos() {
    var otros = Object.keys(CONFIG.RECURSOS).filter(function (k) { return k !== recurso; });
    if (!otros.length) return '';
    return '<section class="sec"><div class="cont"><h2 style="text-align:center;font-size:clamp(24px,3.6vw,30px);margin-bottom:20px">Ver m\u00e1s recursos</h2><div class="pila indice">' +
      otros.map(function (k) { return '<a class="tarjeta" data-pm="otro" data-r="' + k + '" href="' + location.pathname + '?r=' + k + '"><b>' + esc(CONFIG.RECURSOS[k]) + '</b> <span style="color:var(--oro)">\u2192</span></a>'; }).join('') +
      '</div></div></section>';
  }

  function renta(w) {
    var i = function (n) { return w.querySelector('[data-in="' + n + '"]'); }, o = function (n) { return w.querySelector('[data-out="' + n + '"]'); };
    ['precio', 'arriendo', 'admin', 'vacios', 'mant', 'predial', 'comision'].forEach(function (n) { formatear(i(n)); i(n).addEventListener('input', function () { pxUnaVez('UsoCalculadora'); calc(); }); });
    function pct(x) { return (Math.round(x * 10) / 10).toLocaleString('es-CO') + ' %'; }
    function calc() {
      var p = num(i('precio')), a = num(i('arriendo')), anual = a * 12;
      var vacios = Math.min(12, num(i('vacios'))), ingreso = a * (12 - vacios);
      var gastos = num(i('admin')) * 12 + num(i('mant')) + num(i('predial')) + ingreso * num(i('comision')) / 100;
      var neta = ingreso - gastos;
      o('anual').textContent = cop(anual);
      o('bruta').textContent = p ? pct(anual / p * 100) : '\u2014';
      o('neta').textContent = cop(neta);
      o('netaPct').textContent = p ? pct(neta / p * 100) + ' sobre el precio, despu\u00e9s de gastos' : '';
    }
    calc();
  }

  /* ---- armado ---- */
  function bloqueFinal(frase, extra) {
    return '<section class="sec crema"><div class="cont lc">' +
      '<h2>Lista Cero</h2><p class="frase">' + esc(frase) + '</p>' +
      '<a class="btn" data-pm="cta" href="' + esc(CONFIG.LISTA_CERO_URL) + '" target="_top">Quiero entrar a la Lista Cero</a>' +
      '<p class="nota" style="margin-top:12px">Gratis y sin compromiso de compra.</p></div></section>' + (extra || '') +
      '<footer class="pie">\u00bfQuieres ver la clase gratuita? <a href="' + esc(CONFIG.WEBINAR_URL) + '" target="_top" data-pm="webinar">M\u00edrala aqu\u00ed</a><br>\u00a9 Pilar Mantilla \u00b7 Pamplona, Norte de Santander</footer>';
  }

  function indice() {
    var base = location.pathname;
    return '<section class="hero"><div class="cont"><span class="etiqueta">Recursos gratuitos \u00b7 Pilar Mantilla</span><h1>Recursos para comprar sobre planos</h1></div></section>' +
      '<section class="sec"><div class="cont pila indice">' + Object.keys(CONFIG.RECURSOS).map(function (k) {
        return '<a class="tarjeta" href="' + base + '?r=' + k + '"><b>' + esc(CONFIG.RECURSOS[k]) + '</b></a>';
      }).join('') + '</div></section>';
  }

  function montar(c, css, html) {
    var raiz = document.createElement('div'); raiz.id = 'pmr';
    var st = document.createElement('style'); st.textContent = css;
    raiz.innerHTML = html;
    var datos = raiz.firstElementChild && raiz.firstElementChild.getAttribute('data-frase') ? raiz.firstElementChild : null;
    raiz.insertAdjacentHTML('beforeend', datos ? bloqueFinal(datos.getAttribute('data-frase'), masRecursos()) : '<footer class="pie">\u00a9 Pilar Mantilla \u00b7 Pamplona, Norte de Santander</footer>');
    c.innerHTML = ''; c.appendChild(st); c.appendChild(raiz);
    if (datos && datos.getAttribute('data-titulo')) document.title = datos.getAttribute('data-titulo') + ' \u00b7 Pilar Mantilla';
    [].forEach.call(raiz.querySelectorAll('[data-widget="checklist"]'), checklist);
    [].forEach.call(raiz.querySelectorAll('[data-widget="arriendo"]'), arriendo);
    [].forEach.call(raiz.querySelectorAll('[data-widget="renta"]'), renta);
    [].forEach.call(raiz.querySelectorAll('[data-widget="capacidad"]'), capacidad);
    [].forEach.call(raiz.querySelectorAll('[data-pm="otro"]'), function (a) { a.addEventListener('click', function () { px('ClicOtroRecurso', { destino: a.getAttribute('data-r') }); }); });
    if (raiz.querySelector('[data-widget="perfil"]')) perfil(raiz);
    [].forEach.call(raiz.querySelectorAll('[data-pm="cta"]'), function (a) { a.addEventListener('click', function () { px('ClicListaCero'); }); });
    [].forEach.call(raiz.querySelectorAll('[data-pm="webinar"]'), function (a) { a.addEventListener('click', function () { px('ClicWebinar'); }); });
    if (recurso) px('VerRecurso');
    document.documentElement.style.overflowX = 'hidden'; document.body.style.overflowX = 'hidden';
  }

  function iniciar() {
    if (!document.getElementById('pmr-fuentes')) {
      var l = document.createElement('link'); l.id = 'pmr-fuentes'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap';
      document.head.appendChild(l);
    }
    var todos = document.querySelectorAll('[id="pm-recursos"]');
    for (var k = 1; k < todos.length; k++) { var w = todos[k].closest('.c-custom-code') || todos[k]; w.style.display = 'none'; }
    var c = todos[0];
    if (!c) { c = document.createElement('div'); c.id = 'pm-recursos'; if (SCRIPT && SCRIPT.parentNode) SCRIPT.parentNode.insertBefore(c, SCRIPT); else document.body.appendChild(c); }
    recurso = (new URLSearchParams(location.search).get('r') || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (recurso && !CONFIG.RECURSOS[recurso]) recurso = '';
    var v = '?v=' + Date.now(), op = { cache: 'no-store' };
    var pCss = fetch(BASE + 'estilos.css' + v, op).then(function (r) { return r.text(); });
    var pHtml = recurso ? fetch(BASE + recurso + '.html' + v, op).then(function (r) { if (!r.ok) throw 0; return r.text(); }) : Promise.resolve(indice());
    Promise.all([pCss, pHtml]).then(function (x) { montar(c, x[0], x[1]); }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
