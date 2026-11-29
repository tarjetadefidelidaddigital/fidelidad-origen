/* Generación de QRs (qrcodejs, servido desde js/vendor). */
(function (global) {
  'use strict';

  function dibujar(elemento, texto, tamano) {
    if (!elemento) throw new Error('No existe el contenedor del QR.');
    if (!global.QRCode) throw new Error('No se cargó qrcodejs. Comprueba js/vendor/qrcode.min.js');
    elemento.innerHTML = '';
    const size = Number(tamano) || 240;
    new global.QRCode(elemento, {
      text: texto,
      width: size,
      height: size,
      colorDark: '#111827',
      colorLight: '#ffffff',
      correctLevel: global.QRCode.CorrectLevel.M
    });
  }

  // QR 1 del mostrador: el cliente lo escanea una sola vez, con internet.
  function urlInstalar() {
    return Util.urlDe('cliente.html');
  }

  // QR 2 del mostrador: el cliente se pone él solo el sello del periodo.
  // CONFIANZA: este móvil no puede comprobar la compra.
  function codigoSelloDiario(config) {
    return JSON.stringify({
      t: 'sello-diario',
      v: 2,
      id: config.negocio_id,
      negocio: config.nombre_negocio,
      premio: config.premio,
      cada: Math.max(1, Math.min(30, Number(config.sellos_para_premio) || 10)),
      frecuencia: config.frecuencia === 'semanal' ? 'semanal' : 'diario'
    });
  }

  // QR 3 del mostrador: el cliente reclama su premio; nadie recibe la reclamación.
  function codigoReclamarPremio(config) {
    return JSON.stringify({
      t: 'reclamar-premio',
      v: 1,
      id: config.negocio_id,
      negocio: config.nombre_negocio,
      premio: config.premio
    });
  }

  global.QRGen = {
    dibujar: dibujar,
    urlInstalar: urlInstalar,
    codigoSelloDiario: codigoSelloDiario,
    codigoReclamarPremio: codigoReclamarPremio
  };
})(window);
