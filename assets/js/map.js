// --- Mapa Interativo SVG ---
const COORDS = {
  "Praia de Espinho (Espinho)": [41.0085511, -8.6469346],
  "Praia de Esmoriz / Barrinha (Ovar)": [40.9612, -8.6538],
  "Praia de Cortegaça (Ovar)": [40.9415, -8.6592],
  "Cais da Tijosa / Canal de Ovar (Ovar)": [40.8208118, -8.6495373],
  "Cais do Carregal (Ovar)": [40.8481, -8.6582],
  "Cais do Torrão (Válega, Ovar)": [40.8231165, -8.6327221],
  "Cais da Ribeira da Aldeia (Pardilhó, Estarreja)": [40.7995, -8.6435],
  "Cais da Ribeira do Mourão (Avanca, Estarreja)": [40.8132115, -8.6137742],
  "Cais da Cova do Chegado (Murtosa)": [40.7258049, -8.6389842],
  "Cais da Ribeira de Pardelhas (Murtosa)": [40.7385581, -8.6615273],
  "Cais do Bico (Murtosa)": [40.729547, -8.6485517],
  "Ponte da Varela (Torreira, Murtosa)": [40.7897306, -8.6730611],
  "Cais da Béstida (Torreira, Murtosa)": [40.760587, -8.677441],
  "Canal de Ovar / Murtosa (Carregal / Torreira)": [40.795, -8.674],
  "Praia do Furadouro (Ovar)": [40.8712, -8.6775],
  "Praia da Torreira (Murtosa)": [40.7618, -8.7135],
  "Molhe de São Jacinto (Aveiro)": [40.6629007, -8.726964],
  "Molhe Norte da Barra / São Jacinto (Aveiro)": [40.6442388, -8.761862],
  "Quebramar Norte da Barra / São Jacinto (Aveiro)": [40.6442388, -8.761862],
  "Praia de São Jacinto (Aveiro)": [40.6685, -8.746],
  "Cais do Rio Novo do Príncipe (Cacia, Aveiro)": [40.6845, -8.6165],
  "Canal de Mira / Jardim Oudinot (Gafanha da Nazaré, Ílhavo)": [
    40.6355, -8.729,
  ],
  "Molhe da Meia Laranja (Praia da Barra, Ílhavo)": [40.643984, -8.7497189],
  "Forte da Barra (Gafanha da Nazaré, Ílhavo)": [40.6447567, -8.7319437],
  "Triângulo / Meia Laranja (Canal de Mira, Ílhavo)": [40.6368, -8.7368],
  "Cais da Bruxa / Gafanha da Encarnação (Ílhavo)": [40.6135, -8.741],
  "Cais da Costa Nova / Canal de Mira (Ílhavo)": [40.6148, -8.7485],
  "Quebramar Sul da Barra / Costa Nova (Ílhavo)": [40.6408, -8.7565],
  "Molhe Sul da Barra / Costa Nova (Ílhavo)": [40.6422, -8.7525],
  "Molhes da Costa Nova (Ílhavo)": [40.612, -8.7565],
  "Praia da Barra / Costa Nova (Ílhavo)": [40.6285, -8.752],
  "Praia da Vagueira / Molhes (Vagos)": [40.5593161, -8.7718947],
  "Praia do Areão (Vagos)": [40.5175, -8.7845],
  "Pateira de Fermentelos (Águeda / Oliveira do Bairro)": [40.5785, -8.5235],
  "Ponte de Requeixo - Rio Vouga (Aveiro)": [40.5915091, -8.5255351],
  "Rio Vouga - Macinhata do Vouga / Carvoeiro (Águeda)": [
    40.6828963, -8.4329282,
  ],
  "Poço de Santiago - Rio Vouga (Sever do Vouga)": [40.6995187, -8.3763064],
  "Albufeira de Ribeiradio / Ermida (Sever do Vouga)": [40.7335, -8.3345],
  "Rio Caima - Telhadela (Albergaria-a-Velha)": [40.7617352, -8.4523197],
  "Rio Águeda - Ponte de Requeixo / Óis da Ribeira (Águeda)": [
    40.5763071, -8.5125013,
  ],
  // --- Distrito de Coimbra ---
  "Praia de Mira / Paredão do Poço da Cruz (Mira)": [40.4578, -8.8035],
  "Praia da Tocha (Cantanhede)": [40.3298, -8.8435],
  "Praia de Quiaios / Cabo Mondego (Figueira da Foz)": [40.2055, -8.8915],
  "Praia de Buarcos / Tamargueira (Figueira da Foz)": [40.1635, -8.8865],
  "Molhe Norte da Barra / Buarcos (Figueira da Foz)": [40.1452, -8.8755],
  "Molhe Sul / Cabedelo (Figueira da Foz)": [40.1415, -8.8712],
  "Praia do Seixo / Palheiros de Mira (Mira)": [40.4885, -8.7955],
  "Praia da Costa de Lavos / Hospital (Figueira da Foz)": [40.0885, -8.8815],
  "Praia da Leirosa / Costa de Lavos (Figueira da Foz)": [40.0565, -8.8875],
  "Cais da Gala / Estuário do Mondego (Figueira da Foz)": [40.1375, -8.8455],
  "Lagoa de Mira / Lagoa dos Cedros (Mira)": [40.4515, -8.7925],
  "Rio Mondego - Montemor-o-Velho": [40.1715, -8.6855],
  "Rio Mondego - Açude-Ponte (Coimbra)": [40.2145, -8.4365],
  "Rio Mondego - Penacova / Livraria do Mondego": [40.2685, -8.2815],
  "Albufeira da Aguieira (Penacova / Mortágua)": [40.3415, -8.1965],
};

function getMapLang() {
  return typeof currentLang !== "undefined" && currentLang === "en"
    ? "en"
    : "pt";
}

function normalizeMapLookup(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const MAP_FALLBACK_TRANSLATIONS = {
  // Tipos de água
  "mar / barra": "Sea / Inlet",
  "mar / molhe": "Sea / Jetty",
  "mar / praia": "Sea / Beach",
  "mar / rocha": "Sea / Rock",
  "ria / canal": "Lagoon / Channel",
  "ria / cais": "Lagoon / Pier",
  "rio / doce": "River / Freshwater",
  "albufeira / doce": "Reservoir / Freshwater",
  "lagoa / doce": "Lagoon / Freshwater",

  // Espécies
  robalo: "European Seabass",
  "sargo-legitimo": "White Seabream",
  "sargo-veado": "Zebra Seabream",
  dourada: "Gilthead Seabream",
  cavala: "Atlantic Mackerel",
  carapau: "Horse Mackerel",
  faneca: "Pouting",
  linguado: "Sole",
  solha: "Flounder",
  corvina: "Meagre",
  bailas: "Spotted Seabass",
  baila: "Spotted Seabass",
  tainha: "Mullet",
  enguia: "Eel",
  congrio: "Conger Eel",
  safio: "Conger Eel",
  lula: "Squid",
  choco: "Cuttlefish",
  polvo: "Octopus",
  truta: "Trout",
  "truta-fario": "Brown Trout",
  "truta-arco-iris": "Rainbow Trout",
  achiga: "Largemouth Bass",
  barbo: "Barbel",
  carpa: "Common Carp",
  boga: "Iberian Nase",
  escalo: "Chub",
  lucio: "Northern Pike",
  "lucio-perca": "Zander",

  // Meses (para épocas como Out-Dez e Mar-Abr, Mai-Nov, etc.)
  jan: "Jan",
  fev: "Feb",
  mar: "Mar",
  abr: "Apr",
  mai: "May",
  jun: "Jun",
  jul: "Jul",
  ago: "Aug",
  set: "Sep",
  out: "Oct",
  nov: "Nov",
  dez: "Dec",
  "todo o ano": "Year-round",
};

function translateMonthsInText(str) {
  return String(str).replace(
    /\b(Jan|Fev|Mar|Abr|Mai|Jun|Jul|Ago|Set|Out|Nov|Dez)\b/gi,
    (m) => {
      const hit = MAP_FALLBACK_TRANSLATIONS[m.toLowerCase()];
      return hit || m;
    },
  );
}

function mapTranslateValue(val, fieldHint = "") {
  const lang = getMapLang();
  if (!val) return "";
  if (typeof val === "object") {
    return val[lang] || val.pt || "";
  }
  const raw = String(val).trim();
  if (lang !== "en") return raw;

  // 1. Tenta o tradutor global do projeto se existir
  if (typeof translateSpotField === "function") {
    const res = translateSpotField(raw, "en");
    if (res && res !== raw) return res;
  }
  if (typeof translateField === "function") {
    const res = translateField(raw, "en");
    if (res && res !== raw) return res;
  }
  if (
    typeof DATA_TRANSLATIONS !== "undefined" &&
    DATA_TRANSLATIONS &&
    DATA_TRANSLATIONS[raw]
  ) {
    return DATA_TRANSLATIONS[raw];
  }

  // 2. Procura o nome da espécie em SPECIES_DATA (nome.pt -> nome.en)
  if (
    fieldHint === "peixe" &&
    typeof SPECIES_DATA !== "undefined" &&
    Array.isArray(SPECIES_DATA)
  ) {
    const normRaw = normalizeMapLookup(raw);
    const sp = SPECIES_DATA.find(
      (s) => s.nome && normalizeMapLookup(s.nome.pt) === normRaw,
    );
    if (sp && sp.nome && sp.nome.en) {
      return sp.nome.en;
    }
  }

  // 3. Fallback direto para tipos de água, espécies comuns e épocas
  const norm = normalizeMapLookup(raw);
  if (MAP_FALLBACK_TRANSLATIONS[norm]) {
    return MAP_FALLBACK_TRANSLATIONS[norm];
  }

  if (fieldHint === "epoca") {
    return translateMonthsInText(raw).replace(/\be\b/gi, "and");
  }

  return raw;
}

function normalizeLocalKey(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\([^)]*licen[cç]a[^)]*\)/gi, "")
    .replace(/[-–—]/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getCoordByLocalName(localName) {
  if (!localName) return null;
  if (COORDS[localName]) return COORDS[localName];

  const target = normalizeLocalKey(localName);
  if (!target) return null;

  for (const [key, coords] of Object.entries(COORDS)) {
    const normKey = normalizeLocalKey(key);
    if (
      normKey === target ||
      normKey.includes(target) ||
      target.includes(normKey)
    ) {
      return coords;
    }
  }
  return null;
}

function getActiveMapDistrito() {
  return typeof currentDistrito !== "undefined" && currentDistrito === "coimbra"
    ? "coimbra"
    : "aveiro";
}

function geoToSvg(lat, lon) {
  if (getActiveMapDistrito() === "coimbra") {
    const minLat = 40.03,
      maxLat = 40.51;
    const minLon = -8.94,
      maxLon = -8.17;
    const x = ((lon - minLon) / (maxLon - minLon)) * 600;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 420;
    return [Math.round(x), Math.round(y)];
  }

  const minLat = 40.505,
    maxLat = 40.89;
  const minLon = -8.795,
    maxLon = -8.615;
  const x = ((lon - minLon) / (maxLon - minLon)) * 600;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 420;
  return [Math.round(x), Math.round(y)];
}

const MAP_CONFIGS = {
  aveiro: {
    minW: 420,
    maxW: 1200,
    defaultView: { x: 0, y: 0, w: 600, h: 420 },
    bounds: { minX: -40, maxX: 1850, minY: -220, maxY: 560 },
  },
  coimbra: {
    minW: 360,
    maxW: 880,
    defaultView: { x: 0, y: 0, w: 600, h: 420 },
    bounds: { minX: -60, maxX: 820, minY: -80, maxY: 520 },
  },
};

let renderedMapDistrito = null;
let renderedMapLang = null;
let activePopupLocal = null;
let mapView = { x: 0, y: 0, w: 600, h: 420 };

function getCurrentMapConfig() {
  return MAP_CONFIGS[getActiveMapDistrito()] || MAP_CONFIGS.aveiro;
}

function clampView() {
  const { bounds } = getCurrentMapConfig();
  const boundsW = bounds.maxX - bounds.minX;
  if (mapView.w >= boundsW) {
    mapView.x = bounds.minX;
  } else {
    mapView.x = Math.max(
      bounds.minX,
      Math.min(bounds.maxX - mapView.w, mapView.x),
    );
  }

  const boundsH = bounds.maxY - bounds.minY;
  if (mapView.h >= boundsH) {
    mapView.y = bounds.minY;
  } else {
    mapView.y = Math.max(
      bounds.minY,
      Math.min(bounds.maxY - mapView.h, mapView.y),
    );
  }
}

function updateDynamicScaleElements() {
  const svg = $("mapa-svg");
  if (!svg) return;

  const zoomRatio = Math.max(1, mapView.w / 600);
  const labelSize = +(11 * Math.pow(zoomRatio, 0.92)).toFixed(1);
  const pinRadius = +(6 * Math.pow(zoomRatio, 0.65)).toFixed(1);
  const pinStroke = +(1.8 * Math.pow(zoomRatio, 0.55)).toFixed(1);

  svg.querySelectorAll(".mapa-label").forEach((lbl) => {
    lbl.style.fontSize = `${labelSize}px`;
  });

  svg.querySelectorAll(".mapa-pin").forEach((pin) => {
    pin.setAttribute("r", pinRadius);
    pin.setAttribute("stroke-width", pinStroke);
  });
}

function updateViewBox() {
  const svg = $("mapa-svg");
  if (!svg) return;
  clampView();
  svg.setAttribute(
    "viewBox",
    `${mapView.x} ${mapView.y} ${mapView.w} ${mapView.h}`,
  );
  updateDynamicScaleElements();
}

function setSelectedPin(localName) {
  selectedLocal = localName;
  document.querySelectorAll(".mapa-pin").forEach((pin) => {
    pin.classList.toggle("selected", pin.dataset.local === localName);
  });
}

function openMapPopup(localName, items) {
  const popup = $("mapa-popup");
  if (!popup || !items) return;
  const lang = getMapLang();
  const t = I18N[lang];
  activePopupLocal = localName;

  const peixes = items
    .map(
      (i) =>
        `<strong>${mapTranslateValue(i.peixe, "peixe")}</strong> (${mapTranslateValue(i.epoca, "epoca")})`,
    )
    .join(" · ");
  const tipos = [
    ...new Set(items.map((i) => mapTranslateValue(i.tipo, "tipo"))),
  ].join(" · ");

  const cleanLocalName =
    typeof parseLocalTitleAndNotice === "function"
      ? parseLocalTitleAndNotice(localName).cleanName
      : localName;

  const closeAria = lang === "en" ? "Close" : "Fechar";

  setSelectedPin(localName);

  popup.innerHTML = `
    <div class="mapa-popup-header">
      <div>
        <strong>${cleanLocalName}</strong><br>
        <span style="color:var(--channel);font-size:0.8rem">${tipos}</span>
      </div>
      <button type="button" class="mapa-popup-close" aria-label="${closeAria}">✕</button>
    </div>
    <div>${peixes}</div>
    <button type="button" class="mapa-popup-btn">${t.verDetalhes}</button>
  `;
  popup.hidden = false;

  popup.querySelector(".mapa-popup-close").addEventListener("click", () => {
    popup.hidden = true;
    activePopupLocal = null;
    setSelectedPin(null);
  });

  popup.querySelector(".mapa-popup-btn").addEventListener("click", () => {
    popup.hidden = true;
    activePopupLocal = null;
    const targetEl = $(slugify(localName));
    if (targetEl) {
      const headerH = document.querySelector(".topo")?.offsetHeight || 0;
      const tabsH = document.querySelector(".tabs")?.offsetHeight || 0;
      const subtabsH =
        document.querySelector("#panel-pesqueiros .distritos")?.offsetHeight ||
        0;
      const filtersH =
        document.querySelector("#panel-pesqueiros .mobile-filtros-bar")
          ?.offsetHeight ||
        document.querySelector("#panel-pesqueiros .filtros")?.offsetHeight ||
        0;
      const tideH = document.getElementById("tide-bar")?.offsetHeight || 0;

      const offset = headerH + tabsH + subtabsH + filtersH + tideH + 12;
      const targetTop =
        targetEl.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });

      targetEl.classList.add("destaque");
      setTimeout(() => targetEl.classList.remove("destaque"), 2000);
    }
  });
}

function focusLocalOnMap(localName) {
  const coords = getCoordByLocalName(localName);
  const items = currentGroups.get(localName);
  const mapBox = $("mapa-pesqueiros");
  if (!coords || !items || !mapBox) return;

  mapBox.scrollIntoView({ behavior: "smooth", block: "center" });

  const [cx, cy] = geoToSvg(coords[0], coords[1]);
  mapView.w = 460;
  mapView.h = 460 * (420 / 600);
  mapView.x = cx - mapView.w / 2;
  mapView.y = cy - mapView.h / 2 + 25;
  updateViewBox();

  openMapPopup(localName, items);
}

function getAveiroSvgInnerHtml(lang = "pt") {
  const isEn = lang === "en";
  const oceanLabel = isEn ? "ATLANTIC OCEAN" : "OCEANO ATLÂNTICO";
  const baixoVougaLabel = isEn
    ? "Lower Vouga / Pateira"
    : "Baixo Vouga / Pateira";
  const medioVougaLabel = isEn
    ? "Middle Vouga / Ribeiradio"
    : "Médio Vouga / Ribeiradio";
  const caimaLabel = isEn ? "Caima Valley" : "Vale do Caima";

  return `
    <!-- Continente Aveiro -->
    <path class="mapa-terra" d="M 380,-400 L 2200,-400 L 2200,720 L 40,720 L 145,285 L 225,265 L 280,235 L 355,195 L 405,155 L 425,110 L 455,80 L 475,35 Z" />
    <!-- Restinga Norte (Espinho - São Jacinto) -->
    <path class="mapa-terra" d="M 365,-400 L 475,-400 L 450,0 L 428,70 L 375,130 L 342,175 L 265,220 L 170,258 L 142,262 L 148,245 L 230,185 L 308,105 Z" />
    <!-- Restinga Sul (Barra - Costa Nova - Vagueira - Areão) -->
    <path class="mapa-terra" d="M 135,274 L 190,276 L 125,375 L 45,455 L -15,720 L -60,720 L 25,415 Z" />
    <!-- Ilhas interiores da Ria de Aveiro -->
    <path class="mapa-terra" d="M 365,148 L 392,144 L 388,170 L 355,178 Z" />
    <path class="mapa-terra" d="M 300,204 L 338,196 L 328,222 L 290,226 Z" />

    <!-- Pateira de Fermentelos -->
    <ellipse cx="905" cy="340" rx="14" ry="9" fill="#6aa6c8" opacity="0.88" />

    <!-- Albufeira de Ribeiradio / Ermida -->
    <ellipse cx="1535" cy="172" rx="16" ry="8" transform="rotate(-12 1535 172)" fill="#6aa6c8" opacity="0.88" />

    <!-- Cursos dos rios interiores (Aveiro) -->
    <g fill="none" stroke="#6aa6c8" stroke-linecap="round" stroke-linejoin="round" opacity="0.88">
      <!-- Rio Vouga -->
      <path d="M 395,245 C 560,275 760,310 900,325 C 1020,302 1125,255 1207,225 C 1280,215 1340,210 1397,207 C 1465,195 1535,175 1625,162" stroke-width="5.5" />
      <!-- Rio Caima -->
      <path d="M 1180,20 C 1165,70 1145,108 1142,140 C 1146,180 1162,210 1182,235" stroke-width="4" />
      <!-- Rio Águeda / Pateira -->
      <path d="M 900,325 C 920,335 935,340 943,342 C 1000,348 1070,358 1150,368" stroke-width="4" />
    </g>

    <!-- Símbolo minimalista do Norte no mar -->
    <g transform="translate(55, 65)" aria-hidden="true" opacity="0.72">
      <circle cx="0" cy="0" r="16" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.3" />
      <polygon points="0,-13 3.5,2 0,-1 -3.5,2" fill="#dc2626" />
      <polygon points="0,13 3.5,-2 0,1 -3.5,-2" fill="currentColor" fill-opacity="0.3" />
      <text x="0" y="-19" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" letter-spacing="0.06em">N</text>
    </g>

    <!-- Referências geográficas fixas (sempre visíveis para orientação geral) -->
    <text class="mapa-label mapa-label-ref" x="30" y="145">${oceanLabel}</text>
    <text class="mapa-label mapa-label-ref" x="405" y="242">Aveiro</text>
    <text class="mapa-label mapa-label-ref" x="1120" y="295">Águeda</text>
    <text class="mapa-label mapa-label-ref" x="1055" y="95">Albergaria-a-Velha</text>
    <text class="mapa-label mapa-label-ref" x="1435" y="150">Sever do Vouga</text>

    <!-- Zonas generalizadas (só aparecem quando há pinos ativos na respetiva área) -->
    <text class="mapa-label mapa-label-zone" data-px="475" data-py="-95" data-radius="115" x="505" y="-90">Espinho / Esmoriz / Cortegaça</text>
    <text class="mapa-label mapa-label-zone" data-px="450" data-py="45" data-radius="95" x="480" y="50">Ovar / Furadouro</text>
    <text class="mapa-label mapa-label-zone" data-px="490" data-py="130" data-radius="95" x="485" y="125">Estarreja / Murtosa</text>
    <text class="mapa-label mapa-label-zone" data-px="230" data-py="190" data-radius="95" x="255" y="178">Torreira / São Jacinto</text>
    <text class="mapa-label mapa-label-zone" data-px="110" data-py="335" data-radius="145" x="165" y="345">Barra / Costa Nova / Vagueira / Areão</text>
    <text class="mapa-label mapa-label-zone" data-px="750" data-py="285" data-radius="175" x="620" y="275">${baixoVougaLabel}</text>
    <text class="mapa-label mapa-label-zone" data-px="1380" data-py="195" data-radius="185" x="1255" y="195">${medioVougaLabel}</text>
    <text class="mapa-label mapa-label-zone" data-px="1142" data-py="140" data-radius="115" x="1165" y="142">${caimaLabel}</text>

    <g id="mapa-pins"></g>
  `;
}

function getCoimbraSvgInnerHtml(lang = "pt") {
  const isEn = lang === "en";
  const oceanLine1 = isEn ? "ATLANTIC" : "OCEANO";
  const oceanLine2 = isEn ? "OCEAN" : "ATLÂNTICO";
  const miraLabel = isEn
    ? "Mira Coast &amp; Lagoon"
    : "Costa &amp; Lagoa de Mira";
  const tochaLabel = isEn ? "Tocha Coast" : "Costa da Tocha";
  const baixoMondegoLabel = isEn ? "Lower Mondego" : "Baixo Mondego";
  const medioMondegoLabel = isEn
    ? "Middle Mondego / Penacova / Aguieira"
    : "Médio Mondego / Penacova / Aguieira";

  return `
    <!-- Continente Coimbra -->
    <path class="mapa-terra" d="M 125,-220 L 1400,-220 L 1400,720 L 38,720 L 46,400 L 58,325 L 125,328 L 155,318 L 80,310 L 54,312 L 40,262 L 80,152 L 118,22 Z" />

    <!-- Lagoa de Mira / Lagoa dos Cedros -->
    <ellipse cx="115" cy="51" rx="7" ry="12" fill="#6aa6c8" opacity="0.88" />

    <!-- Albufeira da Aguieira -->
    <ellipse cx="585" cy="148" rx="18" ry="8" transform="rotate(-24 585 148)" fill="#6aa6c8" opacity="0.88" />

    <!-- Curso do Rio Mondego (Aguieira / Penacova -> Coimbra -> Montemor-o-Velho -> Estuário/Barra) -->
    <g fill="none" stroke="#6aa6c8" stroke-linecap="round" stroke-linejoin="round" opacity="0.88">
      <path d="M 54,316 C 85,322 125,320 165,310 C 212,292 265,278 325,268 C 375,260 405,252 440,242 C 478,230 505,216 518,205 C 545,188 575,165 615,135" stroke-width="5.5" />
    </g>

    <!-- Símbolo minimalista do Norte no mar -->
    <g transform="translate(36, 48)" aria-hidden="true" opacity="0.72">
      <circle cx="0" cy="0" r="15" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.3" />
      <polygon points="0,-12 3.2,2 0,-1 -3.2,2" fill="#dc2626" />
      <polygon points="0,12 3.2,-2 0,1 -3.2,-2" fill="currentColor" fill-opacity="0.3" />
      <text x="0" y="-18" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" letter-spacing="0.06em">N</text>
    </g>

    <!-- Referências geográficas fixas (sempre visíveis para orientação geral) -->
    <text class="mapa-label mapa-label-ref" x="12" y="135">${oceanLine1}</text>
    <text class="mapa-label mapa-label-ref" x="12" y="149">${oceanLine2}</text>
    <text class="mapa-label mapa-label-ref" x="275" y="135">Cantanhede</text>
    <text class="mapa-label mapa-label-ref" x="405" y="220">Coimbra</text>
    <text class="mapa-label mapa-label-ref" x="435" y="345">Condeixa / Soure</text>

    <!-- Zonas generalizadas (só aparecem quando há pinos ativos na respetiva área) -->
    <text class="mapa-label mapa-label-zone" data-px="112" data-py="40" data-radius="85" x="132" y="42">${miraLabel}</text>
    <text class="mapa-label mapa-label-zone" data-px="75" data-py="158" data-radius="85" x="98" y="160">${tochaLabel}</text>
    <text class="mapa-label mapa-label-zone" data-px="48" data-py="335" data-radius="115" x="75" y="338">Cabo Mondego / Figueira / Lavos / Leirosa</text>
    <text class="mapa-label mapa-label-zone" data-px="205" data-py="295" data-radius="95" x="188" y="276">${baixoMondegoLabel}</text>
    <text class="mapa-label mapa-label-zone" data-px="515" data-py="195" data-radius="145" x="455" y="264">${medioMondegoLabel}</text>

    <g id="mapa-pins"></g>
  `;
}

function updateZoneLabelsVisibility(visiblePoints) {
  const svg = $("mapa-svg");
  if (!svg) return;

  svg.querySelectorAll(".mapa-label-zone").forEach((lbl) => {
    const lx = Number(lbl.dataset.px);
    const ly = Number(lbl.dataset.py);
    const maxDist = Number(lbl.dataset.radius) || 95;

    if (Number.isNaN(lx) || Number.isNaN(ly)) {
      lbl.style.display = "";
      return;
    }

    const hasNearbyPin = visiblePoints.some(
      ([px, py]) => Math.hypot(px - lx, py - ly) <= maxDist,
    );

    lbl.style.display = hasNearbyPin ? "" : "none";
  });
}

function updateMapControlsLanguage() {
  const lang = getMapLang();
  const isEn = lang === "en";
  const zoomInBtn = $("zoom-in");
  const zoomOutBtn = $("zoom-out");
  const zoomResetBtn = $("zoom-reset");

  if (zoomInBtn) zoomInBtn.title = isEn ? "Zoom in" : "Aproximar";
  if (zoomOutBtn) zoomOutBtn.title = isEn ? "Zoom out" : "Afastar";
  if (zoomResetBtn) zoomResetBtn.title = isEn ? "Reset zoom" : "Repor";
}

function renderBaseMapForDistrito(distrito) {
  const svg = $("mapa-svg");
  if (!svg) return;
  const target = distrito === "coimbra" ? "coimbra" : "aveiro";
  const lang = getMapLang();
  const distritoChanged = renderedMapDistrito !== target;

  updateMapControlsLanguage();

  if (!distritoChanged && renderedMapLang === lang) return;

  renderedMapDistrito = target;
  renderedMapLang = lang;
  svg.setAttribute(
    "aria-label",
    lang === "en"
      ? target === "coimbra"
        ? "Coimbra Fishing Map"
        : "Aveiro Fishing Map"
      : target === "coimbra"
        ? "Mapa de Pesca Coimbra"
        : "Mapa de Pesca Aveiro",
  );
  svg.innerHTML =
    target === "coimbra"
      ? getCoimbraSvgInnerHtml(lang)
      : getAveiroSvgInnerHtml(lang);

  if (distritoChanged) {
    mapView = { ...MAP_CONFIGS[target].defaultView };
  }
  updateViewBox();
}

function initMap() {
  const box = $("mapa-pesqueiros");
  if (!box) return;

  const lang = getMapLang();
  const isEn = lang === "en";
  renderedMapDistrito = null;
  renderedMapLang = null;

  box.innerHTML = `
    <svg id="mapa-svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" aria-label="${isEn ? "Fishing Map" : "Mapa de Pesca"}" style="cursor:grab"></svg>
    <div style="position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:4px;z-index:3;">
      <button type="button" id="zoom-in" class="icon-btn" style="padding:0.25rem 0.55rem;" title="${isEn ? "Zoom in" : "Aproximar"}">+</button>
      <button type="button" id="zoom-out" class="icon-btn" style="padding:0.25rem 0.55rem;" title="${isEn ? "Zoom out" : "Afastar"}">−</button>
      <button type="button" id="zoom-reset" class="icon-btn" style="padding:0.25rem 0.45rem;font-size:0.75rem;" title="${isEn ? "Reset zoom" : "Repor"}">↺</button>
    </div>
    <div id="mapa-popup" class="mapa-popup" hidden></div>
  `;

  renderBaseMapForDistrito(getActiveMapDistrito());

  const svg = $("mapa-svg");

  function zoomBy(factor) {
    const cfg = getCurrentMapConfig();
    const newW = Math.min(cfg.maxW, Math.max(cfg.minW, mapView.w * factor));
    const newH = newW * (420 / 600);
    mapView.x -= (newW - mapView.w) / 2;
    mapView.y -= (newH - mapView.h) / 2;
    mapView.w = newW;
    mapView.h = newH;
    updateViewBox();
  }

  $("zoom-in").addEventListener("click", () => zoomBy(0.8));
  $("zoom-out").addEventListener("click", () => zoomBy(1.25));
  $("zoom-reset").addEventListener("click", () => {
    mapView = { ...getCurrentMapConfig().defaultView };
    updateViewBox();
  });

  svg.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoomBy(e.deltaY < 0 ? 0.85 : 1.15);
    },
    { passive: false },
  );

  let isDragging = false,
    startX = 0,
    startY = 0;
  svg.addEventListener("pointerdown", (e) => {
    if (e.target.classList.contains("mapa-pin")) return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    svg.style.cursor = "grabbing";
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const scaleX = mapView.w / svg.clientWidth;
    const scaleY = mapView.h / svg.clientHeight;
    mapView.x -= (e.clientX - startX) * scaleX;
    mapView.y -= (e.clientY - startY) * scaleY;
    startX = e.clientX;
    startY = e.clientY;
    updateViewBox();
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
    svg.style.cursor = "grab";
  });

  document.addEventListener("click", (e) => {
    const popup = $("mapa-popup");
    if (!popup || popup.hidden) return;
    if (
      !popup.contains(e.target) &&
      !e.target.classList.contains("mapa-pin") &&
      !e.target.closest(".local-link")
    ) {
      popup.hidden = true;
      activePopupLocal = null;
      setSelectedPin(null);
    }
  });
}

function updateMapMarkers(groups) {
  const activeDistrito = getActiveMapDistrito();
  const prevPopupLocal = activePopupLocal;
  renderBaseMapForDistrito(activeDistrito);

  const pinsLayer = $("mapa-pins");
  const popup = $("mapa-popup");
  if (!pinsLayer) return;

  pinsLayer.innerHTML = "";
  if (popup) popup.hidden = true;
  activePopupLocal = null;

  const svgNS = pinsLayer.namespaceURI;
  const visiblePoints = [];

  groups.forEach((items, localName) => {
    const coords = getCoordByLocalName(localName);
    if (!coords) return;

    const [cx, cy] = geoToSvg(coords[0], coords[1]);
    visiblePoints.push([cx, cy]);

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", cx);
    circle.setAttribute("cy", cy);
    circle.setAttribute("r", "6");
    circle.setAttribute("stroke", "#ffffff");
    circle.setAttribute("stroke-width", "1.8");
    circle.setAttribute("class", "mapa-pin");
    circle.dataset.local = localName;
    if (selectedLocal === localName) {
      circle.classList.add("selected");
    }

    circle.addEventListener("click", (e) => {
      e.stopPropagation();
      openMapPopup(localName, items);
    });

    pinsLayer.appendChild(circle);
  });

  updateZoneLabelsVisibility(visiblePoints);

  if (prevPopupLocal && groups.has(prevPopupLocal)) {
    openMapPopup(prevPopupLocal, groups.get(prevPopupLocal));
  }

  if (activeDistrito === "aveiro" && visiblePoints.length > 0) {
    const hasInland = visiblePoints.some(([cx]) => cx > 750);
    const hasCoast = visiblePoints.some(([cx]) => cx <= 750);

    if (hasInland && !hasCoast) {
      const xs = visiblePoints.map((p) => p[0]);
      const ys = visiblePoints.map((p) => p[1]);
      const centerX = (Math.min(...xs) + Math.max(...xs)) / 2;
      const centerY = (Math.min(...ys) + Math.max(...ys)) / 2;
      mapView.w = 760;
      mapView.h = 760 * (420 / 600);
      mapView.x = centerX - mapView.w / 2;
      mapView.y = centerY - mapView.h / 2;
      updateViewBox();
    } else if (!hasInland && hasCoast && mapView.x > 450) {
      mapView = { ...MAP_CONFIGS.aveiro.defaultView };
      updateViewBox();
    } else {
      updateDynamicScaleElements();
    }
  } else {
    updateDynamicScaleElements();
  }
}
