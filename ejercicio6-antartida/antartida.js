

/**
 * Indica si la cadena ingresada es la señal de cierre del operador.
 * @param {string} entrada - Texto tal como lo devuelve prompt().
 * @returns {boolean}
 */
function esSeñalDeFin(entrada) {
  return entrada === null || entrada.trim().toUpperCase() === "FIN";
}

/**
 * Convierte una cadena a número flotante aceptando coma o punto decimal.
 * @param {string} texto
 * @returns {number} Valor parseado (puede ser NaN si el texto no es numérico).
 */
function parsearTemperatura(texto) {
  return parseFloat(texto.trim().replace(",", "."));
}

/**
 * Solicita temperaturas al operador hasta recibir "FIN".
 * Rechaza entradas no numéricas mostrando un aviso.
 * @returns {number[]} Arreglo con todas las lecturas válidas.
 */
function capturarTemperaturas() {
  const lecturas = [];

  while (true) {
    const entrada = prompt(
      `Base Aurora — Lectura #${lecturas.length + 1}\n` +
      `Ingresa temperatura en °C (o escribe FIN para terminar):`
    );

    if (esSeñalDeFin(entrada)) break;

    const temperatura = parsearTemperatura(entrada);

    if (isNaN(temperatura)) {
      alert(`⚠️ "${entrada}" no es un número válido. Intenta de nuevo.`);
      continue;
    }

    lecturas.push(temperatura);
    console.log(`📡 Lectura #${lecturas.length} registrada: ${temperatura}°C`);
  }

  return lecturas;
}

/* ── Capa de análisis ─────────────────────────────────────────── */

/**
 * Recorre el arreglo y devuelve el valor más alto.
 * @param {number[]} lecturas
 * @returns {number}
 */
function calcularMaxima(lecturas) {
  let maxima = lecturas[0];

  for (let i = 1; i < lecturas.length; i++) {
    if (lecturas[i] > maxima) {
      maxima = lecturas[i];
    }
  }

  return maxima;
}

/**
 * Recorre el arreglo y devuelve el valor más bajo.
 * @param {number[]} lecturas
 * @returns {number}
 */
function calcularMinima(lecturas) {
  let minima = lecturas[0];

  for (let i = 1; i < lecturas.length; i++) {
    if (lecturas[i] < minima) {
      minima = lecturas[i];
    }
  }

  return minima;
}

/**
 * Calcula el promedio aritmético del arreglo.
 * @param {number[]} lecturas
 * @returns {number}
 */
function calcularPromedio(lecturas) {
  let suma = 0;

  for (let i = 0; i < lecturas.length; i++) {
    suma += lecturas[i];
  }

  return suma / lecturas.length;
}

/**
 * Evalúa si el promedio activa el protocolo de emergencia por congelamiento.
 * @param {number} promedio
 * @returns {boolean}
 */
function requiereAlertaDeEmergencia(promedio) {
  return promedio < -25;
}

/* ── Capa de presentación ─────────────────────────────────────── */

/**
 * Imprime el reporte final completo en la consola del navegador.
 * @param {number[]} lecturas
 * @param {number}   maxima
 * @param {number}   minima
 * @param {number}   promedio
 */
function imprimirReporte(lecturas, maxima, minima, promedio) {
  console.log("\n═══════════════════════════════════════════════════");
  console.log("    🧊 REPORTE FINAL — BASE AURORA / ANTÁRTIDA 🧊");
  console.log("═══════════════════════════════════════════════════");
  console.log(`📊 Total de lecturas : ${lecturas.length}`);
  console.log(`🔺 Temperatura máxima: ${maxima.toFixed(2)} °C`);
  console.log(`🔻 Temperatura mínima: ${minima.toFixed(2)} °C`);
  console.log(`📐 Promedio del día  : ${promedio.toFixed(2)} °C`);

  if (requiereAlertaDeEmergencia(promedio)) {
    console.log("\n⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️");
    console.log("CIERRE DE EMERGENCIA: CONGELAMIENTO DE TUBERÍAS INMINENTE");
    console.log("⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️  ⚠️");
  } else {
    console.log("\n✅ Condiciones dentro del rango operativo normal.");
  }

  console.log("═══════════════════════════════════════════════════\n");
}

/**
 * Construye el texto del alert de resumen.
 * @param {number} lecturas  - Cantidad de lecturas.
 * @param {number} maxima
 * @param {number} minima
 * @param {number} promedio
 * @returns {string}
 */
function construirResumenAlert(lecturas, maxima, minima, promedio) {
  const lineas = [
    "📊 REPORTE BASE AURORA",
    `Lecturas : ${lecturas}`,
    `Máxima   : ${maxima.toFixed(2)} °C`,
    `Mínima   : ${minima.toFixed(2)} °C`,
    `Promedio : ${promedio.toFixed(2)} °C`,
  ];

  if (requiereAlertaDeEmergencia(promedio)) {
    lineas.push("\nCIERRE DE EMERGENCIA: CONGELAMIENTO DE TUBERÍAS INMINENTE");
  } else {
    lineas.push("\n✅ Condiciones operativas normales.");
  }

  lineas.push("\nRevisa la Consola (F12) para el reporte completo.");
  return lineas.join("\n");
}

/* ── Punto de entrada ─────────────────────────────────────────── */

/**
 * Orquesta el flujo completo: captura → análisis → reporte.
 */
function iniciarEstacion() {
  console.log("═══════════════════════════════════════════════════");
  console.log("  🧊 SISTEMA DE MONITOREO — BASE AURORA, ANTÁRTIDA");
  console.log("═══════════════════════════════════════════════════\n");

  const lecturas = capturarTemperaturas();

  if (lecturas.length === 0) {
    console.log("ℹ️  No se registraron lecturas. Sesión finalizada sin reporte.");
    alert("No se registraron lecturas. El reporte no puede generarse.");
    return;
  }

  const maxima   = calcularMaxima(lecturas);
  const minima   = calcularMinima(lecturas);
  const promedio = calcularPromedio(lecturas);

  imprimirReporte(lecturas, maxima, minima, promedio);
  alert(construirResumenAlert(lecturas.length, maxima, minima, promedio));
}

// Arranque
iniciarEstacion();
