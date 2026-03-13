/**
 * Solicita el nombre de un gladiador y repite hasta obtener uno válido.
 * @param {number} numero - Posición del gladiador (1 o 2).
 * @returns {string} Nombre no vacío del gladiador.
 */
function pedirNombre(numero) {
  let nombre = "";

  while (nombre.trim() === "") {
    const entrada = prompt(`Ingresa el nombre del Gladiador ${numero}:`);
    nombre = entrada !== null ? entrada : `Gladiador${numero}`;
  }

  return nombre.trim();
}

/**
 * Solicita los HP iniciales de un gladiador y valida que sea un entero positivo.
 * @param {string} nombre - Nombre del gladiador.
 * @returns {number} HP inicial válido.
 */
function pedirHpInicial(nombre) {
  let hp = NaN;

  while (isNaN(hp) || hp <= 0) {
    const entrada = prompt(`¿Cuántos HP tiene ${nombre}? (número entero positivo)`);
    hp = parseInt(entrada, 10);

    if (isNaN(hp) || hp <= 0) {
      alert("⚠️ Ingresa un número entero mayor que cero.");
    }
  }

  return hp;
}

/**
 * Solicita la fuerza del golpe y valida que esté entre 1 y 20.
 * @param {string} nombreAtacante - Nombre de quien ataca en este turno.
 * @returns {number} Fuerza válida entre 1 y 20.
 */
function pedirFuerzaGolpe(nombreAtacante) {
  let fuerza = NaN;

  while (isNaN(fuerza) || fuerza < 1 || fuerza > 20) {
    const entrada = prompt(`Director del Coliseo — ¿Con qué fuerza ataca ${nombreAtacante}? (1–20)`);
    fuerza = parseInt(entrada, 10);

    if (isNaN(fuerza) || fuerza < 1 || fuerza > 20) {
      alert("⚠️ El valor debe ser un entero entre 1 y 20.");
    }
  }

  return fuerza;
}

/* ── Capa de lógica ───────────────────────────────────────────── */

/**
 * Aplica las reglas de combate y devuelve los HP actualizados junto con la narrativa.
 * No modifica variables externas; opera solo con los valores recibidos.
 *
 * @param {number} fuerza         - Valor del golpe (1–20).
 * @param {string} nombreAtacante
 * @param {string} nombreDefensor
 * @param {number} hpAtacante
 * @param {number} hpDefensor
 * @returns {{ nuevoHpAtacante: number, nuevoHpDefensor: number, narrativa: string }}
 */
function resolverAtaque(fuerza, nombreAtacante, nombreDefensor, hpAtacante, hpDefensor) {
  if (fuerza === 1) {
    const nuevoHpAtacante = hpAtacante - 5;
    const narrativa =
      `💥 ¡FALLO CRÍTICO! ${nombreAtacante} se tropezó y no hizo daño. ` +
      `Pierde 5 HP propios. ${nombreAtacante} HP restante: ${nuevoHpAtacante}.`;

    return { nuevoHpAtacante, nuevoHpDefensor: hpDefensor, narrativa };
  }

  if (fuerza === 20) {
    const nuevoHpDefensor = hpDefensor - 40;
    const narrativa =
      `⚡ ¡GOLPE CRÍTICO! ${nombreAtacante} atacó con fuerza 20 (daño ×2 = 40). ` +
      `A ${nombreDefensor} le quedan ${nuevoHpDefensor} puntos de vida.`;

    return { nuevoHpAtacante: hpAtacante, nuevoHpDefensor, narrativa };
  }

  // Golpe normal (2–19)
  const nuevoHpDefensor = hpDefensor - fuerza;
  const narrativa =
    `⚔️  ${nombreAtacante} atacó con fuerza ${fuerza}. ` +
    `A ${nombreDefensor} le quedan ${nuevoHpDefensor} puntos de vida.`;

  return { nuevoHpAtacante: hpAtacante, nuevoHpDefensor, narrativa };
}

/**
 * Determina el nombre del campeón a partir de los HP finales.
 * @param {string} nombreG1
 * @param {number} hpG1
 * @param {string} nombreG2
 * @returns {string} Nombre del gladiador vencedor.
 */
function determinarCampeon(nombreG1, hpG1, nombreG2) {
  return hpG1 > 0 ? nombreG1 : nombreG2;
}

/* ── Capa de presentación ─────────────────────────────────────── */

/**
 * Imprime la cabecera del combate en consola.
 * @param {string} nombreG1
 * @param {number} hpG1
 * @param {string} nombreG2
 * @param {number} hpG2
 */
function imprimirCabecera(nombreG1, hpG1, nombreG2, hpG2) {
  console.log("═══════════════════════════════════════════════════");
  console.log("          ⚔️  BIENVENIDO AL COLISEO  ⚔️");
  console.log("═══════════════════════════════════════════════════");
  console.log(`🏟️  ${nombreG1} (${hpG1} HP)  vs  ${nombreG2} (${hpG2} HP)`);
  console.log("───────────────────────────────────────────────────\n");
}

/**
 * Imprime el resultado final del combate.
 * @param {string} campeon
 * @param {string} derrotado
 * @param {number} totalTurnos
 */
function imprimirResultadoFinal(campeon, derrotado, totalTurnos) {
  console.log("\n═══════════════════════════════════════════════════");
  console.log(`🏆  ¡${campeon.toUpperCase()} ES EL GRAN CAMPEÓN!`);
  console.log(`💀  ${derrotado} ha caído en la arena.`);
  console.log(`⏱️  La masacre duró ${totalTurnos} turno(s).`);
  console.log("═══════════════════════════════════════════════════");

  alert(
    `🏆 ¡${campeon} es el Gran Campeón del Coliseo!\n` +
    `💀 ${derrotado} fue derrotado.\n` +
    `⏱️  Duración: ${totalTurnos} turno(s).\n\n` +
    `Revisa la Consola (F12) para la narrativa completa.`
  );
}

/* ── Punto de entrada ─────────────────────────────────────────── */

/**
 * Orquesta el flujo completo: registro → combate por turnos → anuncio.
 */
function iniciarColiseo() {
  const nombreG1 = pedirNombre(1);
  let hpG1 = pedirHpInicial(nombreG1);

  const nombreG2 = pedirNombre(2);
  let hpG2 = pedirHpInicial(nombreG2);

  imprimirCabecera(nombreG1, hpG1, nombreG2, hpG2);

  let turno = 0;

  while (hpG1 > 0 && hpG2 > 0) {
    turno++;

    const esTurnoDeG1  = turno % 2 !== 0;
    const nombreAtacante = esTurnoDeG1 ? nombreG1 : nombreG2;
    const nombreDefensor = esTurnoDeG1 ? nombreG2 : nombreG1;
    const hpAtacante     = esTurnoDeG1 ? hpG1 : hpG2;
    const hpDefensor     = esTurnoDeG1 ? hpG2 : hpG1;

    console.log(`TURNO ${turno} — Ataca: ${nombreAtacante}`);

    const fuerza    = pedirFuerzaGolpe(nombreAtacante);
    const resultado = resolverAtaque(fuerza, nombreAtacante, nombreDefensor, hpAtacante, hpDefensor);

    if (esTurnoDeG1) {
      hpG1 = resultado.nuevoHpAtacante;
      hpG2 = resultado.nuevoHpDefensor;
    } else {
      hpG2 = resultado.nuevoHpAtacante;
      hpG1 = resultado.nuevoHpDefensor;
    }

    console.log(resultado.narrativa);
    console.log(`  HP → ${nombreG1}: ${hpG1}  |  ${nombreG2}: ${hpG2}`);
    console.log("───────────────────────────────────────────────────\n");
  }

  const campeon   = determinarCampeon(nombreG1, hpG1, nombreG2);
  const derrotado = campeon === nombreG1 ? nombreG2 : nombreG1;

  imprimirResultadoFinal(campeon, derrotado, turno);
}

// Arranque
iniciarColiseo();
