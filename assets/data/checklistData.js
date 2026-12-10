window.EQUIP_DATA = window.EQUIP_DATA || {};

EQUIP_DATA.checklist = {
  titulo: {
    pt: "Checklist antes de sair de casa",
    en: "Pre-Trip Fishing Checklist",
  },
  subtitulo: {
    pt: "Filtra pela técnica do dia e marca o que já puseste na mochila (guardado automaticamente).",
    en: "Filter by today's technique and check off what's packed (saved automatically).",
  },
  tecnicas: [
    { id: "todas", pt: "Todas", en: "All" },
    { id: "spinning", pt: "Spinning", en: "Spinning" },
    { id: "boia", pt: "Bóia", en: "Float" },
    { id: "fundo", pt: "Fundo / Surfcasting", en: "Bottom / Surfcasting" },
    { id: "eging", pt: "Eging (Choco/Lula)", en: "Eging (Squid)" },
  ],
  grupos: [
    {
      id: "docs-seguranca",
      nome: {
        pt: "1. Documentação & Segurança",
        en: "1. Documents & Safety",
      },
      itens: [
        {
          id: "licenca",
          tags: ["todas"],
          pt: "Licença de pesca lúdica válida (BMar/Multibanco para mar/ria ou ICNF para rio) + Cartão de Cidadão",
          en: "Valid recreational fishing license (BMar/ATM for sea/lagoon or ICNF for river) + ID card",
        },
        {
          id: "telemovel-bateria",
          tags: ["todas"],
          pt: "Telemóvel carregado (100%) + bolsa impermeável ou saco zip",
          en: "Fully charged phone + waterproof pouch or zip bag",
        },
        {
          id: "lanterna-frontal",
          tags: ["todas", "eging", "spinning", "fundo"],
          pt: "Lanterna frontal (essencial ao amanhecer, anoitecer, eging ou surfcasting noturno)",
          en: "Headlamp (essential at dawn, dusk, night eging, or night surfcasting)",
        },
        {
          id: "calcado-aderente",
          tags: ["todas"],
          pt: "Calçado antiderrapante (pedras dos molhes, cais e margens húmidas de rio)",
          en: "Non-slip footwear (slippery pier rocks, docks, and damp riverbanks)",
        },
        {
          id: "luvas-pesca",
          tags: ["todas"],
          pt: "Luvas de pesca antiderrapantes (segurar o peixe com firmeza e proteger de anzóis, barbatanas e cortes)",
          en: "Non-slip fishing gloves (firm grip on fish and protection from hooks, spines, and cuts)",
        },
      ],
    },
    {
      id: "ferramentas",
      nome: {
        pt: "2. Ferramentas & Manuseamento",
        en: "2. Tools & Fish Handling",
      },
      itens: [
        {
          id: "alicate-tesoura",
          tags: ["todas"],
          pt: "Alicate de pontas (tirar anzóis) + tesoura ou corta-fios",
          en: "Needle-nose pliers (unhooking) + braid scissors / line clipper",
        },
        {
          id: "desembochador",
          tags: ["boia", "fundo"],
          pt: "Desembochador (para anzóis engolidos por sargos, robaletes, barbos ou escalos)",
          en: "Disgorger (for deep-hooked bream, school bass, barbels, or chub)",
        },
        {
          id: "xalavar",
          tags: ["todas"],
          pt: "Xalavar telescópico com rede emborrachada (essencial em cais, muralhas e margens de rio)",
          en: "Telescopic rubber-mesh landing net (essential on docks, walls, and riverbanks)",
        },
        {
          id: "pano-balde",
          tags: ["todas"],
          pt: "Pano velho para limpar as mãos e o equipamento + balde dobrável",
          en: "Old rag for hands and gear + collapsible bucket with rope",
        },
        {
          id: "regua-medida",
          tags: ["todas"],
          pt: "Fita métrica para verificar tamanhos mínimos legais (mar e águas interiores)",
          en: "Measuring tape to check legal minimum sizes (saltwater & freshwater)",
        },
      ],
    },
    {
      id: "cana-terminal",
      nome: {
        pt: "3. Cana, Montagens & Iscos",
        en: "3. Rod, Terminal Tackle & Bait",
      },
      itens: [
        {
          id: "cana-carreto",
          tags: ["todas"],
          pt: "Cana e carreto adequados à técnica do dia (Polivalente/Ligeira ou Surfcasting) com travão testado",
          en: "Rod and reel suited to today's technique (All-round Light or Surfcasting) with drag checked",
        },
        {
          id: "suporte-cana",
          tags: ["fundo"],
          pt: "Suporte / espeto de cana (essencial na praia aberta para surfcasting ou margens de areia)",
          en: "Rod holder / sand spike (essential on open beaches for surfcasting or sandy banks)",
        },
        {
          id: "bobine-estrope",
          tags: ["todas"],
          pt: "Bobine de Fluorocarbono (0,22–0,30 mm) para refazer estralhos",
          en: "Fluorocarbon spool (0.22–0.30 mm) for tying new leaders",
        },
        {
          id: "anzois-destorcedores",
          tags: ["boia", "fundo"],
          pt: "Caixa com anzóis (n.º 2/0 a 12, incluindo sem barbela para rio), destorcedores e missangas",
          en: "Tackle box with hooks (#2/0 to #12, including barbless for rivers), barrel swivels and beads",
        },
        {
          id: "chumbadas-fundo",
          tags: ["fundo"],
          pt: "Chumbadas adequadas à cana (10–25 g para fundo ligeiro; 115–140 g pirâmide/aranha para surfcasting) + destorcedores com alfinete",
          en: "Sinkers suited to your rod (10–25 g for light bottom; 115–140 g pyramid/grip for surfcasting) + snap swivels",
        },
        {
          id: "boias-correr",
          tags: ["boia"],
          pt: "Bóias de correr (4–20 g) + nós de correr (stop knots) + chumbos fendidos",
          en: "Sliding floats (4–20 g) + stop knots + split shot weights",
        },
        {
          id: "amostras-spinning",
          tags: ["spinning"],
          pt: "Caixa de spinning: Minnow (5–9 cm), Vinis (senko/grub 7–15 g), Colher, Crankbait/Spinnerbait e Snaps",
          en: "Spinning box: Minnow (5–9 cm), Soft Plastics (senko/grub 7–15 g), Spoon, Crankbait/Spinnerbait & Snaps",
        },
        {
          id: "toneiras-eging",
          tags: ["eging"],
          pt: "Toneiras / Palhaços (#2.5–#3.0) + Egi Snaps (sem destorcedor) + chumbo pêra 10–20 g",
          en: "Squid Jigs (#2.5–#3.0) + Egi Snaps (no swivel) + 10–20 g pear sinker",
        },
        {
          id: "iscos-naturais",
          tags: ["boia", "fundo"],
          pt: "Isco natural (casulo, minhoca, camarão, berbigão, lula/sardinha, milho, asticot, pão) + faca pequena e fio elástico",
          en: "Natural bait (ragworm, worms, shrimp, cockles, squid/sardine, corn, maggots, bread) + small bait knife & bait elastic",
        },
      ],
    },
    {
      id: "conforto-transporte",
      nome: {
        pt: "4. Conforto & Transporte do Peixe",
        en: "4. Comfort & Catch Storage",
      },
      itens: [
        {
          id: "corta-vento",
          tags: ["todas"],
          pt: "Casaco corta-vento / impermeável leve",
          en: "Windbreaker / light waterproof jacket",
        },
        {
          id: "agua-snack",
          tags: ["todas"],
          pt: "Garrafa de água + snack",
          en: "Water bottle + snack",
        },
        {
          id: "protecao-sol",
          tags: ["todas"],
          pt: "Protetor solar / boné",
          en: "Sunscreen / cap",
        },
        {
          id: "cadeira-pesca",
          tags: ["boia", "fundo"],
          pt: "Cadeira ou banco dobrável (conforto nas esperas)",
          en: "Folding fishing chair or stool (comfort during waiting sessions)",
        },
        {
          id: "saco-lixo",
          tags: ["todas"],
          pt: "Saco para o lixo (trazer sempre linhas partidas, embalagens e pontas de fio)",
          en: "Trash bag (always pack out cut lines, packaging and tag ends)",
        },
        {
          id: "saco-termico",
          tags: ["todas"],
          pt: "Saco térmico com acumuladores de gelo (se fores guardar peixe para comer)",
          en: "Cooler bag with ice packs (if keeping fish for the table)",
        },
      ],
    },
  ],
};
