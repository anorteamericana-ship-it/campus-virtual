// R41 · ¿El nombre escrito es el de esa cédula? Lo usan el formulario de inscripción y la ficha de Ventas.
// Coincide si comparte al menos un nombre y un apellido con el padrón; no importan orden, tildes ni una letra cambiada.
(function () {
  'use strict';
  var PARTICULAS = { DE: 1, DEL: 1, LA: 1, LAS: 1, LOS: 1, Y: 1 };
  function palabras(v) {
    return String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]+/g, ' ').trim().split(' ')
      .filter(function (p) { return p.length > 1 && !PARTICULAS[p]; });
  }
  function distancia(a, b) {
    var fila = [], i, j, previa, x;
    for (j = 0; j <= b.length; j++) fila[j] = j;
    for (i = 1; i <= a.length; i++) {
      previa = fila[0]; fila[0] = i;
      for (j = 1; j <= b.length; j++) { x = fila[j]; fila[j] = Math.min(fila[j] + 1, fila[j - 1] + 1, previa + (a[i - 1] === b[j - 1] ? 0 : 1)); previa = x; }
    }
    return fila[b.length];
  }
  function parecida(a, b) {
    if (a === b) return true;
    var n = Math.min(a.length, b.length);
    return n >= 4 && distancia(a, b) <= (n >= 8 ? 2 : 1);
  }
  // padron: respuesta de buscarEnPadron. Sin dato del padrón no hay nada que comparar: devuelve true.
  window.nombrePadronCoincide = function (escrito, padron) {
    if (!padron || !padron.nombre) return true;
    var e = palabras(escrito), pila = palabras(padron.nombre_pila), ape = palabras(padron.apellidos);
    if (!pila.length || !ape.length) {
      return e.filter(function (x) { return palabras(padron.nombre).some(function (y) { return parecida(x, y); }); }).length >= 2;
    }
    return e.some(function (x, i) {
      return pila.some(function (y) { return parecida(x, y); }) &&
        e.some(function (z, k) { return k !== i && ape.some(function (y) { return parecida(z, y); }); });
    });
  };
})();
