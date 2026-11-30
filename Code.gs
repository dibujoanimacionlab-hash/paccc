/**
 * Guía de recorrido · Operador IA Intensivo 2026
 * Script para la Google Sheet que guarda el progreso de cada estudiante.
 *
 * Pestañas que usa (las crea la función configurar()):
 *   - "Codigos":  columna A con los códigos válidos (uno por fila, desde la fila 2).
 *   - "Progreso": una fila por estudiante con su avance por clase.
 */

const CLASES = ['6.1','6.2','6.3','6.4','7.1','7.2','7.3','7.4','8.1','8.2','8.3','8.4'];
const PASOS  = ['pretest','aprende','conversa','crea','comparte','postest'];
const CODIGOS_INICIALES = ['INT-HNFQ','INT-J34V','INT-M66G','INT-GHEX','INT-RZXT','INT-DD33'];

/** Ejecutar UNA sola vez desde el editor: crea las pestañas y carga los códigos. */
function configurar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let cod = ss.getSheetByName('Codigos') || ss.insertSheet('Codigos');
  cod.clear();
  cod.getRange(1, 1).setValue('Código').setFontWeight('bold');
  cod.getRange(2, 1, CODIGOS_INICIALES.length, 1).setValues(CODIGOS_INICIALES.map(c => [c]));

  let pro = ss.getSheetByName('Progreso') || ss.insertSheet('Progreso');
  pro.clear();
  const encabezado = ['Código', 'Última actualización', 'Avance %', 'Pasos hechos']
    .concat(CLASES.map(c => 'Clase ' + c))
    .concat(['Datos (no editar)']);
  pro.getRange(1, 1, 1, encabezado.length).setValues([encabezado]).setFontWeight('bold');
  pro.setFrozenRows(1);
  pro.setFrozenColumns(1);
}

function doPost(e) {
  let p = {};
  try { p = JSON.parse(e.postData.contents); } catch (err) {}
  return responder(p);
}

function doGet(e) {
  return salida({ ok: true, mensaje: 'Script funcionando' });
}

function responder(p) {
  const codigo = String(p.code || '').trim().toUpperCase();
  if (!codigoValido(codigo)) return salida({ ok: false, error: 'codigo' });

  if (p.action === 'save') {
    guardar(codigo, p.progress || {});
    return salida({ ok: true });
  }
  return salida({ ok: true, progress: cargar(codigo) });
}

function codigoValido(codigo) {
  if (!codigo) return false;
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Codigos');
  const ultima = hoja.getLastRow();
  if (ultima < 2) return false;
  const lista = hoja.getRange(2, 1, ultima - 1, 1).getValues()
    .map(f => String(f[0]).trim().toUpperCase());
  return lista.indexOf(codigo) !== -1;
}

function filaDe(hoja, codigo) {
  const ultima = hoja.getLastRow();
  if (ultima < 2) return -1;
  const codigos = hoja.getRange(2, 1, ultima - 1, 1).getValues();
  for (let i = 0; i < codigos.length; i++) {
    if (String(codigos[i][0]).toUpperCase() === codigo) return i + 2;
  }
  return -1;
}

function cargar(codigo) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Progreso');
  const fila = filaDe(hoja, codigo);
  if (fila === -1) return { updated: 0, classes: {} };
  const datos = hoja.getRange(fila, 5 + CLASES.length).getValue();
  try { return JSON.parse(datos); } catch (err) { return { updated: 0, classes: {} }; }
}

function guardar(codigo, progreso) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Progreso');
    const clases = progreso.classes || {};
    let total = 0;
    const porClase = CLASES.map(id => {
      const pasos = (clases[id] && clases[id].steps) || {};
      const n = PASOS.filter(p => pasos[p]).length;
      total += n;
      return n === PASOS.length ? '✓ 6/6' : n + '/6';
    });
    const pct = Math.round(total / (CLASES.length * PASOS.length) * 100);
    const filaDatos = [codigo, new Date(), pct, total].concat(porClase).concat([JSON.stringify(progreso)]);

    let fila = filaDe(hoja, codigo);
    if (fila === -1) fila = hoja.getLastRow() + 1;
    hoja.getRange(fila, 1, 1, filaDatos.length).setValues([filaDatos]);
  } finally {
    lock.releaseLock();
  }
}

function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
