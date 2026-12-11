/* GDY-WEB-001 · Baterías Goodyear · comportamiento mínimo, sin dependencias */
(function () {
  'use strict';
  var NUMERO = '593987373373';
  var MENSAJES = {
    conductor: 'Hola, Sebastián. Quiero cotizar una batería Goodyear para mi vehículo.\nMarca: \nModelo: \nAño: \nCiudad: ',
    negocio: 'Hola, Sebastián. Tengo un negocio (lubricadora / tienda de baterías / distribución) y quiero información para distribuir Baterías Goodyear en mi zona.\nCiudad: '
  };
  function enlace(texto) { return 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texto); }

  // Enlaces de WhatsApp con mensaje precargado según el público
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var tipo = a.getAttribute('data-wa');
    if (MENSAJES[tipo]) a.href = enlace(MENSAJES[tipo]);
  });

  // Compositor de consulta
  var form = document.getElementById('form-consulta');
  var vista = document.getElementById('vista-mensaje');
  var enviar = document.getElementById('enviar-consulta');
  var burbuja = vista ? vista.parentNode : null;
  function armar() {
    var d = {};
    ['marca', 'modelo', 'anio', 'ciudad'].forEach(function (k) { d[k] = (form.elements[k].value || '').trim(); });
    var t = 'Hola, Sebastián. Quiero cotizar una batería Goodyear para mi vehículo.';
    var lineas = [];
    if (d.marca) lineas.push('Marca: ' + d.marca);
    if (d.modelo) lineas.push('Modelo: ' + d.modelo);
    if (d.anio) lineas.push('Año: ' + d.anio);
    if (d.ciudad) lineas.push('Ciudad: ' + d.ciudad);
    if (lineas.length) t += '\n' + lineas.join('\n');
    return t;
  }
  var temporizador;
  function actualizar() {
    var t = armar();
    vista.textContent = t;
    enviar.href = enlace(t);
    if (burbuja) {
      burbuja.classList.add('pulso');
      clearTimeout(temporizador);
      temporizador = setTimeout(function () { burbuja.classList.remove('pulso'); }, 180);
    }
  }
  if (form && vista && enviar) {
    form.addEventListener('input', actualizar);
    form.addEventListener('submit', function (e) { e.preventDefault(); window.open(enviar.href, '_blank', 'noopener'); });
    form.elements.anio.addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').slice(0, 4); });
    enviar.href = enlace(armar());
  }

  // Sombra de la cabecera al bajar
  var cab = document.getElementById('cabecera');
  function sombra() { if (cab) cab.classList.toggle('con-sombra', window.scrollY > 8); }
  window.addEventListener('scroll', sombra, { passive: true }); sombra();

  // Revelado al hacer scroll (visible por defecto si no hay IntersectionObserver)
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('en'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('en'); });
  }

  // Barra fija de WhatsApp en celular: aparece cuando el CTA del héroe sale de pantalla
  var barra = document.getElementById('barra');
  var cta = document.getElementById('cta-principal');
  if (barra && cta && 'IntersectionObserver' in window) {
    var boton = barra.querySelector('a');
    new IntersectionObserver(function (e) {
      var ver = !e[0].isIntersecting && e[0].boundingClientRect.top < 0;
      barra.classList.toggle('visible', ver);
      barra.setAttribute('aria-hidden', ver ? 'false' : 'true');
      boton.setAttribute('tabindex', ver ? '0' : '-1');
    }).observe(cta);
  }
})();
