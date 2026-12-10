// =========================================================
// PESQUEIROS: Filtros, Idioma e Renderização
// =========================================================

const SPOTS_STATE_KEY = "almanac-spots-state-v1";

const SPOTS_EN_EXACT = {
  // Tipos de água
  "Mar / praia": "Sea / beach",
  "Mar / barra": "Sea / inlet",
  Salobra: "Brackish / lagoon",
  "Doce / rio": "Freshwater / river",
  "Doce / lagoa": "Freshwater / lagoon",
  "Doce / albufeira": "Freshwater / reservoir",

  // Espécies
  Robalo: "Sea bass",
  "Sargo-legítimo": "White bream",
  Baila: "Spotted bass",
  Dourada: "Gilthead bream",
  Linguado: "Sole",
  Solha: "Flounder",
  Tainha: "Mullet",
  Choco: "Cuttlefish",
  "Besugo / Alcorraz": "Axillary seabream / Annular seabream",
  Cavala: "Chub mackerel",
  Carapau: "Horse mackerel",
  Faneca: "Pouting",
  Safio: "Conger eel",
  Corvina: "Meagre",
  Carpa: "Common carp",
  Achigã: "Largemouth bass",
  "Barbo-comum": "Iberian barbel",
  "Truta-fário": "Brown trout",
  "Escalo-do-norte": "Northern Iberian chub",

  // Épocas
  "Out-Dez e Mar-Abr": "Oct-Dec & Mar-Apr",
  "Mai-Nov": "May-Nov",
  "Out-Mar": "Oct-Mar",
  "Abr-Out": "Apr-Oct",
  "Mai-Out": "May-Oct",
  "Nov-Mar": "Nov-Mar",
  "Out-Abr": "Oct-Apr",
  "Set-Mar": "Sep-Mar",
  "Mai-Set": "May-Sep",
  "Mar-Jul": "Mar-Jul",
  "Abr-Set": "Apr-Sep",

  // Horários
  "Amanhecer / noite": "Dawn / night",
  "Fim da tarde / noite": "Late afternoon / night",
  "Manhã / fim da tarde": "Morning / late afternoon",
  "Amanhecer / entardecer": "Dawn / dusk",
  "Amanhecer / fim da tarde": "Dawn / late afternoon",
  "Durante o dia": "Daytime",
  "Durante o dia / fim da tarde": "Daytime / late afternoon",
  Noite: "Night",

  // Maré / corrente
  "Maré a subir ou mudança de maré": "Rising tide or tide turn",
  "Mar mexido, com espuma": "Choppy surf with whitewater",
  "Maré a subir": "Rising tide",
  "Corrente moderada": "Moderate current",
  "Maré a subir ou a descer": "Rising or falling tide",
  "Maré a subir ou a vazar": "Rising or ebbing tide",
  "Maré parada ou início de enchente": "Slack tide or early flood",
  "Maré a subir ou parada": "Rising or slack tide",
  "Maré parada ou corrente moderada": "Slack tide or moderate current",
  "Águas calmas / vegetação": "Calm water / weeds",
  "Junto a nenúfares e juncos": "Near water lilies and reeds",
  "Zonas de ligação aos rios": "River inlet channels",
  "Corrente suave a moderada": "Gentle to moderate current",
  "Águas calmas / remanso": "Calm water / backwater",
  "Corrente oxigenada": "Oxygenated fast current",
  "Águas paradas / enseadas": "Still water / coves",
  "Junto a estruturas e margens": "Near structures and banks",
  "Zonas de entrada de água": "Inlet streams",
  "Águas calmas / estruturas": "Calm water / structures",
  "Águas paradas / lentas": "Still / slow water",
  "Águas calmas / corrente fraca": "Calm water / weak current",
  "Junto a margens recortadas e árvores submersas":
    "Near indented banks and submerged trees",

  // Preferência
  "Natural / artificial": "Natural / artificial",
  Natural: "Natural",
  "Artificial / natural": "Artificial / natural",
  Artificial: "Artificial",

  // Hipóteses
  Boa: "Good",
  "Média a boa": "Moderate to good",
  Média: "Moderate",

  // Técnicas
  "Surfcasting ou spinning": "Surfcasting or spinning",
  "Pesca à bóia ou ao fundo": "Float or bottom fishing",
  Surfcasting: "Surfcasting",
  "Pesca ao fundo com chumbo": "Ledger / bottom fishing",
  "Spinning ou pesca ao fundo": "Spinning or bottom fishing",
  "Pesca à bóia": "Float fishing",
  "Eging / pesca ao fundo": "Eging / bottom fishing",
  "Spinning ou bóia de correr": "Spinning or sliding float",
  "Spinning / corrico ligeiro": "Spinning / light trolling",
  "Spinning ultraligeiro ou bóia": "Ultralight spinning or float",
  "Spinning ou surfcasting": "Spinning or surfcasting",
  "Surfcasting ou bóia": "Surfcasting or float",
  "Pesca ao fundo ou bóia": "Bottom or float fishing",
  "Spinning ligeiro": "Light spinning",
  "Bóia ligeira ou spinning": "Light float or spinning",

  // Avisos dos locais
  "Interdito com barra condicionada ou exercícios militares na carreira de tiro; proibido pescar no lado interior do canal balizado":
    "Closed when bar is restricted or during military firing-range drills; fishing prohibited inside the buoyed channel",
  "Verificar editais da Capitania de Aveiro para interdições temporárias por exercícios militares":
    "Check Aveiro Port Authority notices for temporary closures due to military exercises",
  "Molhe Sul interdito apenas com barra condicionada ou fechada; no areal adjacente da Praia do Farol é proibido pescar de 1 mai a 30 set e aos fins de semana e feriados no resto do ano":
    "South Jetty closed only when bar is restricted or closed; on the adjacent Praia do Farol beach fishing is banned May 1–Sep 30 and on weekends/holidays year-round",
  "Requer Licença Especial Diária na Concessão de Pesca do Rio Vouga":
    "Requires a Daily Special License for the Rio Vouga Fishing Concession",
  "Verificar sinalização local de lotes de pesca sem morte":
    "Check local signage for catch-and-release zones",
  "Requer Licença Especial Diária na ZPL de Ribeiradio-Ermida":
    "Requires a Daily Special License for the Ribeiradio-Ermida ZPL",
  "Verificar sinalização local de troços de pesca sem morte":
    "Check local signage for catch-and-release stretches",
  "Interdito quando a barra estiver condicionada ou fechada":
    "Closed when the harbor bar is restricted or closed",
  "Valas/pistas concessionadas adjacentes exigem Licença Especial":
    "Adjacent concession ditches/match stretches require a Special License",
  "Valas e pistas concessionadas exigem Licença Especial":
    "Concession ditches and match stretches require a Special License",
  "Requer Licença Especial Diária na Concessão de Penacova":
    "Requires a Daily Special License for the Penacova Fishing Concession",
};

const SPOTS_EN_PHRASES = [
  // Iscos e amostras
  [/\bminhoca-da-lama\b/gi, "lugworm"],
  [/\bminhoca da lama\b/gi, "lugworm"],
  [/\bminhoca de lama\b/gi, "lugworm"],
  [/\bminhocas da lama\b/gi, "lugworms"],
  [/\bminhoca-da-terra\b/gi, "earthworm"],
  [/\bminhoca da terra\b/gi, "earthworm"],
  [/\bminhoca de terra\b/gi, "earthworm"],
  [/\bminhocas da terra\b/gi, "earthworms"],
  [/\blarvas de mosca\b/gi, "maggots"],
  [/\blarva de mosca\b/gi, "maggot"],
  [/\bcamarão pequeno\b/gi, "small shrimp"],
  [/\bcamarão\b/gi, "shrimp"],
  [/\bcasulo\b/gi, "ragworm"],
  [/\bsardinha\b/gi, "sardine"],
  [/\bmexilhão\b/gi, "mussel"],
  [/\bcaranguejo\b/gi, "crab"],
  [/\bberbigão\b/gi, "cockle"],
  [/\bamêijoa\b/gi, "clam"],
  [/\blula\b/gi, "squid"],
  [/\bchoco\b/gi, "cuttlefish"],
  [/\bcavala\b/gi, "mackerel"],
  [/\bpão\b/gi, "bread"],
  [/\bmassa\b/gi, "paste"],
  [/\bmilho\b/gi, "sweetcorn"],
  [/\basticot\b/gi, "maggots"],
  [/\bgafanhoto\b/gi, "grasshopper"],
  [/\bvinil pesado\b/gi, "heavy soft plastic"],
  [/\bmicro-vinil\b/gi, "micro soft plastic"],
  [/\bvinil\b/gi, "soft plastic"],
  [/\bpalhaço \(toneira\)/gi, "squid jig"],
  [/\bpasseante\b/gi, "topwater"],
  [/\bpequena colher\b/gi, "small spoon"],
  [/\bcolher rotativa\b/gi, "spinner"],
  [/\bcolher\b/gi, "spoon"],
  [/\bpequeno minnow\b/gi, "small minnow"],

  // Movimentos
  [
    /Recolha lenta junto à rebentação e boca da barrinha/gi,
    "Slow retrieve along the surf break and inlet mouth",
  ],
  [/Recolha lenta junto à rebentação/gi, "Slow retrieve along the surf break"],
  [
    /Pescar nas zonas de espuma perto das pedras/gi,
    "Fish in whitewater zones near the rocks",
  ],
  [
    /Pescar nas zonas de espuma perto dos esporões/gi,
    "Fish in whitewater zones near the groynes",
  ],
  [
    /Pescar nas zonas de espuma e valas/gi,
    "Fish in whitewater zones and gullies",
  ],
  [/Pescar nas zonas de espuma/gi, "Fish in whitewater zones"],
  [/Pescar perto dos esporões e espuma/gi, "Fish near groynes and whitewater"],
  [/Pescar perto das pedras\/esporões/gi, "Fish near rocks/groynes"],
  [/Pescar junto às pedras da ponte/gi, "Fish near the bridge rocks"],
  [
    /Pescar junto às pedras e zonas de espuma/gi,
    "Fish near rocks and whitewater zones",
  ],
  [
    /Pescar junto ao fundo perto das pedras/gi,
    "Fish near the bottom close to rocks",
  ],
  [/Fundo, com pequenas pausas/gi, "Bottom fishing with short pauses"],
  [/Fundo, com pequenas deslocações/gi, "Bottom fishing with slow movements"],
  [
    /Junto ao substrato, com pequenas deslocações/gi,
    "Close to the bottom with slow movements",
  ],
  [/Isco parado no fundo do canal/gi, "Static bait on the channel bottom"],
  [/Isco parado no canal abrigado/gi, "Static bait in the sheltered channel"],
  [/Isco parado no canal/gi, "Static bait in the channel"],
  [/Isco parado no fundo/gi, "Static bait on the bottom"],
  [/Isco parado junto ao canal/gi, "Static bait along the channel"],
  [/Isco parado junto às margens/gi, "Static bait near the banks"],
  [/Isco parado nos poços fundos/gi, "Static bait in deep pools"],
  [
    /Isco grande parado nos fundões do canal/gi,
    "Large static bait in deep channel holes",
  ],
  [/Isco grande parado nos fundões/gi, "Large static bait in deep holes"],
  [
    /Isco grande e parado junto às pedras/gi,
    "Large static bait near the rocks",
  ],
  [/Isco pequeno junto ao fundo/gi, "Small bait close to the bottom"],
  [/Isco junto ao fundo nos remansos/gi, "Bait near the bottom in backwaters"],
  [/Isco junto ao fundo nos poços/gi, "Bait near the bottom in pools"],
  [/Isco junto ao fundo em remansos/gi, "Bait near the bottom in backwaters"],
  [/Manter o isco junto ao fundo/gi, "Keep bait close to the bottom"],
  [
    /Recolha lenta junto aos fundões e canais/gi,
    "Slow retrieve along deep holes and channels",
  ],
  [
    /Recolha lenta junto aos fundões e esporões/gi,
    "Slow retrieve along deep holes and groynes",
  ],
  [/Recolha lenta junto aos canais/gi, "Slow retrieve along the channels"],
  [
    /Recolha lenta junto às lajes e rebentação/gi,
    "Slow retrieve along rock ledges and surf break",
  ],
  [
    /Recolha lenta junto às lajes e fundões/gi,
    "Slow retrieve along rock ledges and deep holes",
  ],
  [/Recolha lenta junto às margens/gi, "Slow retrieve along the banks"],
  [/Recolha lenta junto às estruturas/gi, "Slow retrieve near structures"],
  [/Recolha lenta perto das estruturas/gi, "Slow retrieve close to structures"],
  [
    /Recolha lenta junto às pedras e corrente/gi,
    "Slow retrieve near rocks and current",
  ],
  [/Recolha lenta junto às pedras/gi, "Slow retrieve near the rocks"],
  [/Recolha lenta junto ao cais/gi, "Slow retrieve along the pier"],
  [/Recolha lenta junto ao canal/gi, "Slow retrieve along the channel"],
  [
    /Recolha lenta junto ao molhe e canais/gi,
    "Slow retrieve along the jetty and channels",
  ],
  [/Recolha lenta junto aos molhes/gi, "Slow retrieve along the jetties"],
  [
    /Recolha lenta junto aos esporões e canais/gi,
    "Slow retrieve along groynes and channels",
  ],
  [
    /Recolha lenta junto aos muros e barcos/gi,
    "Slow retrieve along walls and moored boats",
  ],
  [
    /Recolha lenta junto às muralhas e corrente/gi,
    "Slow retrieve along walls and current",
  ],
  [
    /Recolha lenta junto aos pilares e correntes/gi,
    "Slow retrieve near pilings and currents",
  ],
  [
    /Recolha lenta junto aos pilares e pontões/gi,
    "Slow retrieve near pilings and pontoons",
  ],
  [
    /Recolha lenta com pausas junto às margens/gi,
    "Slow retrieve with pauses near the banks",
  ],
  [
    /Recolha rápida à superfície \/ meia-água/gi,
    "Fast retrieve on surface / mid-water",
  ],
  [
    /Recolha com pequenos toques a meia-água/gi,
    "Retrieve with light twitches in mid-water",
  ],
  [/Engodar pouco e deixar derivar/gi, "Feed lightly and let bait drift"],
  [/Engodar ligeiramente junto às margens/gi, "Feed lightly near the banks"],
  [/Engodar ligeiramente e deixar pousar/gi, "Feed lightly and let settle"],
  [/Toques lentos junto ao fundo/gi, "Slow twitches near the bottom"],
  [
    /Toques curtos e pausas junto à vegetação/gi,
    "Short twitches and pauses near weeds",
  ],
  [
    /Toques curtos e pausas junto às margens/gi,
    "Short twitches and pauses near the banks",
  ],
  [
    /Toques curtos e pausas junto às estruturas/gi,
    "Short twitches and pauses near structures",
  ],
  [
    /Lançar a montante e recolher com a corrente/gi,
    "Cast upstream and retrieve with the current",
  ],
  [
    /Deriva natural à superfície \/ meia-água/gi,
    "Natural drift on surface / mid-water",
  ],

  // Notas legais entre parênteses
  [
    /\(22 cm solha-da-pedra \/ 27 cm solha-legítima\)/gi,
    "(22 cm flounder / 27 cm European plaice)",
  ],
  [
    /\(18 cm besugo \/ 14 cm alcorraz\)/gi,
    "(18 cm axillary seabream / 14 cm annular seabream)",
  ],
  [/\(defeso primaveril até 14 mai\)/gi, "(spring closed season until May 14)"],
  [/\(defeso a partir de ago\)/gi, "(closed season from Aug)"],
  [/\(proibida devolução em rio\)/gi, "(release prohibited in rivers)"],
];

function translateSpotField(text, lang) {
  if (lang !== "en" || !text || text === "-" || text === "—") return text;
  const trimmed = String(text).trim();
  if (SPOTS_EN_EXACT[trimmed]) return SPOTS_EN_EXACT[trimmed];

  let out = trimmed;
  for (const [pattern, replacement] of SPOTS_EN_PHRASES) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

function getDefaultMonthStr() {
  return String(new Date().getMonth());
}

function saveSpotsState() {
  try {
    const lang = typeof currentLang !== "undefined" ? currentLang : "pt";
    sessionStorage.setItem("almanac-lang", lang);
    const state = {
      lang,
      busca: els.busca ? els.busca.value : "",
      mes: els.mes ? els.mes.value : getDefaultMonthStr(),
      tipo: els.tipo ? els.tipo.value : "",
      peixe: els.peixe ? els.peixe.value : "",
      hip: els.hip ? els.hip.value : "",
    };
    sessionStorage.setItem(SPOTS_STATE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function loadSpotsState() {
  try {
    const raw = sessionStorage.getItem(SPOTS_STATE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

const savedSpotsState = loadSpotsState();
if (
  savedSpotsState &&
  savedSpotsState.lang &&
  typeof currentLang !== "undefined"
) {
  currentLang = savedSpotsState.lang;
}

const els = {
  busca: $("busca"),
  mes: $("mes"),
  tipo: $("tipo"),
  peixe: $("peixe"),
  hip: $("hip"),
  lista: $("lista"),
  contagem: $("contagem"),
};

function setTextIfExists(id, text) {
  const el = $(id);
  if (el && typeof text === "string") {
    el.textContent = text;
  }
}

function fill(select, values, first, keepValue, labelMapper) {
  if (!select) return;
  select.innerHTML =
    `<option value="">${first}</option>` +
    values
      .map((v) => {
        const label = typeof labelMapper === "function" ? labelMapper(v) : v;
        return `<option value="${v}">${label}</option>`;
      })
      .join("");
  if (keepValue && values.includes(keepValue)) select.value = keepValue;
}

const unique = (list, key) =>
  [...new Set(list.map((r) => r[key]))].sort((a, b) =>
    a.localeCompare(b, "pt"),
  );

function populateFilters(initial = false) {
  const t = I18N[currentLang];
  const lang = typeof currentLang !== "undefined" ? currentLang : "pt";
  const defaultMes = getDefaultMonthStr();

  const prevMes = initial
    ? savedSpotsState && typeof savedSpotsState.mes === "string"
      ? savedSpotsState.mes
      : defaultMes
    : els.mes.value;

  const prevTipo =
    initial && savedSpotsState ? savedSpotsState.tipo || "" : els.tipo.value;
  const prevPeixe =
    initial && savedSpotsState ? savedSpotsState.peixe || "" : els.peixe.value;
  const prevHip =
    initial && savedSpotsState ? savedSpotsState.hip || "" : els.hip.value;

  if (initial && savedSpotsState && typeof savedSpotsState.busca === "string") {
    els.busca.value = savedSpotsState.busca;
  }

  const districtRows = rows.filter((r) => r.distrito === currentDistrito);

  els.mes.innerHTML =
    `<option value="">${t.allMonths}</option>` +
    t.months.map((m, i) => `<option value="${i}">${m}</option>`).join("");
  els.mes.value = prevMes;

  fill(els.tipo, unique(districtRows, "tipo"), t.allTypes, prevTipo, (v) =>
    translateSpotField(v, lang),
  );
  fill(els.peixe, unique(districtRows, "peixe"), t.allSpecies, prevPeixe, (v) =>
    translateSpotField(v, lang),
  );

  els.hip.innerHTML = `<option value="">${t.hipAny}</option><option value="3">${t.hipMed}</option><option value="5">${t.hipGood}</option>`;
  els.hip.value = prevHip;
}

let mobileFiltersExpanded = false;

function getActiveFilterCount() {
  const defaultMes = getDefaultMonthStr();
  let count = 0;
  if (els.busca && els.busca.value.trim() !== "") count++;
  if (els.mes && els.mes.value !== defaultMes) count++;
  if (els.tipo && els.tipo.value !== "") count++;
  if (els.peixe && els.peixe.value !== "") count++;
  if (els.hip && els.hip.value !== "") count++;
  return count;
}

function ensureMobileFilterToggle() {
  const form = document.querySelector(".filtros");
  if (!form) return;

  let bar = document.getElementById("mobile-filtros-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "mobile-filtros-bar";
    bar.className = "mobile-filtros-bar";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btn-toggle-filtros-mobile";
    btn.className = "mobile-filtros-toggle";
    btn.addEventListener("click", () => {
      mobileFiltersExpanded = !mobileFiltersExpanded;
      updateMobileFilterToggle();
      if (typeof syncStickyHeights === "function") {
        syncStickyHeights();
      }
    });

    const summary = document.createElement("span");
    summary.id = "mobile-filtros-summary";
    summary.className = "mobile-filtros-summary";

    bar.appendChild(btn);
    bar.appendChild(summary);
    form.insertAdjacentElement("beforebegin", bar);
  }

  updateMobileFilterToggle();
}

function updateMobileFilterToggle() {
  const form = document.querySelector(".filtros");
  const btn = document.getElementById("btn-toggle-filtros-mobile");
  const summary = document.getElementById("mobile-filtros-summary");
  if (!form || !btn) return;

  const lang = typeof currentLang !== "undefined" ? currentLang : "pt";
  const activeCount = getActiveFilterCount();

  if (mobileFiltersExpanded) {
    form.classList.remove("is-collapsed-mobile");
    btn.textContent = lang === "pt" ? "▲ Ocultar filtros" : "▲ Hide filters";
  } else {
    form.classList.add("is-collapsed-mobile");
    const badge = activeCount > 0 ? ` (${activeCount})` : "";
    btn.textContent =
      lang === "pt" ? `▼ Filtrar pesqueiros${badge}` : `▼ Filter spots${badge}`;
  }

  if (summary) {
    const parts = [];
    if (els.mes && els.mes.selectedIndex >= 0) {
      parts.push(els.mes.options[els.mes.selectedIndex].text);
    }
    if (els.peixe && els.peixe.value) {
      parts.push(translateSpotField(els.peixe.value, lang));
    } else if (els.tipo && els.tipo.value) {
      parts.push(translateSpotField(els.tipo.value, lang));
    }
    summary.textContent = parts.join(" · ");
  }
}

function ensureFilterResetButton() {
  const form = document.querySelector(".filtros");
  if (!form) return null;

  let wrap = document.getElementById("filtros-reset-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "filtros-reset-wrap";
    wrap.className = "filtros-reset-wrap";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btn-clear-filtros-top";
    btn.className = "btn-limpar";
    btn.addEventListener("click", resetAllFilters);

    wrap.appendChild(btn);
    form.appendChild(wrap);
  }

  return document.getElementById("btn-clear-filtros-top");
}

function hasActiveFilters() {
  const defaultMes = getDefaultMonthStr();
  return Boolean(
    (els.busca && els.busca.value.trim() !== "") ||
    (els.mes && els.mes.value !== defaultMes) ||
    (els.tipo && els.tipo.value !== "") ||
    (els.peixe && els.peixe.value !== "") ||
    (els.hip && els.hip.value !== ""),
  );
}

function updateFilterResetButton() {
  ensureMobileFilterToggle();
  const btn = ensureFilterResetButton();
  const wrap = document.getElementById("filtros-reset-wrap");
  if (!btn || !wrap) return;

  const lang = typeof currentLang !== "undefined" ? currentLang : "pt";
  btn.textContent = lang === "pt" ? "✕ Limpar filtros" : "✕ Reset filters";
  wrap.style.display = hasActiveFilters() ? "flex" : "none";
}

function applyLanguage() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang;
  document.title = t.title;
  const metaDescEl = document.querySelector('meta[name="description"]');
  if (metaDescEl) metaDescEl.setAttribute("content", t.metaDesc);

  setTextIfExists("site-title", t.title);
  setTextIfExists("site-sub", t.sub);
  setTextIfExists("lang-toggle", t.toggleBtn);
  setTextIfExists("tab-pesqueiros", t.tabPesqueiros);
  setTextIfExists("tab-especies", t.tabEspecies);
  setTextIfExists("tab-equipamento", t.tabEquipamento);
  setTextIfExists("tab-links", t.tabLinks);
  setTextIfExists("lbl-busca", t.lblBusca);
  if (els.busca) els.busca.placeholder = t.buscaPlaceholder;
  setTextIfExists("lbl-mes", t.lblMes);
  setTextIfExists("lbl-tipo", t.lblTipo);
  setTextIfExists("lbl-peixe", t.lblPeixe);
  setTextIfExists("lbl-hip", t.lblHip);
  setTextIfExists("regras-titulo", t.regrasTitulo);

  populateFilters(false);
  render();

  if (typeof renderEquipamento === "function") {
    renderEquipamento();
  }

  if (typeof renderLinksTab === "function") {
    renderLinksTab();
  }

  if (typeof renderSpeciesTab === "function") {
    renderSpeciesTab();
  }

  if (typeof syncStickyHeights === "function") {
    syncStickyHeights();
  }
  saveSpotsState();
}

function field(label, value) {
  return value && value !== "—"
    ? `<div><dt>${label}</dt><dd>${value}</dd></div>`
    : "";
}

function slugify(text) {
  return "local-" + text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function parseLocalTitleAndNotice(rawName) {
  const str = String(rawName || "").trim();
  const match = str.match(/^(.*?)\s*\[(?:Aviso|Notice):\s*([^\]]+)\]\s*$/i);
  if (match) {
    return {
      cleanName: match[1].trim(),
      notice: match[2].trim(),
    };
  }
  return {
    cleanName: str,
    notice: "",
  };
}

function resetAllFilters() {
  if (els.busca) els.busca.value = "";
  if (els.mes) els.mes.value = getDefaultMonthStr();
  if (els.tipo) els.tipo.value = "";
  if (els.peixe) els.peixe.value = "";
  if (els.hip) els.hip.value = "";
  selectedLocal = null;
  render();
  if (typeof syncStickyHeights === "function") {
    syncStickyHeights();
  }
  if (typeof scrollPageToTop === "function") {
    scrollPageToTop();
  }
}

function getLocalDirectionsUrl(localName) {
  const { cleanName } = parseLocalTitleAndNotice(localName);
  const coords =
    typeof getCoordByLocalName === "function"
      ? getCoordByLocalName(cleanName)
      : typeof COORDS !== "undefined" && COORDS[cleanName]
        ? COORDS[cleanName]
        : null;

  if (Array.isArray(coords) && coords.length >= 2) {
    return `https://www.google.com/maps/dir/?api=1&destination=${coords[0]},${coords[1]}`;
  }
  const distLabel =
    typeof currentDistrito !== "undefined" && currentDistrito === "coimbra"
      ? "Coimbra"
      : "Aveiro";
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(cleanName + ", " + distLabel + ", Portugal")}`;
}

function render() {
  const t = I18N[currentLang];
  const lang = typeof currentLang !== "undefined" ? currentLang : "pt";
  const districtRows = rows.filter((r) => r.distrito === currentDistrito);
  const query = els.busca ? els.busca.value.trim().toLowerCase() : "";
  const mes = els.mes ? els.mes.value : "";
  const minRank = els.hip ? Number(els.hip.value) || 0 : 0;

  saveSpotsState();
  updateFilterResetButton();
  if (typeof renderTideBar === "function") {
    renderTideBar(els.contagem);
  }

  const hits = districtRows.filter(
    (r) =>
      (!query || r.local.toLowerCase().includes(query)) &&
      (mes === "" || r.meses.has(Number(mes))) &&
      (!els.tipo.value || r.tipo === els.tipo.value) &&
      (!els.peixe.value || r.peixe === els.peixe.value) &&
      r.rank >= minRank,
  );

  const groups = new Map();
  hits.forEach((r) => groups.set(r.local, [...(groups.get(r.local) || []), r]));
  currentGroups = groups;

  if (typeof updateMapMarkers === "function") {
    updateMapMarkers(groups);
  }

  if (els.contagem) {
    els.contagem.textContent = t.count(hits.length, districtRows.length);
  }

  if (!els.lista) return;

  if (!hits.length) {
    els.lista.innerHTML = `
      <div class="vazio">
        <p style="margin:0">${t.empty}</p>
        <button type="button" id="btn-reset-filters" class="btn-limpar">${t.clearFilters}</button>
      </div>`;
    $("btn-reset-filters").addEventListener("click", resetAllFilters);
    return;
  }

  const tideLinkLabel = lang === "pt" ? "🌊 Marés ↗" : "🌊 Tides ↗";
  const tideLinkTitle =
    lang === "pt"
      ? "Ver tábua de marés específica deste pesqueiro"
      : "View specific tide table for this spot";
  const dirLinkLabel = lang === "pt" ? "📍 Direções ↗" : "📍 Directions ↗";
  const dirLinkTitle =
    lang === "pt"
      ? "Abrir direções no Google Maps para este pesqueiro"
      : "Open directions in Google Maps for this spot";

  els.lista.innerHTML = [...groups]
    .map(([name, items]) => {
      const { cleanName, notice } = parseLocalTitleAndNotice(name);
      const translatedNotice = translateSpotField(notice, lang);
      const tideHref =
        typeof getLocalTideUrl === "function"
          ? getLocalTideUrl(cleanName)
          : typeof currentDistrito !== "undefined" &&
              currentDistrito === "coimbra"
            ? "https://tabuademares.com/pt/coimbra/figueira-da-foz#_mares"
            : "https://tabuademares.com/pt/aveiro/aveiro#_mares";
      const dirHref = getLocalDirectionsUrl(cleanName);
      const tideBtnHtml = tideHref
        ? `<a href="${tideHref}" target="_blank" rel="noopener noreferrer" class="equip-decathlon-link local-tide-link" title="${tideLinkTitle}">${tideLinkLabel}</a>`
        : "";
      const noticeHtml = translatedNotice
        ? `<p class="local-notice" style="margin:0.2rem 0 0.45rem;font-size:0.84rem;font-weight:600;color:var(--diff-avancado-ink);">⚠️ ${translatedNotice}</p>`
        : "";
      const tipoText = [
        ...new Set(items.map((i) => translateSpotField(i.tipo, lang))),
      ].join(" · ");
      return `
    <section class="local" id="${slugify(name)}">
      <h2 class="local-header">
        <button type="button" class="local-link" data-local="${name}" title="${t.verNoMapa}">
          <span>${cleanName}</span>
        </button>
        <div class="local-actions">
          <a href="${dirHref}" target="_blank" rel="noopener noreferrer" class="equip-decathlon-link local-tide-link local-dir-link" title="${dirLinkTitle}">${dirLinkLabel}</a>
          ${tideBtnHtml}
        </div>
      </h2>
      ${noticeHtml}
      <p class="tipo">${tipoText}</p>
      ${items
        .map((r) => {
          const peixeLabel = translateSpotField(r.peixe, lang);
          const epocaLabel = translateSpotField(r.epoca, lang);
          const hipLabel = translateSpotField(r.hip, lang);
          const horarioLabel = translateSpotField(r.horario, lang);
          const mareLabel = translateSpotField(r.mare, lang);
          const prefLabel = translateSpotField(r.preferencia, lang);
          const iscoText = translateSpotField(r.isco, lang);
          const amostraText = translateSpotField(r.amostra, lang);
          const tecnicaLabel = translateSpotField(r.tecnica, lang);
          const movimentoLabel = translateSpotField(r.movimento, lang);
          return `
        <details class="peixe">
          <summary>
            <span class="nome"><button type="button" class="species-jump-link" data-species="${r.peixe}" title="${lang === "pt" ? "Ver ficha de identificação desta espécie" : "View species identification card"}">${peixeLabel}</button></span>
            <span class="epoca">${epocaLabel}</span>
            <span class="min" title="${lang === "pt" ? "Tamanho mínimo legal" : "Minimum legal size"}">${t.minLabel} ${r.min} cm</span>
            <span class="chip c${r.rank}">${hipLabel}</span>
          </summary>
          <dl>
            ${field(t.fHorario, horarioLabel)}
            ${field(t.fMare, mareLabel)}
            ${field(t.fPreferencia, prefLabel)}
            ${field(
              t.fIsco,
              typeof formatAmostraWithLinks === "function"
                ? formatAmostraWithLinks(iscoText)
                : iscoText,
            )}
            ${field(
              t.fAmostra,
              typeof formatAmostraWithLinks === "function"
                ? formatAmostraWithLinks(amostraText)
                : amostraText,
            )}
            ${field(t.fTecnica, tecnicaLabel)}
            ${field(t.fMovimento, movimentoLabel)}
          </dl>
        </details>`;
        })
        .join("")}
    </section>`;
    })
    .join("");

  els.lista.querySelectorAll(".local-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (typeof focusLocalOnMap === "function") {
        focusLocalOnMap(btn.dataset.local);
      }
    });
  });

  els.lista.querySelectorAll(".species-jump-link").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.jumpToSpeciesCard === "function") {
        window.jumpToSpeciesCard(btn.dataset.species);
      }
    });
  });
}

window.jumpToSpecies = function (speciesName) {
  if (!speciesName) return;

  if (typeof activateMainTab === "function") {
    activateMainTab("pesqueiros");
  } else {
    const pesqBtn = document.getElementById("tab-pesqueiros");
    if (pesqBtn) pesqBtn.click();
  }

  const normalize = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/s$/, "")
      .trim();

  const target = normalize(speciesName);

  const matchesSpecies = (peixeValue) => {
    if (!peixeValue) return false;
    const val = normalize(peixeValue);
    return val === target || val.includes(target) || target.includes(val);
  };

  // Verifica se a espécie existe no distrito atual; se não existir, procura no próximo distrito disponível
  if (
    typeof rows !== "undefined" &&
    Array.isArray(rows) &&
    typeof currentDistrito !== "undefined"
  ) {
    const hasInCurrent = rows.some(
      (r) => r.distrito === currentDistrito && matchesSpecies(r.peixe),
    );

    if (!hasInCurrent) {
      const availableDistricts = [
        ...new Set(
          rows.filter((r) => matchesSpecies(r.peixe)).map((r) => r.distrito),
        ),
      ];

      if (availableDistricts.length > 0) {
        const nextDistrict = availableDistricts[0];

        if (typeof setDistrict === "function") {
          setDistrict(nextDistrict);
        } else if (typeof changeDistrict === "function") {
          changeDistrict(nextDistrict);
        } else {
          currentDistrito = nextDistrict;
          try {
            localStorage.setItem("almanac-distrito", nextDistrict);
            sessionStorage.setItem("almanac-distrito", nextDistrict);
          } catch (e) {}

          const districtSelect =
            document.getElementById("distrito") ||
            document.getElementById("district") ||
            document.getElementById("select-distrito");
          if (districtSelect) {
            districtSelect.value = nextDistrict;
          }

          document
            .querySelectorAll(
              "[data-distrito], [data-district], .distrito-btn, .district-btn",
            )
            .forEach((btn) => {
              const btnDist = btn.dataset.distrito || btn.dataset.district;
              if (btnDist) {
                btn.classList.toggle("active", btnDist === nextDistrict);
                btn.setAttribute(
                  "aria-pressed",
                  String(btnDist === nextDistrict),
                );
              }
            });

          populateFilters(false);
        }
      }
    }
  }

  if (els.busca) els.busca.value = "";
  if (els.tipo) els.tipo.value = "";
  if (els.hip) els.hip.value = "";
  selectedLocal = null;

  // Garante que o dropdown de espécies está atualizado para o distrito ativo
  if (els.peixe) {
    const findMatchOpt = () =>
      Array.from(els.peixe.options).find((opt) => matchesSpecies(opt.value));

    let matchOpt = findMatchOpt();
    if (!matchOpt) {
      populateFilters(false);
      matchOpt = findMatchOpt();
    }

    if (matchOpt) {
      els.peixe.value = matchOpt.value;
    }
  }

  render();

  if (typeof syncStickyHeights === "function") {
    syncStickyHeights();
  }
  if (typeof scrollPageToTop === "function") {
    scrollPageToTop();
  }
};

// Eventos dos filtros
["mes", "tipo", "peixe", "hip"].forEach((id) => {
  if (els[id]) els[id].addEventListener("change", render);
});
if (els.busca) els.busca.addEventListener("input", render);

// Evento do botão PT / EN
const langToggleBtn = $("lang-toggle");
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "pt" ? "en" : "pt";
    applyLanguage();
  });
}

// Inicialização
if (typeof initMap === "function") {
  initMap();
}
populateFilters(true);
if (savedSpotsState && savedSpotsState.lang) {
  applyLanguage();
} else {
  render();
  if (typeof renderEquipamento === "function") {
    renderEquipamento();
  }
  if (typeof renderLinksTab === "function") {
    renderLinksTab();
  }
  if (typeof renderSpeciesTab === "function") {
    renderSpeciesTab();
  }
}
if (typeof syncStickyHeights === "function") {
  syncStickyHeights();
}
