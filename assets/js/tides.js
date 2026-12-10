// =========================================================
// MARÉS & LUAS: Cálculo harmónico (Aveiro / Figueira da Foz) e links locais
// =========================================================

function formatHourMinute(totalHours) {
  let h = Math.floor(totalHours) % 24;
  if (h < 0) h += 24;
  let m = Math.round((totalHours - Math.floor(totalHours)) * 60);
  if (m === 60) {
    m = 0;
    h = (h + 1) % 24;
  }
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// Constituintes harmónicas calibradas para o Porto de Aveiro (Barra)
// [velocidade (°/h), amplitude (m), ângulo astronómico J2000 V0 (°), fase local g (°)]
const AVEIRO_HARMONICS = [
  [28.9841042, 1.08, 124.2992, 75.115], // M2
  [30.0, 0.38, 0.0, 95.355], // S2
  [28.4397295, 0.22, -10.6641, 63.287], // N2
  [15.0410686, 0.08, 10.4661, 64.969], // K1
  [13.9430356, 0.07, -246.1669, 318.253], // O1
  [57.9682084, 0.06, 248.5984, 191.023], // M4
];

function getAveiroTideDerivative(hoursSince2000Utc) {
  const deg2rad = Math.PI / 180;
  let dh = 0;
  for (let i = 0; i < AVEIRO_HARMONICS.length; i++) {
    const [speed, amp, v0, g] = AVEIRO_HARMONICS[i];
    const angleRad = (v0 + speed * hoursSince2000Utc - g) * deg2rad;
    dh -= amp * (speed * deg2rad) * Math.sin(angleRad);
  }
  return dh;
}

function getMoonAndTideInfo(lang = "pt", distrito = "aveiro") {
  const isCoimbra = String(distrito || "").toLowerCase() === "coimbra";
  // A Figueira da Foz tem a maré cerca de 12-15 min mais cedo do que a Barra de Aveiro
  const offsetHours = isCoimbra ? -0.22 : 0;

  const now = new Date();
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const synodicMonth = 29.530588853 * 24 * 60 * 60 * 1000;
  const phaseRatio =
    ((((now.getTime() - knownNewMoon) % synodicMonth) + synodicMonth) %
      synodicMonth) /
    synodicMonth;

  const springTide =
    phaseRatio < 0.0625 ||
    phaseRatio >= 0.9375 ||
    (phaseRatio >= 0.4375 && phaseRatio < 0.5625);

  const epoch2000Utc = Date.UTC(2000, 0, 1, 0, 0, 0);
  const startOfDayLocal = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    0,
    0,
    0,
  );
  const startHoursUtc =
    (startOfDayLocal.getTime() - epoch2000Utc) / 3600000 - offsetHours;
  const nowHoursUtc = (now.getTime() - epoch2000Utc) / 3600000 - offsetHours;

  const events = [];
  let prevDh = null;
  for (let m = -30; m <= 24 * 60 + 30; m++) {
    const hUtc = startHoursUtc + m / 60;
    const curDh = getAveiroTideDerivative(hUtc);
    if (prevDh !== null) {
      if (prevDh > 0 && curDh <= 0) {
        const exactMin = m - 1 + prevDh / (prevDh - curDh);
        if (exactMin >= 0 && exactMin < 24 * 60) {
          events.push({ time: exactMin / 60, type: "HW" });
        }
      } else if (prevDh < 0 && curDh >= 0) {
        const exactMin = m - 1 + -prevDh / (curDh - prevDh);
        if (exactMin >= 0 && exactMin < 24 * 60) {
          events.push({ time: exactMin / 60, type: "LW" });
        }
      }
    }
    prevDh = curDh;
  }

  const curDhNow = getAveiroTideDerivative(nowHoursUtc);
  const dhIn15Min = getAveiroTideDerivative(nowHoursUtc + 0.25);
  const dh15MinAgo = getAveiroTideDerivative(nowHoursUtc - 0.25);

  let tideStatePt = "";
  let tideStateEn = "";
  let tideTipPt = "";
  let tideTipEn = "";

  if ((dh15MinAgo > 0 && dhIn15Min <= 0) || (curDhNow >= 0 && dhIn15Min < 0)) {
    tideStatePt = "Preia-mar (estofa) ⏸";
    tideStateEn = "High tide (slack) ⏸";
    tideTipPt =
      "Maré cheia parada (reponto): a corrente abranda antes de virar. Ótimo momento nos molhes, estuário e praias antes de começar a vazar.";
    tideTipEn =
      "High slack water: current slows down before turning. Great window along jetties, estuary, and beaches before the ebb starts.";
  } else if (
    (dh15MinAgo < 0 && dhIn15Min >= 0) ||
    (curDhNow <= 0 && dhIn15Min > 0)
  ) {
    tideStatePt = "Baixa-mar (estofa) ⏸";
    tideStateEn = "Low tide (slack) ⏸";
    tideTipPt =
      "Maré vazia parada (reponto): água no nível mínimo. Bom para pescar nos fundões e canais principais e preparar a enchente.";
    tideTipEn =
      "Low slack water: water at its lowest level. Good for deep channels and preparing for the incoming flood.";
  } else if (curDhNow < 0) {
    tideStatePt = "Maré a vazar (a descer) ↘";
    tideStateEn = "Ebbing tide (falling) ↘";
    tideTipPt =
      "A água está a sair para o mar, arrastando alimento. Muito produtivo junto à barra, estuário, pontes e molhes.";
    tideTipEn =
      "Water is draining out to sea, carrying bait. Very productive near the inlet, estuary, bridges, and jetties.";
  } else {
    tideStatePt = "Maré a encher (a subir) ↗";
    tideStateEn = "Flooding tide (rising) ↗";
    tideTipPt =
      "Água limpa e oxigenada a entrar pela barra e praias, trazendo peixe para comer nos baixios e rebentação.";
    tideTipEn =
      "Fresh, oxygenated water pushing into the inlet and surf, bringing feeding fish onto flats and sandbars.";
  }

  const scheduleParts = events.map((ev) => {
    const hhmm = formatHourMinute(ev.time);
    if (ev.type === "HW") {
      return lang === "pt" ? `Preia-mar ${hhmm}` : `High water ${hhmm}`;
    }
    return lang === "pt" ? `Baixa-mar ${hhmm}` : `Low water ${hhmm}`;
  });

  const amplitudePt = springTide ? "Marés vivas" : "Marés mortas / intermédias";
  const amplitudeEn = springTide ? "Spring tides" : "Neap / moderate tides";

  const amplitudeTipPt = springTide
    ? "Maré mais forte (Lua Nova / Cheia): correntes intensas e fundos remexidos atraem mais peixe (robalo, dourada), mas exige chumbadas pesadas e atenção às algas."
    : "Maré mais calma (Quarto Crescente / Minguante): corrente fraca a moderada e água mais limpa; permite pescar com chumbadas leves, mas com menos movimento de peixe.";

  const amplitudeTipEn = springTide
    ? "Stronger tide (New / Full Moon): heavy currents stir up food and trigger more fish activity, but require heavier sinkers and watching for weed drift."
    : "Calmer tide (Quarter Moons): weak-to-moderate current and clearer water; lets you fish lighter sinkers, though fish activity is steadier/slower.";

  if (isCoimbra) {
    return {
      amplitudeLabel: lang === "pt" ? amplitudePt : amplitudeEn,
      amplitudeTip: lang === "pt" ? amplitudeTipPt : amplitudeTipEn,
      tideLabel: lang === "pt" ? tideStatePt : tideStateEn,
      tideTip: lang === "pt" ? tideTipPt : tideTipEn,
      scheduleText:
        scheduleParts.length > 0
          ? (lang === "pt" ? "Marés hoje: " : "Today's tides: ") +
            scheduleParts.join(" · ")
          : "",
      note:
        lang === "pt"
          ? "Ref. Porto da Figueira da Foz (Barra / Cabedelo) · Quiaios/Tocha ~ +5 min · Praia de Mira ~ +10 min · Cais da Gala ~ +15 min"
          : "Ref. Port of Figueira da Foz (Inlet / Cabedelo) · Quiaios/Tocha ~ +5 min · Praia de Mira ~ +10 min · Cais da Gala ~ +15 min",
      linkText:
        lang === "pt"
          ? "Tábua de Marés Figueira da Foz ↗"
          : "Figueira da Foz Tide Table ↗",
      linkUrl: "https://tabuademares.com/pt/coimbra/figueira-da-foz#_mares",
      seaLinkText:
        lang === "pt" ? "Ondulação & Vento (IPMA) ↗" : "Swell & Wind (IPMA) ↗",
      seaLinkUrl:
        "https://www.ipma.pt/pt/otempo/prev.localidade.hora/#Coimbra&Figueira%20da%20Foz",
    };
  }

  return {
    amplitudeLabel: lang === "pt" ? amplitudePt : amplitudeEn,
    amplitudeTip: lang === "pt" ? amplitudeTipPt : amplitudeTipEn,
    tideLabel: lang === "pt" ? tideStatePt : tideStateEn,
    tideTip: lang === "pt" ? tideTipPt : tideTipEn,
    scheduleText:
      scheduleParts.length > 0
        ? (lang === "pt" ? "Marés hoje: " : "Today's tides: ") +
          scheduleParts.join(" · ")
        : "",
    note:
      lang === "pt"
        ? "Ref. Porto de Aveiro (Barra / S. Jacinto) · Espinho/Furadouro ~ -10 min · Murtosa/Bico ~ +45 min · Ovar/Carregal ~ +75 min"
        : "Ref. Port of Aveiro (Inlet / S. Jacinto) · Espinho/Furadouro ~ -10 min · Murtosa/Bico ~ +45 min · Ovar/Carregal ~ +75 min",
    linkText: lang === "pt" ? "Tábua de Marés Aveiro ↗" : "Aveiro Tide Table ↗",
    linkUrl: "https://tabuademares.com/pt/aveiro/aveiro#_mares",
    seaLinkText:
      lang === "pt" ? "Ondulação & Vento (IPMA) ↗" : "Swell & Wind (IPMA) ↗",
    seaLinkUrl:
      "https://www.ipma.pt/pt/otempo/prev.localidade.hora/#Aveiro&Praia%20de%20S%C3%A3o%20Jacinto",
  };
}

const RIVER_LOCAL_KEYS = [
  "rio vouga",
  "rio caima",
  "rio agueda",
  "poco de santiago",
  "ponte de requeixo",
  "rio mondego",
  "lagoa de mira",
  "lagoa dos cedros",
  "acude-ponte",
  "acude ponte",
  "montemor-o-velho",
  "montemor o velho",
  "penacova",
  "livraria do mondego",
  "pateira de fermentelos"
];

function isRiverLocal(localName) {
  const normalized = (localName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return RIVER_LOCAL_KEYS.some((k) => normalized.includes(k));
}

const TIDE_SLUG_RULES = [
  // Aveiro
  { keys: ["meia laranja"], region: "aveiro", slug: "aveiro" },
  { keys: ["carregal"], region: "aveiro", slug: "carregal" },
  { keys: ["varela"], region: "aveiro", slug: "varela" },
  { keys: ["torreira", "bestida"], region: "aveiro", slug: "torreira" },
  {
    keys: ["sao jacinto", "quebramar norte"],
    region: "aveiro",
    slug: "sao-jacinto",
  },
  {
    keys: ["costa nova", "praia da barra", "quebramar sul"],
    region: "aveiro",
    slug: "costa-nova",
  },
  { keys: ["vagueira"], region: "aveiro", slug: "vagueira" },
  {
    keys: ["praia do areao", "areao"],
    region: "coimbra",
    slug: "areao",
  },
  { keys: ["furadouro", "tijosa"], region: "aveiro", slug: "furadouro" },
  { keys: ["esmoriz", "cortegaca"], region: "aveiro", slug: "esmoriz" },
  { keys: ["espinho"], region: "aveiro", slug: "espinho" },
  {
    keys: ["cais do bico", "mourao", "pardelhas", "cova do chegado"],
    region: "aveiro",
    slug: "cais-do-bico",
  },
  {
    keys: ["pardilho", "ribeira da aldeia"],
    region: "aveiro",
    slug: "pardilho",
  },
  { keys: ["ovar", "torrao"], region: "aveiro", slug: "ovar" },
  { keys: ["estarreja"], region: "aveiro", slug: "estarreja" },
  { keys: ["salreu"], region: "aveiro", slug: "salreu" },
  { keys: ["canelas"], region: "aveiro", slug: "canelas" },
  { keys: ["cacia"], region: "aveiro", slug: "cacia" },
  { keys: ["esgueira"], region: "aveiro", slug: "esgueira" },
  { keys: ["vista alegre"], region: "aveiro", slug: "vista-alegre" },
  { keys: ["gafanha do carmo"], region: "aveiro", slug: "gafanha-do-carmo" },
  { keys: ["cais comercial"], region: "aveiro", slug: "cais-comercial" },
  { keys: ["cais da pedra"], region: "aveiro", slug: "cais-da-pedra" },
  { keys: ["ponte cais"], region: "aveiro", slug: "ponte-cais-n-2" },
  { keys: ["lota"], region: "aveiro", slug: "lota" },
  { keys: ["miradouro"], region: "aveiro", slug: "miradouro" },
  { keys: ["moranzel"], region: "aveiro", slug: "moranzel" },
  { keys: ["parrachil"], region: "aveiro", slug: "parrachil" },
  { keys: ["puxadouro"], region: "aveiro", slug: "puxadouro" },
  { keys: ["manchao"], region: "aveiro", slug: "ribeira-do-manchao" },
  { keys: ["vala rainha"], region: "aveiro", slug: "vala-rainha" },
  { keys: ["boco"], region: "aveiro", slug: "boco" },
  // Coimbra
  {
    keys: ["praia de mira", "poco da cruz"],
    region: "coimbra",
    slug: "mira",
  },
  {
    keys: ["praia da tocha", "tocha"],
    region: "coimbra",
    slug: "tocha",
  },
  {
    keys: ["quiaios", "cabo mondego"],
    region: "coimbra",
    slug: "quiaios",
  },
  {
    keys: ["praia do seixo", "seixo", "palheiros de mira"],
    region: "coimbra",
    slug: "seixo",
  },
  {
    keys: [
      "figueira da foz",
      "buarcos",
      "cabedelo",
      "cais da gala",
      "estuario do mondego",
      "leirosa",
      "costa de lavos",
      "marinha das ondas",
    ],
    region: "coimbra",
    slug: "figueira-da-foz",
  },
];

function getLocalTideUrl(localName) {
  if (isRiverLocal(localName)) return "";

  const normalized = (localName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  const match = TIDE_SLUG_RULES.find((rule) =>
    rule.keys.some((k) => normalized.includes(k)),
  );
  const region = match ? match.region : "aveiro";
  const slug = match ? match.slug : "aveiro";
  return `https://tabuademares.com/pt/${region}/${slug}#_mares`;
}

function hideRiverTideButtons(root = document) {
  const links = root.querySelectorAll(
    'a[href*="tabuademares.com"], a[href=""]',
  );
  links.forEach((a) => {
    if (a.closest("#tide-moon-bar")) return;
    const card = a.closest("article, .card, .local-card, section, li, div");
    const cardText = card ? card.textContent : "";
    const href = a.getAttribute("href") || "";
    if (href === "" || isRiverLocal(cardText)) {
      a.remove();
    }
  });
}

if (typeof document !== "undefined") {
  const observer = new MutationObserver(() => hideRiverTideButtons(document));
  if (document.body) {
    hideRiverTideButtons(document);
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      hideRiverTideButtons(document);
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }
}

function renderTideBar(anchorEl) {
  if (!anchorEl) return;

  let bar = document.getElementById("tide-moon-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "tide-moon-bar";
    bar.className = "tide-moon-bar";
    anchorEl.insertAdjacentElement("afterend", bar);
  }

  const lang = typeof currentLang !== "undefined" ? currentLang : "pt";
  const distrito =
    typeof currentDistrito !== "undefined" ? currentDistrito : "aveiro";
  const info = getMoonAndTideInfo(lang, distrito);

  bar.innerHTML = `
    <div class="tide-moon-info">
      <div class="tide-moon-badges">
        <span class="tide-badge-wrap" tabindex="0" title="${info.tideTip}">
          <span class="tide-pill">🌊 ${info.tideLabel}</span>
          <span class="tide-badge-tip" role="tooltip">${info.tideTip}</span>
        </span>
        <span class="tide-badge-wrap" tabindex="0" title="${info.amplitudeTip}">
          <span class="tide-pill">🌓 ${info.amplitudeLabel}</span>
          <span class="tide-badge-tip" role="tooltip">${info.amplitudeTip}</span>
        </span>
      </div>
      ${
        info.scheduleText
          ? `<div class="tide-schedule">${info.scheduleText}</div>`
          : ""
      }
      <div class="tide-note">${info.note}</div>
    </div>
    <div class="tide-moon-link" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
      <a href="${info.linkUrl}" target="_blank" rel="noopener noreferrer" class="equip-decathlon-link">${info.linkText}</a>
      <a href="${info.seaLinkUrl}" target="_blank" rel="noopener noreferrer" class="equip-decathlon-link">${info.seaLinkText}</a>
    </div>
  `;
}
