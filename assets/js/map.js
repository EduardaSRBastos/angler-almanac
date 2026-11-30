// --- Mapa Interativo SVG ---
const COORDS = {
  "Praia de Espinho (Espinho)": [41.0085511, -8.6469346],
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
  "Canal de Mira / Jardim Oudinot (Gafanha da Nazaré, Ílhavo)": [
    40.6355, -8.729,
  ],
  "Molhe da Meia Laranja (Praia da Barra, Ílhavo)": [40.643984, -8.7497189],
  "Forte da Barra (Gafanha da Nazaré, Ílhavo)": [40.6447567, -8.7319437],
  "Triângulo / Meia Laranja (Canal de Mira, Ílhavo)": [40.6368, -8.7368],
  "Cais da Bruxa / Gafanha da Encarnação (Ílhavo)": [40.6135, -8.741],
  "Quebramar Sul da Barra / Costa Nova (Ílhavo)": [40.6408, -8.7565],
  "Molhe Sul da Barra / Costa Nova (Ílhavo)": [40.6422, -8.7525],
  "Molhes da Costa Nova (Ílhavo)": [40.612, -8.7565],
  "Praia da Barra / Costa Nova (Ílhavo)": [40.6285, -8.752],
  "Praia da Vagueira / Molhes (Vagos)": [40.5593161, -8.7718947],
  "Ponte de Requeixo - Rio Vouga (Aveiro)": [40.5915091, -8.5255351],
  "Rio Vouga - Macinhata do Vouga / Carvoeiro (Águeda)": [
    40.6828963, -8.4329282,
  ],
  "Poço de Santiago - Rio Vouga (Sever do Vouga)": [40.6995187, -8.3763064],
  "Rio Caima - Telhadela (Albergaria-a-Velha)": [40.7617352, -8.4523197],
  "Rio Águeda - Ponte de Requeixo / Óis da Ribeira (Águeda)": [
    40.5763071, -8.5125013,
  ],
};

function normalizeLocalKey(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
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

function geoToSvg(lat, lon) {
  const minLat = 40.595,
    maxLat = 40.89;
  const minLon = -8.785,
    maxLon = -8.615;
  const x = ((lon - minLon) / (maxLon - minLon)) * 600;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 420;
  return [Math.round(x), Math.round(y)];
}

const MIN_MAP_W = 420;
const MAX_MAP_W = 1100;
let mapView = { x: 0, y: 0, w: 600, h: 420 };
const BOUNDS = { minX: 0, maxX: 1550, minY: -220, maxY: 500 };

function clampView() {
  mapView.x = Math.max(
    BOUNDS.minX,
    Math.min(BOUNDS.maxX - mapView.w, mapView.x),
  );

  const boundsH = BOUNDS.maxY - BOUNDS.minY;
  if (mapView.h >= boundsH) {
    mapView.y = BOUNDS.minY;
  } else {
    mapView.y = Math.max(
      BOUNDS.minY,
      Math.min(BOUNDS.maxY - mapView.h, mapView.y),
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
  const t = I18N[currentLang];
  const peixes = items
    .map((i) => `<strong>${i.peixe}</strong> (${i.epoca})`)
    .join(" · ");
  const tipos = [...new Set(items.map((i) => i.tipo))].join(" · ");

  setSelectedPin(localName);

  popup.innerHTML = `
    <div class="mapa-popup-header">
      <div>
        <strong>${localName}</strong><br>
        <span style="color:var(--channel);font-size:0.8rem">${tipos}</span>
      </div>
      <button type="button" class="mapa-popup-close" aria-label="Fechar">✕</button>
    </div>
    <div>${peixes}</div>
    <button type="button" class="mapa-popup-btn">${t.verDetalhes}</button>
  `;
  popup.hidden = false;

  popup.querySelector(".mapa-popup-close").addEventListener("click", () => {
    popup.hidden = true;
    setSelectedPin(null);
  });

  popup.querySelector(".mapa-popup-btn").addEventListener("click", () => {
    popup.hidden = true;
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
  mapView.w = 480;
  mapView.h = 480 * (420 / 600);
  mapView.x = cx - mapView.w / 2;
  mapView.y = cy - mapView.h / 2 + 25;
  updateViewBox();

  openMapPopup(localName, items);
}

function initMap() {
  const box = $("mapa-pesqueiros");
  if (!box) return;

  box.innerHTML = `
    <svg id="mapa-svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" aria-label="Mapa da Ria de Aveiro" style="cursor:grab">
      <path class="mapa-terra" d="M 380,-400 L 1800,-400 L 1800,850 L 120,850 L 200,350 L 260,310 L 340,260 L 395,210 L 415,150 L 450,110 L 470,50 Z" />
      <path class="mapa-terra" d="M 365,-400 L 475,-400 L 445,0 L 420,95 L 365,175 L 330,235 L 250,295 L 145,342 L 112,346 L 118,325 L 210,245 L 295,140 Z" />
      <path class="mapa-terra" d="M 105,360 L 165,362 L 110,850 L 20,850 Z" />
      <path class="mapa-terra" d="M 355,195 L 385,190 L 380,225 L 345,235 Z" />
      <path class="mapa-terra" d="M 285,270 L 325,260 L 315,295 L 275,300 Z" />

      <!-- Cursos dos rios interiores (Rio Vouga, Rio Caima e Rio Águeda) -->
      <g fill="none" stroke="#6aa6c8" stroke-linecap="round" stroke-linejoin="round" opacity="0.88">
        <!-- Rio Vouga (desagua na Ria junto a Aveiro, passando por Ponte de Requeixo, Carvoeiro e Poço de Santiago) -->
        <path d="M 385,318 C 560,355 760,405 916,425 C 1040,395 1150,335 1243,295 C 1320,282 1385,276 1442,271 C 1510,262 1580,250 1650,240" stroke-width="5.5" />
        <!-- Rio Caima (passa em Telhadela e junta-se ao Vouga) -->
        <path d="M 1210,30 C 1195,95 1175,145 1174,183 C 1178,235 1195,275 1215,305" stroke-width="4" />
        <!-- Rio Águeda / Pateira (liga Óis da Ribeira / Requeixo ao baixo Vouga) -->
        <path d="M 916,425 C 938,438 952,445 962,447 C 1020,455 1090,468 1170,480" stroke-width="4" />
      </g>

      <!-- Símbolo minimalista do Norte no mar -->
      <g transform="translate(68, 72)" aria-hidden="true" opacity="0.72">
        <circle cx="0" cy="0" r="16" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.3" />
        <polygon points="0,-13 3.5,2 0,-1 -3.5,2" fill="#dc2626" />
        <polygon points="0,13 3.5,-2 0,1 -3.5,-2" fill="currentColor" fill-opacity="0.3" />
        <text x="0" y="-19" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" letter-spacing="0.06em">N</text>
      </g>

      <text class="mapa-label" x="45" y="160">OCEANO ATLÂNTICO</text>
      <text class="mapa-label" x="505" y="-164">Espinho</text>
      <text class="mapa-label" x="462" y="-70">Cortegaça</text>
      <text class="mapa-label" x="398" y="30">Furadouro</text>
      <text class="mapa-label" x="480" y="75">Ovar</text>
      <text class="mapa-label" x="505" y="130">Estarreja</text>
      <text class="mapa-label" x="445" y="210">Murtosa</text>
      <text class="mapa-label" x="285" y="182">Torreira</text>
      <text class="mapa-label" x="145" y="295">São Jacinto</text>
      <text class="mapa-label" x="395" y="315">Aveiro</text>
      <text class="mapa-label" x="245" y="395">Ílhavo / Barra</text>
      <text class="mapa-label" x="155" y="472">Costa Nova / Vagueira</text>
      <text class="mapa-label" x="835" y="405">Ponte de Requeixo</text>
      <text class="mapa-label" x="1180" y="275">Carvoeiro (Rio Vouga)</text>
      <text class="mapa-label" x="1365" y="252">Poço de Santiago (Vouga)</text>
      <text class="mapa-label" x="1192" y="180">Rio Caima (Telhadela)</text>
      <text class="mapa-label" x="978" y="468">Óis da Ribeira / Rio Águeda</text>

      <g id="mapa-pins"></g>
    </svg>
    <div style="position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:4px;z-index:3;">
      <button type="button" id="zoom-in" class="icon-btn" style="padding:0.25rem 0.55rem;" title="Aproximar">+</button>
      <button type="button" id="zoom-out" class="icon-btn" style="padding:0.25rem 0.55rem;" title="Afastar">−</button>
      <button type="button" id="zoom-reset" class="icon-btn" style="padding:0.25rem 0.45rem;font-size:0.75rem;" title="Repor">↺</button>
    </div>
    <div id="mapa-popup" class="mapa-popup" hidden></div>
  `;

  const svg = $("mapa-svg");

  function zoomBy(factor) {
    const newW = Math.min(MAX_MAP_W, Math.max(MIN_MAP_W, mapView.w * factor));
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
    mapView = { x: 0, y: 0, w: 600, h: 420 };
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
      setSelectedPin(null);
    }
  });
}

function updateMapMarkers(groups) {
  const pinsLayer = $("mapa-pins");
  const popup = $("mapa-popup");
  if (!pinsLayer) return;

  pinsLayer.innerHTML = "";
  if (popup) popup.hidden = true;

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

  if (visiblePoints.length > 0) {
    const hasInland = visiblePoints.some(([cx]) => cx > 750);
    const hasCoast = visiblePoints.some(([cx]) => cx <= 750);

    if (hasInland && !hasCoast) {
      const xs = visiblePoints.map((p) => p[0]);
      const ys = visiblePoints.map((p) => p[1]);
      const centerX = (Math.min(...xs) + Math.max(...xs)) / 2;
      const centerY = (Math.min(...ys) + Math.max(...ys)) / 2;
      mapView.w = 720;
      mapView.h = 720 * (420 / 600);
      mapView.x = centerX - mapView.w / 2;
      mapView.y = centerY - mapView.h / 2;
      updateViewBox();
    } else if (!hasInland && hasCoast && mapView.x > 450) {
      mapView = { x: 0, y: 0, w: 600, h: 420 };
      updateViewBox();
    } else {
      updateDynamicScaleElements();
    }
  } else {
    updateDynamicScaleElements();
  }
}
