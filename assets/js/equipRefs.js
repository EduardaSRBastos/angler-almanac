let tooltipHideTimer = null;
let tooltipLockedTrigger = null;

const EQUIP_EXTRA_MATCHES = {
  // Iscos (IDs de baitsData.js)
  caranguejo: [
    "crab",
    "crabs",
    "green crab",
    "swimming crab",
    "peeler crab",
    "caranguejo-verde",
    "caranguejo verde",
    "caranguejo-pilado",
    "caranguejo pilado",
  ],
  casulo: ["ragworm", "ragworms", "casulo", "casulos"],
  camarinha: [
    "shrimp",
    "shrimps",
    "prawn",
    "prawns",
    "small shrimp",
    "live prawn",
    "camarão",
    "camarao",
    "camarinha",
  ],
  berbigao: [
    "cockle",
    "cockles",
    "mussel",
    "mussels",
    "clam",
    "clams",
    "berbigão",
    "berbigao",
    "mexilhão",
    "mexilhao",
    "amêijoa",
    "ameijoa",
  ],
  "choco-lula": [
    "squid",
    "squids",
    "cuttlefish",
    "squid strip",
    "squid strips",
    "lula",
    "choco",
    "tira de lula",
    "tiras de lula",
  ],
  sardinha: [
    "sardine",
    "sardines",
    "mackerel",
    "mackerels",
    "sardinha",
    "cavala",
  ],
  tita: [
    "lugworm",
    "lugworms",
    "blow lug",
    "peanut worm",
    "tita",
    "bibi",
    "minhoca-da-lama",
    "minhoca da lama",
    "minhoca de lama",
    "minhocas da lama",
    "minhoca-do-lodo",
    "minhoca do lodo",
  ],
  "minhoca-terra-astico": [
    "earthworm",
    "earthworms",
    "nightcrawler",
    "maggot",
    "maggots",
    "asticot",
    "minhoca-da-terra",
    "minhoca da terra",
    "minhoca de terra",
    "minhocas da terra",
    "minhocas de terra",
    "larva de mosca",
    "larvas de mosca",
  ],
  "pao-massa": [
    "bread",
    "bread flake",
    "bread crust",
    "paste",
    "dough",
    "fishing paste",
    "pão",
    "pao",
    "miolo de pão",
    "côdea de pão",
    "massa",
    "massa de pesca",
  ],
  "milho-boilies-rio": [
    "sweetcorn",
    "corn",
    "boilie",
    "boilies",
    "milho",
    "milho doce",
  ],
  lingueirao: ["razor clam", "razor clams", "lingueirão", "lingueirao"],
  "americano-jumbo": [
    "bloodworm",
    "bloodworms",
    "americano",
    "minhoca de sangue",
    "minhoca-de-sangue",
  ],
  coreano: [
    "korean ragworm",
    "korean worm",
    "coreana",
    "coreano",
    "minhoca coreana",
    "minhoca-coreana",
  ],
  bomboca: ["bomboca", "bomboca clam"],

  // Amostras (IDs reais de luresData.js)
  minnow: [
    "minnow",
    "minnows",
    "small minnow",
    "pequeno minnow",
    "jerkbait",
    "jerkbaits",
  ],
  vinil: [
    "soft plastic",
    "soft plastics",
    "heavy soft plastic",
    "micro soft plastic",
    "soft lure",
    "soft lures",
    "shad",
    "shads",
    "grub",
    "grubs",
    "senko",
    "vinil",
    "vinis",
    "vinil pesado",
    "micro-vinil",
  ],
  passeante: [
    "topwater",
    "topwaters",
    "popper",
    "poppers",
    "stickbait",
    "walking bait",
    "passeante",
    "passeantes",
  ],
  crankbait: ["crankbait", "crankbaits", "spinnerbait", "spinnerbaits"],
  sabiki: ["sabiki", "metralha"],
  colher: [
    "colher",
    "colheres",
    "colher rotativa",
    "pequena colher",
    "spoon",
    "spoons",
    "small spoon",
    "spinner",
    "spinners",
    "casting jig",
    "casting jigs",
    "metal jig",
    "metal jigs",
    "micro jig",
    "micro jigs",
    "jig",
    "jigs",
  ],
  toneira: [
    "squid jig",
    "squid jigs",
    "squid-jig",
    "squid-jigs",
    "egi",
    "eging",
    "toneira",
    "toneiras",
    "palhaço",
    "palhaços",
    "palhaço (toneira)",
  ],
};

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stripHtmlTags(str) {
  if (!str) return "";
  return String(str)
    .replace(/<a\b[^>]*>?/gi, "")
    .replace(/<\/a>/gi, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function normalizeRefText(str) {
  return stripHtmlTags(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/s$/, "")
    .trim();
}

function getItemMatchTerms(item, extraLangs = []) {
  const terms = new Set();
  if (Array.isArray(item.matches)) {
    item.matches.forEach((m) => m && terms.add(m.trim()));
  }
  if (item.id && Array.isArray(EQUIP_EXTRA_MATCHES[item.id])) {
    EQUIP_EXTRA_MATCHES[item.id].forEach((m) => m && terms.add(m.trim()));
  }
  const nameObj = item.name || item.nome || {};
  [...extraLangs, nameObj.pt, nameObj.en, item.nomeAlt].forEach((n) => {
    if (!n) return;
    const clean = stripHtmlTags(n)
      .replace(/\s*\([^)]*\)/g, "")
      .trim();
    if (clean.length >= 3) terms.add(clean);
    clean.split(/\s*\/\s*/).forEach((p) => {
      const trimmed = p.trim();
      if (trimmed.length >= 3) terms.add(trimmed);
    });
  });
  return Array.from(terms).sort((a, b) => b.length - a.length);
}

function getAllKnownSpeciesTerms() {
  const terms = new Set();
  const addLabel = (raw) => {
    if (!raw) return;
    const clean = stripHtmlTags(raw)
      .replace(/\s*\([^)]*\)/g, "")
      .trim();
    if (!clean) return;
    terms.add(clean);
    clean.split(/\s*\/\s*/).forEach((part) => {
      const p = part.trim();
      if (p.length >= 3) {
        terms.add(p);
        const firstWord = p.split(/[-\s]+/)[0];
        if (firstWord && firstWord.length >= 4) {
          terms.add(firstWord);
        }
      }
    });
  };

  if (typeof SPECIES_DATA !== "undefined" && Array.isArray(SPECIES_DATA)) {
    SPECIES_DATA.forEach((sp) => {
      if (sp.nome) {
        addLabel(sp.nome.pt);
        addLabel(sp.nome.en);
      }
    });
  }

  if (typeof rows !== "undefined" && Array.isArray(rows)) {
    rows.forEach((r) => addLabel(r.peixe));
  }

  const sel = document.getElementById("peixe");
  if (sel) {
    Array.from(sel.options).forEach((opt) => {
      if (opt.value) addLabel(opt.value);
    });
  }

  return Array.from(terms);
}

function isAlsoFishSpecies(term) {
  const normTerm = normalizeRefText(term);
  if (!normTerm || normTerm.length < 3) return false;

  const speciesTerms = getAllKnownSpeciesTerms();
  return speciesTerms.some((spTerm) => {
    const p = normalizeRefText(spTerm);
    return (
      p === normTerm ||
      p.startsWith(`${normTerm}-`) ||
      p.startsWith(`${normTerm} `) ||
      normTerm.startsWith(`${p}-`) ||
      normTerm.startsWith(`${p} `)
    );
  });
}

function formatSpeciesWithLinks(text) {
  if (!text || text === "—") return text || "";
  const speciesTerms = getAllKnownSpeciesTerms()
    .filter((t) => t.length >= 3)
    .sort((a, b) => b.length - a.length);

  if (!speciesTerms.length) return String(text);

  const parts = String(text).split(/(<[^>]+>)/g);
  return parts
    .map((part) => {
      if (part.startsWith("<")) return part;
      const placeholders = [];
      const pattern = new RegExp(
        `(?<![\\wÀ-ÿ])(${speciesTerms.map(escapeRegExp).join("|")})(?:es|s)?(?![\\wÀ-ÿ])`,
        "gi",
      );
      const replaced = part.replace(pattern, (match) => {
        const idx = placeholders.length;
        placeholders.push(
          `<button type="button" class="amostra-ref species-ref" data-species-name="${match}">${match}</button>`,
        );
        return `@@SPECIESREF_${idx}@@`;
      });
      return replaced.replace(
        /@@SPECIESREF_(\d+)@@/g,
        (_, idx) => placeholders[Number(idx)],
      );
    })
    .join("");
}

function buildEquipRefEntries(lang) {
  const activeLang =
    lang || (typeof currentLang !== "undefined" ? currentLang : "pt");
  const entries = [];
  const addTerms = (subtab, item) => {
    const nameObj = item.name || item.nome || {};
    const rawTerms = new Set(getItemMatchTerms(item, [nameObj[activeLang]]));

    if (subtab === "nos") {
      [nameObj[activeLang], nameObj.pt, nameObj.en].forEach((n) => {
        if (!n) return;
        const clean = stripHtmlTags(n)
          .replace(/\s*\([^)]*\)/g, "")
          .trim();
        const withoutPrefix = clean
          .replace(/^Nó\s+(de\s+|do\s+|da\s+)?/i, "")
          .replace(/\s+Knot$/i, "")
          .trim();
        if (
          withoutPrefix &&
          withoutPrefix.length >= 4 &&
          !/^correr$/i.test(withoutPrefix)
        ) {
          rawTerms.add(withoutPrefix);
        }
      });
    }

    rawTerms.forEach((term) => {
      if (term.length >= 3) {
        entries.push({ subtab, id: item.id, term });
      }
    });
  };

  if (typeof EQUIP_DATA !== "undefined") {
    (EQUIP_DATA.amostras || []).forEach((item) => addTerms("amostras", item));
    (EQUIP_DATA.iscos || []).forEach((item) => addTerms("iscos", item));
    (EQUIP_DATA.nos || []).forEach((item) => addTerms("nos", item));
    (EQUIP_DATA.montagens || []).forEach((item) => addTerms("montagens", item));
  }

  entries.sort((a, b) => b.term.length - a.term.length);
  return entries;
}

function formatAmostraWithLinks(text) {
  if (!text || text === "—") return text;
  const lang = typeof currentLang !== "undefined" ? currentLang : "pt";
  const combinedPairs = [];

  if (typeof EQUIP_DATA !== "undefined" && Array.isArray(EQUIP_DATA.amostras)) {
    EQUIP_DATA.amostras.forEach((item) => {
      getItemMatchTerms(item).forEach((term) => {
        combinedPairs.push({ subtab: "amostras", id: item.id, term });
      });
    });
  }

  if (typeof EQUIP_DATA !== "undefined" && Array.isArray(EQUIP_DATA.iscos)) {
    EQUIP_DATA.iscos.forEach((item) => {
      const nameObj = item.nome || item.name || {};
      getItemMatchTerms(item, [nameObj[lang]]).forEach((term) => {
        combinedPairs.push({ subtab: "iscos", id: item.id, term });
      });
    });
  }

  if (!combinedPairs.length) return String(text);

  // Ordenar por tamanho decrescente entre AMBOS (amostras + iscos) para que
  // "squid jig" ganhe sempre a "squid" e "jig" isolados
  combinedPairs.sort((a, b) => b.term.length - a.term.length);

  const parts = String(text).split(/(<[^>]+>)/g);
  return parts
    .map((part) => {
      if (part.startsWith("<")) return part;
      let seg = part;
      const placeholders = [];

      combinedPairs.forEach(({ subtab, id, term }) => {
        const pattern = new RegExp(
          `(?<![\\wÀ-ÿ])(${escapeRegExp(term)})(?:es|s)?(?![\\wÀ-ÿ])`,
          "gi",
        );
        seg = seg.replace(pattern, (match) => {
          const idx = placeholders.length;
          const dualAttr = isAlsoFishSpecies(match)
            ? ` data-dual-species="${match}"`
            : "";
          placeholders.push(
            `<button type="button" class="amostra-ref" data-equip-subtab="${subtab}" data-amostra-id="${id}"${dualAttr}>${match}</button>`,
          );
          return `@@EQUIPCOMBINED_${idx}@@`;
        });
      });

      return seg.replace(
        /@@EQUIPCOMBINED_(\d+)@@/g,
        (_, idx) => placeholders[Number(idx)],
      );
    })
    .join("");
}

function formatMontagemWithLinks(text, lang) {
  const activeLang =
    lang || (typeof currentLang !== "undefined" ? currentLang : "pt");
  if (text && typeof text === "object") {
    text = text[activeLang] || text.pt || "";
  }
  if (typeof text !== "string" || !text || text === "—") return text || "";

  const entries = buildEquipRefEntries(activeLang);
  if (!entries.length) return text;

  const parts = text.split(/(<[^>]+>)/g);
  return parts
    .map((part) => {
      if (part.startsWith("<")) return part;
      let seg = part;
      const placeholders = [];

      entries.forEach(({ subtab, id, term }) => {
        const isKnot = subtab === "nos";
        const startsWithNo = /^n[óo]\b/i.test(term);
        const prefixGuard = isKnot
          ? !startsWithNo
            ? "(?<!\\b(?:b[óo]ia|chumbada|montagem|sistema|linha|anzol|fio)\\s+(?:de\\s+|do\\s+|da\\s+)?)"
            : ""
          : subtab === "montagens"
            ? "(?<!\\b(?:cana|canas|rod|rods|carreto|reel|t[ée]cnica|technique)\\s+(?:de\\s+|do\\s+|da\\s+|for\\s+)?)"
            : "";

        const pattern = new RegExp(
          `${prefixGuard}(?<![\\wÀ-ÿ])(${escapeRegExp(term)})(?:es|s)?(?![\\wÀ-ÿ])`,
          "gi",
        );

        seg = seg.replace(pattern, (match) => {
          const idx = placeholders.length;
          const dualAttr = isAlsoFishSpecies(match)
            ? ` data-dual-species="${match}"`
            : "";
          placeholders.push(
            `<button type="button" class="amostra-ref equip-ref" data-equip-subtab="${subtab}" data-amostra-id="${id}"${dualAttr}>${match}</button>`,
          );
          return `@@EQUIPREF_${idx}@@`;
        });
      });

      return seg.replace(
        /@@EQUIPREF_(\d+)@@/g,
        (_, idx) => placeholders[Number(idx)],
      );
    })
    .join("");
}

function getOrCreateTooltip() {
  let tip = document.getElementById("amostra-tooltip");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "amostra-tooltip";
    tip.className = "amostra-tooltip";
    tip.setAttribute("role", "tooltip");
    tip.hidden = true;
    document.body.appendChild(tip);

    tip.addEventListener("mouseenter", () => {
      clearTimeout(tooltipHideTimer);
    });
    tip.addEventListener("mouseleave", () => {
      if (!tooltipLockedTrigger) {
        hideAmostraTooltip();
      }
    });
  }
  return tip;
}

function positionTooltip(tip, triggerEl) {
  const rect = triggerEl.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return;

  const tipRect = tip.getBoundingClientRect();
  let top = rect.top + window.scrollY - tipRect.height - 10;
  if (top < window.scrollY + 8) {
    top = rect.bottom + window.scrollY + 10;
  }
  let left = rect.left + window.scrollX + rect.width / 2 - tipRect.width / 2;
  left = Math.max(12, Math.min(left, window.innerWidth - tipRect.width - 12));

  tip.style.top = `${top}px`;
  tip.style.left = `${left}px`;
}

function showAmostraTooltip(
  triggerEl,
  amostraId,
  subtab = "amostras",
  isDualExpanded = false,
) {
  const list =
    (typeof EQUIP_DATA !== "undefined" && EQUIP_DATA[subtab]) ||
    (typeof EQUIP_DATA !== "undefined" && EQUIP_DATA.amostras) ||
    [];
  const item = list.find((a) => a.id === amostraId);
  if (!item) return;

  clearTimeout(tooltipHideTimer);
  const tip = getOrCreateTooltip();
  const lang = typeof currentLang !== "undefined" ? currentLang : "pt";
  const titleObj = item.name || item.nome || {};
  const cleanTitle = stripHtmlTags(titleObj[lang] || titleObj.pt || "");
  const summaryText =
    (item.short && (item.short[lang] || item.short.pt)) ||
    (item.desc && (item.desc[lang] || item.desc.pt)) ||
    (item.quandoUsar && (item.quandoUsar[lang] || item.quandoUsar.pt)) ||
    "";

  const dualSpecies =
    triggerEl.dataset.dualSpecies ||
    (isAlsoFishSpecies(triggerEl.textContent)
      ? triggerEl.textContent.trim()
      : "");

  const svgHtml = item.svg
    ? `<div class="amostra-tooltip-svg">${item.svg}</div>`
    : "";

  const equipDestLabel =
    subtab === "iscos"
      ? lang === "pt"
        ? "Isco Natural"
        : "Natural Bait"
      : subtab === "amostras"
        ? lang === "pt"
          ? "Amostra"
          : "Lure"
        : subtab === "nos"
          ? lang === "pt"
            ? "Nó"
            : "Knot"
          : lang === "pt"
            ? "Montagem"
            : "Rig";

  if (dualSpecies && isDualExpanded) {
    tooltipLockedTrigger = triggerEl;
    const spotsLabel = lang === "pt" ? "Pesqueiros:" : "Fishing Spots:";
    const spotsLinkText =
      lang === "pt"
        ? `Ver pesqueiros de ${dualSpecies} →`
        : `View spots for ${dualSpecies} →`;
    const equipLinkText = `${cleanTitle} →`;

    tip.innerHTML = `
      ${svgHtml}
      <div class="amostra-tooltip-body">
        <strong>${cleanTitle}</strong>
        <p>${summaryText}</p>
        <div class="amostra-tooltip-choices" style="display:flex;flex-direction:column;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(128,128,128,0.25);">
          <button type="button" class="amostra-tooltip-choice-btn" data-dual-action="species" data-species="${dualSpecies}" style="background:none;border:none;padding:2px 0;text-align:left;cursor:pointer;color:inherit;font:inherit;font-size:0.84rem;">
            <strong style="opacity:0.85;">${spotsLabel}</strong> <span class="amostra-tooltip-hint" style="display:inline;text-decoration:underline;">${spotsLinkText}</span>
          </button>
          <button type="button" class="amostra-tooltip-choice-btn" data-dual-action="equip" data-id="${amostraId}" data-subtab="${subtab}" style="background:none;border:none;padding:2px 0;text-align:left;cursor:pointer;color:inherit;font:inherit;font-size:0.84rem;">
            <strong style="opacity:0.85;">${equipDestLabel}:</strong> <span class="amostra-tooltip-hint" style="display:inline;text-decoration:underline;">${equipLinkText}</span>
          </button>
        </div>
      </div>
    `;
  } else {
    const hintText = dualSpecies
      ? lang === "pt"
        ? "Clica para escolher Pesqueiros ou Isco →"
        : "Click to choose Spots or Bait →"
      : subtab === "nos"
        ? lang === "pt"
          ? "Clica para ver este nó →"
          : "Click to view this knot →"
        : subtab === "montagens"
          ? lang === "pt"
            ? "Clica para ver esta montagem →"
            : "Click to view this rig →"
          : subtab === "iscos"
            ? lang === "pt"
              ? "Clica para ver este isco →"
              : "Click to view this bait →"
            : subtab === "amostras"
              ? lang === "pt"
                ? "Clica para ver esta amostra →"
                : "Click to view this lure →"
              : lang === "pt"
                ? "Clica para ver no guia →"
                : "Click to view in guide →";

    tip.innerHTML = `
      ${svgHtml}
      <div class="amostra-tooltip-body">
        <strong>${cleanTitle}</strong>
        <p>${summaryText}</p>
        <span class="amostra-tooltip-hint">${hintText}</span>
      </div>
    `;
  }

  tip.hidden = false;
  positionTooltip(tip, triggerEl);
}

function hideAmostraTooltip(delay = 140, force = false) {
  if (!force && tooltipLockedTrigger) return;
  clearTimeout(tooltipHideTimer);
  tooltipHideTimer = setTimeout(() => {
    const tip = document.getElementById("amostra-tooltip");
    if (tip) tip.hidden = true;
    tooltipLockedTrigger = null;
  }, delay);
}

function jumpToAmostra(amostraId, targetSubtab = "amostras") {
  tooltipLockedTrigger = null;
  hideAmostraTooltip(0, true);

  if (typeof skipNextScrollToTop !== "undefined") {
    skipNextScrollToTop = true;
  }

  if (typeof activateMainTab === "function") {
    activateMainTab("equipamento");
  } else {
    const equipTab = document.getElementById("tab-equipamento");
    if (equipTab) equipTab.click();
  }

  currentEquipSubtab = targetSubtab;
  sessionStorage.setItem("almanac-equip-subtab", currentEquipSubtab);

  if (targetSubtab === "nos") {
    const knotItem = (EQUIP_DATA.nos || []).find((n) => n.id === amostraId);
    if (knotItem) {
      if (
        currentKnotCategory !== "todos" &&
        knotItem.category !== currentKnotCategory
      ) {
        currentKnotCategory = "todos";
        sessionStorage.setItem("almanac-knot-cat", "todos");
      }
      if (
        currentKnotDifficulty !== "todos" &&
        knotItem.difficulty !== currentKnotDifficulty
      ) {
        currentKnotDifficulty = "todos";
        sessionStorage.setItem("almanac-knot-diff", "todos");
      }
    }
  }

  if (targetSubtab === "iscos" && typeof currentIscoCategory !== "undefined") {
    const iscoItem = (EQUIP_DATA.iscos || []).find((i) => i.id === amostraId);
    if (
      iscoItem &&
      currentIscoCategory !== "todos" &&
      iscoItem.categoria !== currentIscoCategory
    ) {
      currentIscoCategory = "todos";
      sessionStorage.setItem("almanac-isco-cat", "todos");
    }
  }

  renderEquipamento();

  if (typeof syncStickyHeights === "function") {
    syncStickyHeights();
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (typeof syncStickyHeights === "function") {
        syncStickyHeights();
      }
      const card = document.getElementById(`equip-${amostraId}`);
      if (!card) return;
      card.scrollIntoView({ behavior: "smooth", block: "start" });
      card.classList.remove("destaque");
      void card.offsetWidth;
      card.classList.add("destaque");
      setTimeout(() => card.classList.remove("destaque"), 2200);
    });
  });
}

document.addEventListener("mouseover", (e) => {
  if (tooltipLockedTrigger) return;
  const btn = e.target.closest(".amostra-ref");
  if (btn && !btn.classList.contains("species-ref")) {
    showAmostraTooltip(
      btn,
      btn.dataset.amostraId,
      btn.dataset.equipSubtab || "amostras",
      false,
    );
  }
});

document.addEventListener("mouseout", (e) => {
  if (tooltipLockedTrigger) return;
  const btn = e.target.closest(".amostra-ref");
  if (btn && !btn.classList.contains("species-ref")) {
    hideAmostraTooltip();
  }
});

document.addEventListener("focusin", (e) => {
  if (tooltipLockedTrigger) return;
  const btn = e.target.closest(".amostra-ref");
  if (btn && !btn.classList.contains("species-ref")) {
    showAmostraTooltip(
      btn,
      btn.dataset.amostraId,
      btn.dataset.equipSubtab || "amostras",
      false,
    );
  }
});

document.addEventListener("focusout", (e) => {
  if (tooltipLockedTrigger) return;
  const btn = e.target.closest(".amostra-ref");
  if (btn && !btn.classList.contains("species-ref")) {
    hideAmostraTooltip(0);
  }
});

document.addEventListener(
  "click",
  (e) => {
    const choiceBtn = e.target.closest(".amostra-tooltip-choice-btn");
    if (choiceBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const action = choiceBtn.dataset.dualAction;
      tooltipLockedTrigger = null;
      hideAmostraTooltip(0, true);

      if (action === "species") {
        if (typeof window.jumpToSpecies === "function") {
          window.jumpToSpecies(choiceBtn.dataset.species);
        }
      } else if (action === "equip") {
        jumpToAmostra(
          choiceBtn.dataset.id,
          choiceBtn.dataset.subtab || "amostras",
        );
      }
      return;
    }

    const spBtn = e.target.closest(".species-ref");
    if (spBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (typeof window.jumpToSpecies === "function") {
        window.jumpToSpecies(
          spBtn.dataset.speciesName || spBtn.textContent.trim(),
        );
      }
      return;
    }

    const btn = e.target.closest(".amostra-ref");
    if (btn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const dualSpecies =
        btn.dataset.dualSpecies ||
        (isAlsoFishSpecies(btn.textContent) ? btn.textContent.trim() : "");

      if (dualSpecies) {
        showAmostraTooltip(
          btn,
          btn.dataset.amostraId,
          btn.dataset.equipSubtab || "amostras",
          true,
        );
      } else {
        jumpToAmostra(
          btn.dataset.amostraId,
          btn.dataset.equipSubtab || "amostras",
        );
      }
      return;
    }

    const tip = document.getElementById("amostra-tooltip");
    if (tooltipLockedTrigger && tip && !tip.contains(e.target)) {
      tooltipLockedTrigger = null;
      hideAmostraTooltip(0, true);
    }
  },
  true,
);
