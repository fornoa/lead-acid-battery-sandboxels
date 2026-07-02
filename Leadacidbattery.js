// ============================================================
// MOD: Batteria al Piombo-Acido (Lead-Acid Battery)
// per Sandboxels (https://sandboxels.r74n.com)
//
// Come installare:
// 1. Apri Sandboxels
// 2. Clicca su "Mods" nella barra degli strumenti
// 3. Se hai caricato questo file su un URL pubblico (es. GitHub raw),
//    incolla l'URL completo e premi Invio
//    Altrimenti, copia questo file nella cartella /mods/ della tua
//    installazione locale di Sandboxels e digita il nome del file
//    (lead_acid_battery.js) nel Mod Manager
// 4. Ricarica la pagina
// ============================================================

(function () {

  // ------------------------------------------------------------
  // 1) SOLFATO DI PIOMBO
  // Sottoprodotto solido che si forma quando il Piombo reagisce
  // con l'Acido (come nella reazione reale di una batteria al
  // piombo-acido: Pb + H2SO4 -> PbSO4 + elettroni)
  // ------------------------------------------------------------
  elements.lead_sulfate = {
    name: "Solfato di Piombo",
    color: ["#d9d9d9", "#cfcfcf", "#e0e0e0"],
    behavior: behaviors.POWDER,
    category: "land",
    state: "solid",
    density: 6290,
    tempHigh: 1170,
    stateHigh: "molten_lead",
    conduct: 0.1
  };

  // ------------------------------------------------------------
  // 2) REAZIONE: Piombo + Acido -> Solfato di Piombo + Elettricità
  // Ogni volta che un pixel di Lead tocca un pixel di Acid, c'è
  // una probabilità che si trasformi in Solfato di Piombo e che
  // l'Acido produca un pixel di elettricità (elemento "electric"
  // già presente nel gioco base).
  // ------------------------------------------------------------
  if (!elements.lead.reactions) elements.lead.reactions = {};
  elements.lead.reactions["acid"] = {
    elem1: "lead_sulfate",
    elem2: "electric",
    chance: 0.05
  };

  // ------------------------------------------------------------
  // 3) ELEMENTO BATTERIA AL PIOMBO-ACIDO
  // Versione "pronta all'uso": un blocco singolo che si comporta
  // come la Battery originale del gioco (stessa logica interna di
  // generazione elettricità verso i conduttori collegati, come
  // Wire), ma con aspetto ed identità di una batteria al
  // piombo-acido. Utile se non vuoi costruire manualmente
  // l'elettrodo di Piombo + Acido ogni volta.
  // ------------------------------------------------------------
  if (elements.battery) {
    elements.battery_leadacid = Object.assign({}, elements.battery, {
      name: "Batteria Piombo-Acido",
      color: ["#3a3a3a", "#454545", "#2f2f2f"],
      category: "machines",
      tempHigh: 1456,
      stateHigh: "molten_steel",
      reactions: Object.assign({}, elements.battery.reactions, {
        "acid": { elem1: null, elem2: null, chance: 0 } // resistente all'acido esterno
      })
    });
  } else {
    console.warn("[lead_acid_battery.js] Elemento 'battery' non trovato: la versione a blocco singolo non è stata creata, ma la reazione Lead+Acid funziona comunque.");
  }

})();
