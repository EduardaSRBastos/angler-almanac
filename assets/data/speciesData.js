// =========================================================
// DADOS DAS ESPÉCIES: Identificação Visual, Biologia e Regras
// =========================================================

window.SPECIES_DATA = [
  {
    id: "robalo",
    nome: { pt: "Robalo", en: "European Seabass" },
    cientifico: "Dicentrarchus labrax",
    minCm: "36 cm",
    habitat: {
      pt: "Salobra / Mar (canais, barras, praias)",
      en: "Brackish / Sea (channels, inlets, beaches)",
    },
    epoca: "Out–Dez e Mar–Abr",
    identificacao: {
      pt: "Corpo alongado e fusiforme, dorso cinzento-azulado ou esverdeado e flancos prateados lisos (sem pintas pretas nos adultos; os juvenis podem ter algumas pintas que desaparecem com a idade). Possui uma mancha escura difusa no bordo superior do opérculo (guelra) e duas barbatanas dorsais bem separadas (a primeira com espinhos rígidos).",
      en: "Elongated fusiform body with a grey-blue or greenish back and plain silver flanks (no black spots in adults; juveniles may have faint spots that fade with age). Features a dark diffuse blotch on the upper gill cover (operculum) and two clearly separated dorsal fins (the first with stiff spines).",
    },
    confusao: {
      pt: "Baila (Dicentrarchus punctatus): a baila tem inúmeras pintas pretas espalhadas pelos flancos mesmo em adulta e olhos proporcionalmente maiores.",
      en: "Spotted seabass (Dicentrarchus punctatus): retains numerous black spots scattered across its flanks into adulthood and has proportionally larger eyes.",
    },
    iscaTecnica: {
      pt: "Camarão vivo/fresco, sardinha, casulo, minhoca-da-lama; minnows, vinis e passeantes em spinning ou surfcasting.",
      en: "Live/fresh shrimp, sardine, ragworm, lugworm; minnows, soft plastics, and topwaters via spinning or surfcasting.",
    },
    importante: {
      pt: "Registo obrigatório na app RecFishing (UE) no dia da captura. Corte obrigatório da barbatana caudal antes de sair do pesqueiro (exceto pesca embarcada/submarina conforme portaria) e sujeito ao limite diário geral de 10 kg (+ maior exemplar).",
      en: "Mandatory catch reporting in the EU RecFishing app on the day of capture. Mandatory tail fin clipping before leaving the fishing spot and subject to the 10 kg daily bag limit (+ largest fish).",
    },
  },
  {
    id: "baila",
    nome: { pt: "Baila", en: "Spotted Seabass" },
    cientifico: "Dicentrarchus punctatus",
    minCm: "20 cm",
    habitat: {
      pt: "Mar / praia e zonas de rebentação",
      en: "Sea / beaches and surf zones",
    },
    epoca: "Out–Mar",
    identificacao: {
      pt: "Muito semelhante na silhueta ao robalo, mas de porte mais pequeno e corpo ligeiramente mais alto. Distingue-se facilmente pelas dezenas de pequenas pintas pretas bem marcadas ao longo dos flancos prateados e pela mancha negra nítida no opérculo.",
      en: "Very similar in silhouette to the European seabass, though smaller and slightly deeper-bodied. Easily distinguished by dozens of distinct small black spots across its silver flanks and a sharp black spot on the gill cover.",
    },
    confusao: {
      pt: "Robalo juvenil: o robalo perde as pintas à medida que cresce e tem o focinho mais pontiagudo.",
      en: "Juvenile European seabass: loses its spots as it grows and has a more pointed snout.",
    },
    iscaTecnica: {
      pt: "Casulo, minhoca-da-lama e camarão em surfcasting junto às valas e espumas da praia.",
      en: "Ragworm, lugworm, and shrimp in surfcasting along beach troughs and whitewater.",
    },
    importante: {
      pt: "Atenção para não confundir com robalos juvenis (< 36 cm), cuja retenção é proibida. Não está sujeita ao registo RecFishing, mas exige o corte da barbatana caudal ao reter.",
      en: "Take care not to confuse with juvenile European seabass (< 36 cm), which cannot be retained. Not subject to RecFishing reporting, but requires tail fin clipping when kept.",
    },
  },
  {
    id: "dourada",
    nome: { pt: "Dourada", en: "Gilthead Seabream" },
    cientifico: "Sparus aurata",
    minCm: "19 cm",
    habitat: {
      pt: "Salobra / Mar (ria, molhes, fundos de areia e cascalho)",
      en: "Brackish / Sea (lagoon, jetties, sand & gravel bottoms)",
    },
    epoca: "Abr–Nov",
    identificacao: {
      pt: "Corpo oval e alto, comprimido lateralmente, de cor cinzento-prateada. A marca inconfundível é uma faixa dourada brilhante em forma de meia-lua entre os olhos, acompanhada por uma mancha negra na origem da linha lateral (junto ao opérculo) e uma borda avermelhada no opérculo. Boca com dentes molares fortes para esmagar conchas.",
      en: "Oval, deep, laterally compressed silver-grey body. Unmistakable golden crescent band between the eyes, accompanied by a black blotch at the start of the lateral line (near the gill cover) and a reddish gill-cover edge. Strong molar teeth designed to crush shells.",
    },
    confusao: {
      pt: "Sargo ou Besugo: nenhum outro esparídeo tem a barra dourada frontal entre os olhos.",
      en: "White seabream or axillary seabream: no other seabream has the golden frontal bar between the eyes.",
    },
    iscaTecnica: {
      pt: "Caranguejo-verde/pilado, berbigão, amêijoa, mexilhão e tiras de lula em pesca ao fundo ou surfcasting.",
      en: "Green/velvet crab, cockle, clam, mussel, and squid strips on bottom ledgering or surfcasting rigs.",
    },
    importante: {
      pt: "Os juvenis entram na Ria de Aveiro na primavera/verão para crescer: devolve exemplares pequenos para preservar o stock. Corte obrigatório da barbatana caudal se retida.",
      en: "Juveniles enter the Aveiro lagoon in spring/summer to grow: release small specimens to protect stocks. Mandatory tail fin clipping if retained.",
    },
  },
  {
    id: "sargo-legitimo",
    nome: { pt: "Sargo-legítimo", en: "White Seabream" },
    cientifico: "Diplodus sargus",
    minCm: "15 cm",
    habitat: {
      pt: "Mar / barra (molhes, pedras, zonas de espuma)",
      en: "Sea / inlet (jetties, rocks, whitewater)",
    },
    epoca: "Mai–Nov",
    identificacao: {
      pt: "Corpo alto, oval e muito achatado lateralmente, prateado com 7 a 9 riscas verticais escuras nos flancos (mais nítidas nos jovens) e uma mancha preta característica no pedúnculo caudal (antes da cauda, em forma de sela que não fecha totalmente por baixo). Bordo traseiro da barbatana caudal debruado a preto.",
      en: "Deep, oval, strongly laterally compressed silver body with 7 to 9 dark vertical bars on the flanks (stronger in juveniles) and a characteristic black saddle blotch on the caudal peduncle (just before the tail, not fully meeting underneath). Rear edge of the tail fin bordered in black.",
    },
    confusao: {
      pt: "Sargo-safia (Diplodus vulgaris): o safia tem duas bandas pretas largas (uma na nuca e outra antes da cauda) e não tem riscas verticais finas.",
      en: "Two-banded seabream (Diplodus vulgaris): has two broad black bands (one behind the head, one before the tail) and lacks thin vertical bars.",
    },
    iscaTecnica: {
      pt: "Camarão, mexilhão, caranguejo e casulo à bóia junto às pedras/espuma ou ao fundo.",
      en: "Shrimp, mussel, crab, and ragworm float-fished near rocks and whitewater or on bottom rigs.",
    },
    importante: {
      pt: "Defeso nacional entre 1 e 28/29 de fevereiro (proibida a captura e retenção, com devolução imediata ao mar). Exige corte da barbatana caudal fora do defeso.",
      en: "Closed season from February 1 to 28/29 (catch and retention prohibited, immediate release required). Tail fin clipping required outside the closed season.",
    },
  },
  {
    id: "corvina",
    nome: { pt: "Corvina", en: "Meagre" },
    cientifico: "Argyrosomus regius",
    minCm: "42 cm",
    habitat: {
      pt: "Mar / Salobra (praias fundas, barras e canais de estuário)",
      en: "Sea / Brackish (deep beaches, inlets, and lagoon channels)",
    },
    epoca: "Mai–Set",
    identificacao: {
      pt: "Peixe alongado e robusto de porte grande, dorso cinzento-azulado ou bronzeado e flancos prateados com reflexos dourados. Linha lateral muito nítida que se prolonga até à ponta da barbatana caudal, boca grande ligeiramente oblíqua (sem barbilhos) com interior amarelo-alaranjado vivo e primeira dorsal curta e alta.",
      en: "Large, elongated, robust fish with a grey-blue or bronze back and silver flanks with golden reflections. Very prominent lateral line extending right to the tip of the tail fin, large slightly oblique mouth (without barbels) with a bright yellow-orange interior, and a short, tall first dorsal fin.",
    },
    confusao: {
      pt: "Robalo (Dicentrarchus labrax): o robalo não tem o interior da boca amarelo-alaranjado, tem a linha lateral a terminar na base da cauda e duas dorsais bem separadas.",
      en: "European seabass (Dicentrarchus labrax): lacks the bright yellow-orange mouth interior, its lateral line stops at the tail base, and it has two clearly separated dorsal fins.",
    },
    iscaTecnica: {
      pt: "Sardinha inteira/meia, choco, lula e caranguejo grande ao fundo em surfcasting ou vinis pesados e minnows.",
      en: "Whole/half sardine, cuttlefish, squid, and large crab on heavy surfcasting bottom rigs, or heavy soft plastics and minnows.",
    },
    importante: {
      pt: "Registo obrigatório na app RecFishing (UE) no dia da captura. Atenção ao tamanho mínimo de 42 cm (frequentemente confundida com robalo de 36 cm quando juvenil). Exige corte obrigatório da barbatana caudal.",
      en: "Mandatory catch reporting in the EU RecFishing app on the day of capture. Note the 42 cm minimum size (often confused with 36 cm seabass when young). Tail fin clipping is mandatory.",
    },
  },
  {
    id: "besugo-alcorraz",
    nome: { pt: "Besugo / Alcorraz", en: "Axillary Seabream" },
    cientifico: "Pagellus acarne",
    minCm: "18 cm (alcorraz 14 cm)",
    habitat: {
      pt: "Salobra / Mar (fundos de areia e lodo da ria)",
      en: "Brackish / Sea (sand and mud lagoon bottoms)",
    },
    epoca: "Set–Mar",
    identificacao: {
      pt: "Corpo alongado e oval, de tom rosado-prateado pálido no dorso e branco-prateado no ventre. Caracteriza-se por uma pequena mancha escura (castanho-avermelhada ou preta) mesmo na axila (base) da barbatana peitoral e olhos relativamente grandes.",
      en: "Elongated oval body with a pale pinkish-silver back and silvery-white belly. Distinguished by a small dark (reddish-brown or black) spot right at the axil (base) of the pectoral fin and relatively large eyes.",
    },
    confusao: {
      pt: "Goraz juvenil (Pagellus bogaraveo): o goraz tem a mancha preta mais acima e atrás do opérculo, e não na base da barbatana peitoral.",
      en: "Juvenile blackspot seabream (Pagellus bogaraveo): has its black spot higher up behind the gill cover rather than at the pectoral fin base.",
    },
    iscaTecnica: {
      pt: "Camarão descascado, berbigão e minhoca-da-lama ao fundo ou à bóia com anzóis pequenos.",
      en: "Peeled shrimp, cockle, and lugworm on bottom or float rigs with small hooks.",
    },
    importante: {
      pt: "Não confundir com goraz juvenil (Pagellus bogaraveo), cujo tamanho mínimo legal é 36 cm (o dobro do besugo). Corte da barbatana caudal obrigatório ao reter.",
      en: "Do not confuse with juvenile blackspot seabream (Pagellus bogaraveo), which has a 36 cm minimum size (double that of axillary seabream). Tail fin clipping mandatory when kept.",
    },
  },
  {
    id: "tainha",
    nome: { pt: "Tainha", en: "Thicklip / Flathead Grey Mullet" },
    cientifico: "Chelon labrosus / Mugil cephalus",
    minCm: "20 cm",
    habitat: {
      pt: "Salobra / Mar (cais, canais, zonas portuárias)",
      en: "Brackish / Sea (piers, channels, harbor areas)",
    },
    epoca: "Mai–Out",
    identificacao: {
      pt: "Corpo cilíndrico e hidrodinâmico, cabeça larga e achatada no topo, boca pequena terminal sem dentes visíveis e olhos grandes (com pálpebra adiposa bem visível na tainha-olhalvo). Dorso cinzento-azulado ou acastanhado e flancos prateados percorridos por 6 a 7 riscas longitudinais escuras.",
      en: "Cylindrical streamlined body, broad flat-topped head, small terminal mouth without visible teeth, and large eyes (with a prominent adipose eyelid in flathead mullet). Grey-blue or brownish back and silver flanks striped with 6 to 7 dark longitudinal lines.",
    },
    confusao: {
      pt: "Robalo: a tainha tem boca muito pequena, cabeça achatada e duas barbatanas dorsais curtas e bem afastadas (a primeira com apenas 4 espinhos).",
      en: "Seabass: mullet have a very small mouth, flattened head, and two short, widely spaced dorsal fins (the first with only 4 spines).",
    },
    iscaTecnica: {
      pt: "Pão, massa de farinha/queijo e larvas de mosca (asticot) à bóia leve com engodagem moderada.",
      en: "Bread, flour/cheese paste, and maggots on light float tackle with moderate groundbaiting.",
    },
    importante: {
      pt: "Em águas interiores doces (sob jurisdição do ICNF), o tamanho mínimo sobe para 28 cm (ou 45 cm na tainha-olhalvo). Corte da barbatana caudal obrigatório em águas marítimas/salobras. Evitar consumo de exemplares capturados dentro de docas fechadas.",
      en: "In inland freshwaters (ICNF jurisdiction), the minimum size increases to 28 cm (or 45 cm for flathead grey mullet). Tail fin clipping required in marine/brackish waters. Avoid eating fish caught inside enclosed harbor docks.",
    },
  },
  {
    id: "linguado",
    nome: { pt: "Linguado", en: "Common / Senegalese Sole" },
    cientifico: "Solea solea / Solea senegalensis",
    minCm: "24 cm",
    habitat: {
      pt: "Salobra / Mar (fundos de areia e vasa)",
      en: "Brackish / Sea (sand and mud bottoms)",
    },
    epoca: "Out–Mar",
    identificacao: {
      pt: "Peixe chato bentónico com ambos os olhos no lado direito do corpo. Forma oval alongada (língua), focinho arredondado que ultrapassa a boca curva e pequena. Face superior castanho-acinzentada ou areia mimética e face inferior branca. No linguado-legítimo, a barbatana peitoral tem uma mancha preta bem marcada na ponta.",
      en: "Benthic flatfish with both eyes on the right side of the body. Elongated tongue-like oval shape with a rounded snout overhanging a small curved mouth. Camouflaged grey-brown upper side and white underside. Common sole features a distinct black blotch at the tip of the pectoral fin.",
    },
    confusao: {
      pt: "Solha (Platichthys flesus): a solha é mais larga (losangular), tem pele mais áspera com tubérculos ósseos ao longo da linha lateral e manchas alaranjadas.",
      en: "European flounder (Platichthys flesus): wider diamond shape, rougher skin with bony tubercles along the lateral line, and often orange spots.",
    },
    iscaTecnica: {
      pt: "Minhoca-da-lama, tiras finas de lula e camarão ao fundo com estralhos rasantes ao substrato.",
      en: "Lugworm, thin squid strips, and shrimp on bottom rigs kept flush with the seabed.",
    },
    importante: {
      pt: "Engole frequentemente o anzol fundo: usa desembochador ou corta o estralho rente se estiver abaixo dos 24 cm para não ferir o peixe na devolução. Corte da barbatana caudal obrigatório ao reter.",
      en: "Frequently swallows hooks deeply: use a disgorger or cut the leader close if under 24 cm to avoid injuring the fish upon release. Tail fin clipping mandatory when kept.",
    },
  },
  {
    id: "solha",
    nome: { pt: "Solha", en: "European Plaice / Flounder" },
    cientifico: "Pleuronectes platessa / Platichthys flesus",
    minCm: "27 cm (solha-da-pedra 22 cm)",
    habitat: {
      pt: "Salobra / Mar (estuários, canais da ria, fundos de vasa/areia)",
      en: "Brackish / Sea (lagoon channels, mud/sand bottoms)",
    },
    epoca: "Out–Mar",
    identificacao: {
      pt: "Peixe chato (inclui solha-legítima e solha-da-pedra) de contorno mais largo e losangular do que o linguado, boca terminal mais reta e olhos geralmente no lado direito. Pele castanho-esverdeada com manchas avermelhadas/alaranjadas e fila de nódulos ósseos ásperos na base das barbatanas (na solha-da-pedra) ou atrás dos olhos (na solha-legítima).",
      en: "Flatfish (including European plaice and flounder) with a broader diamond-shaped outline than sole, a straighter terminal mouth, and eyes usually on the right side. Greenish-brown skin with reddish/orange spots and a row of rough bony nodules along the fin bases (flounder) or behind the eyes (plaice).",
    },
    confusao: {
      pt: "Linguado: o linguado é muito mais estreito e alongado, com focinho redondo e pele aveludada sem nódulos ásperos.",
      en: "Sole: much narrower and more elongated, with a rounded snout and velvety skin lacking rough nodules.",
    },
    iscaTecnica: {
      pt: "Minhoca-da-lama, camarão, berbigão e tiras de lula ao fundo em canais de maré.",
      en: "Lugworm, shrimp, cockle, and squid strips fished on the bottom in tidal channels.",
    },
    importante: {
      pt: "Distingue bem as duas espécies: a solha-legítima (pintas laranja vivas e pele lisa) exige 27 cm, enquanto a solha-da-pedra (pele áspera ao tato) tem mínimo de 22 cm. Corte da barbatana caudal obrigatório ao reter.",
      en: "Distinguish both species carefully: European plaice (bright orange spots, smooth skin) requires 27 cm, whereas flounder (rough skin to the touch) has a 22 cm minimum. Tail fin clipping mandatory when kept.",
    },
  },
  {
    id: "safio",
    nome: { pt: "Safio", en: "European Conger" },
    cientifico: "Conger conger",
    minCm: "58 cm",
    habitat: {
      pt: "Mar / barra (molhes de pedra, enrocamentos, buracos)",
      en: "Sea / inlet (rocky jetties, breakwaters, crevices)",
    },
    epoca: "Out–Mar",
    identificacao: {
      pt: "Também chamado congro, tem corpo serpentiforme (tipo enguia), cilíndrico à frente e comprimido atrás, pele lisa sem escamas de cor cinzento-escura ou acastanhada no dorso e esbranquiçada no ventre. Boca grande com maxilar superior ligeiramente saliente, poros brancos visíveis ao longo da linha lateral e barbatana dorsal contínua com a caudal e anal (debruadas a preto).",
      en: "Also known as European conger, it has an eel-like cylindrical body compressed toward the tail, smooth scaleless skin coloured dark grey or brownish above and whitish below. Large mouth with a slightly projecting upper jaw, visible white pores along the lateral line, and a continuous dorsal-caudal-anal fin edged in black.",
    },
    confusao: {
      pt: "Enguia (Anguilla anguilla) ou Moreia: o safio tem os poros brancos da linha lateral bem marcados e a barbatana dorsal começa logo acima das peitorais (na enguia começa muito mais atrás).",
      en: "European eel or moray: conger has prominent white lateral-line pores and its dorsal fin starts right above the pectorals (much further back in eels).",
    },
    iscaTecnica: {
      pt: "Meia sardinha, filete de cavala ou lula inteira ao fundo junto às pedras à noite, com estralho grosso.",
      en: "Half sardine, mackerel fillet, or whole squid on heavy bottom tackle near rocks at night.",
    },
    importante: {
      pt: "Atenção à enguia (Anguilla anguilla), cuja captura e retenção estão totalmente proibidas em Portugal (qualquer enguia capturada na ria ou rio deve ser devolvida de imediato). Usa alicate longo para desanzolar o safio com segurança (mordida forte e dentes cortantes).",
      en: "Beware of European eel (Anguilla anguilla), whose capture and retention are strictly prohibited in Portugal (any eel caught in lagoons or rivers must be released immediately). Use long pliers to unhook conger safely (strong bite and sharp teeth).",
    },
  },
  {
    id: "cavala",
    nome: { pt: "Cavala", en: "Atlantic Chub Mackerel" },
    cientifico: "Scomber colias",
    minCm: "20 cm",
    habitat: {
      pt: "Mar / barra (águas abertas junto aos molhes)",
      en: "Sea / inlet (open water off jetties)",
    },
    epoca: "Mai–Out",
    identificacao: {
      pt: "Corpo fusiforme e musculado de nadador pelágico, dorso azul-esverdeado atravessado por riscas escuras onduladas e flancos prateados com pequenas pintas e manchas cinzentas esbatidas abaixo da linha lateral. Possui pínulas (pequenas barbatanas triangulares) antes da cauda bifurcada.",
      en: "Streamlined muscular pelagic swimmer with a blue-green back crossed by wavy dark bars and silver flanks marked with faint grey spots and mottling below the lateral line. Features finlets ahead of a deeply forked tail.",
    },
    confusao: {
      pt: "Sarda (Scomber scombrus): a sarda tem o ventre completamente prateado e liso (sem pintas cinzentas) e riscas dorsais mais contrastadas.",
      en: "Atlantic mackerel (Scomber scombrus): has a completely plain silver belly (no grey spots) and sharper dorsal stripes.",
    },
    iscaTecnica: {
      pt: "Sabiki (metralha), colheres metálicas, pequenos jigs e iscada de sardinha à bóia ou corrico rápido.",
      en: "Sabiki rigs, metal spoons, micro jigs, and sardine strips on floats or fast retrieve.",
    },
    importante: {
      pt: "Em dias de cardume encostado aos molhes é fácil ultrapassar rapidamente o limite legal de 10 kg diários por pescador: controla o peso no balde e corta a barbatana caudal.",
      en: "When schools move close to jetties, it is easy to quickly exceed the 10 kg daily limit per angler: monitor your catch weight and clip the tail fin.",
    },
  },
  {
    id: "carapau",
    nome: { pt: "Carapau", en: "Atlantic Horse Mackerel" },
    cientifico: "Trachurus trachurus",
    minCm: "15 cm",
    habitat: {
      pt: "Mar / barra (molhes e zonas iluminadas à noite)",
      en: "Sea / inlet (jetties and lit harbor waters at night)",
    },
    epoca: "Mai–Out",
    identificacao: {
      pt: "Corpo alongado e ligeiramente comprimido, dorso cinzento-azulado escuro a esverdeado e flancos prateados. Distingue-se pela linha lateral muito marcada, coberta em toda a sua extensão por escudos ósseos altos e espinhosos (que formam uma curva acentuada a meio do corpo) e por uma mancha preta no bordo superior do opérculo.",
      en: "Elongated, slightly compressed body with a dark blue-grey to greenish back and silver flanks. Distinguished by a prominent lateral line covered along its entire length by tall, spiny bony scutes (curving sharply mid-body) and a black spot on the upper gill cover.",
    },
    confusao: {
      pt: "Cavala (Scomber colias): a cavala tem o dorso tigrado com riscas onduladas e pele lisa sem os escudos ósseos serrilhados na linha lateral.",
      en: "Chub mackerel (Scomber colias): has wavy tiger-like dorsal stripes and smooth skin without serrated bony scutes along the lateral line.",
    },
    iscaTecnica: {
      pt: "Sabiki (metralha), micro-vinis (ajing) e camarão pequeno ou tira de sardinha à bóia leve.",
      en: "Sabiki rigs, micro soft plastics (ajing), and small shrimp or sardine strips on light float tackle.",
    },
    importante: {
      pt: "Tamanho mínimo de 15 cm aplica-se igualmente na pesca lúdica (mesmo quando usado como isco vivo). Espinho aguçado antes da barbatana anal e escudos laterais cortantes ao manusear. Corte da barbatana caudal obrigatório ao reter.",
      en: "The 15 cm minimum size also applies in recreational fishing (even when kept for live bait). Watch out for the sharp spine ahead of the anal fin and serrated lateral scutes. Tail fin clipping mandatory when kept.",
    },
  },
  {
    id: "faneca",
    nome: { pt: "Faneca", en: "Pouting / Bib" },
    cientifico: "Trisopterus luscus",
    minCm: "17 cm",
    habitat: {
      pt: "Mar / barra (molhes de pedra, fundos rochosos e arenosos)",
      en: "Sea / inlet (rocky jetties, rock and sand bottoms)",
    },
    epoca: "Out–Mar",
    identificacao: {
      pt: "Gadídeo de corpo relativamente alto e curto, cor acobreada ou castanho-dourada no dorso com 4 a 5 bandas verticais largas mais escuras (que esbatem fora de água) e ventre esbranquiçado. Possui um barbilho bem visível no queixo, 3 barbatanas dorsais juntas e uma mancha preta na base da barbatana peitoral.",
      en: "Relatively deep, short-bodied gadoid coloured coppery or golden-brown above with 4 to 5 broad darker vertical bands (which fade out of water) and a whitish belly. Features a prominent chin barbel, 3 closely spaced dorsal fins, and a black spot at the pectoral fin base.",
    },
    confusao: {
      pt: "Pescada juvenil ou Capelão (Trisopterus minutus): o capelão é mais esguio, não tem as bandas verticais largas acobreadas e tem a barbatana anal mais curta.",
      en: "Juvenile hake or poor cod (Trisopterus minutus): poor cod is slenderer, lacks broad coppery vertical bands, and has a shorter anal fin.",
    },
    iscaTecnica: {
      pt: "Camarão, minhoca-da-lama e tira de sardinha ao fundo junto às pedras dos molhes.",
      en: "Shrimp, lugworm, and sardine strips fished on the bottom near jetty rocks.",
    },
    importante: {
      pt: "Por ter bexiga-natatória sensível, exemplares pescados em zonas mais fundas podem não recuperar bem na devolução; usa anzóis maiores (n.º 2–4) para evitar juvenis abaixo de 17 cm. Corte da barbatana caudal obrigatório ao reter.",
      en: "Because of its sensitive swim bladder, fish caught from deeper water may struggle to recover if released; use larger hooks (#2–4) to avoid undersized juveniles under 17 cm. Tail fin clipping mandatory when kept.",
    },
  },
  {
    id: "choco",
    nome: { pt: "Choco", en: "Common Cuttlefish" },
    cientifico: "Sepia officinalis",
    minCm: "10 cm (manto)",
    habitat: {
      pt: "Salobra / Mar (cais, molhes, fundos de areia e algas)",
      en: "Brackish / Sea (piers, jetties, sand & weed beds)",
    },
    epoca: "Out–Abr",
    identificacao: {
      pt: "Molusco cefalópode de corpo oval e achatado dorso-ventralmente, rodeado por uma barbatana ondulante contínua em toda a volta do manto. Dorso zebrado (riscas castanhas e claras que mudam de cor instantaneamente), 8 braços curtos e 2 tentáculos retráteis longos, além de osso interno calcário (siba).",
      en: "Cephalopod mollusc with an oval, dorso-ventrally flattened body fringed by a continuous undulating fin around the mantle. Zebra-striped back (brown and pale bands that shift colour instantly), 8 short arms plus 2 long retractable tentacles, and an internal calcareous cuttlebone.",
    },
    confusao: {
      pt: "Lula (Loligo vulgaris): a lula tem corpo cilíndrico esguio em forma de torpedo e barbatanas triangulares apenas na metade traseira.",
      en: "European squid (Loligo vulgaris): has a slender torpedo-shaped cylindrical body and triangular fins confined to the rear half.",
    },
    iscaTecnica: {
      pt: "Palhaço (toneira/egi) trabalhado com toques lentos junto ao fundo em eging ou pesca ao fundo.",
      en: "Squid jig (egi) worked with slow twitches close to the bottom in eging or bottom rigs.",
    },
    importante: {
      pt: "Mede-se pelo comprimento do manto/concha dorsal (10 cm, sem contar com a cabeça nem tentáculos). Conta para o limite diário conjunto de 10 kg de peixes e cefalópodes.",
      en: "Measured by dorsal mantle length (10 cm, excluding head and tentacles). Counts toward the combined 10 kg daily limit for fish and cephalopods.",
    },
  },
  {
    id: "barbo-comum",
    nome: { pt: "Barbo-comum", en: "Iberian Barbel" },
    cientifico: "Luciobarbus bocagei",
    minCm: "20 cm",
    habitat: {
      pt: "Água doce / rio (correntes moderadas e fundos de cascalho)",
      en: "Freshwater / river (moderate currents and gravel beds)",
    },
    epoca: "Abr–Out",
    identificacao: {
      pt: "Corpo alongado e fusiforme adaptado à corrente, dorso castanho-esverdeado ou dourado e ventre esbranquiçado. Boca inferior protráctil com lábios carnudos e dois pares de barbilhos bem visíveis nos cantos da boca. Escamas grandes e barbatana dorsal com um raio espinhoso serrilhado.",
      en: "Elongated fusiform body adapted to river currents, olive-brown or golden back and whitish belly. Inferior protrusible mouth with fleshy lips and two pairs of prominent barbels at the corners. Large scales and a dorsal fin featuring a serrated spiny ray.",
    },
    confusao: {
      pt: "Carpa (Cyprinus carpio): a carpa tem corpo muito mais alto e largo lateralmente e uma barbatana dorsal muito comprida (a do barbo é curta e alta).",
      en: "Common carp (Cyprinus carpio): much deeper and broader body with a very long dorsal fin (barbel has a short, tall dorsal fin).",
    },
    iscaTecnica: {
      pt: "Minhoca de terra, milho doce, asticot e queijo/massa ao fundo (feeder ou chumbadinha) ou à bóia.",
      en: "Earthworm, sweetcorn, maggots, and cheese/paste on bottom ledger/feeder or float rigs.",
    },
    importante: {
      pt: "Defeso geral em águas interiores entre 15 de março e 15 de junho (pesca proibida, salvo troços autorizados em edital ICNF). Devolução obrigatória acima de 65 cm na pesca noturna em albufeiras.",
      en: "General closed season in inland waters from March 15 to June 15 (fishing prohibited unless authorized by local ICNF notice). Mandatory release over 65 cm during night fishing in reservoirs.",
    },
  },
  {
    id: "carpa",
    nome: { pt: "Carpa", en: "Common Carp" },
    cientifico: "Cyprinus carpio",
    minCm: "Sem mín. (espécie não indígena)",
    habitat: {
      pt: "Água doce / rio (remansos, pegos fundos, pateiras)",
      en: "Freshwater / river (slow pools, deep runs, lagoons)",
    },
    epoca: "Mai–Set",
    identificacao: {
      pt: "Corpo robusto, alto e arqueado no dorso, coberto por grandes escamas douradas ou acastanhadas (ou pele quase lisa na variedade carpa-espelho). Possui dois pares de barbilhos curtos junto à boca inferior e uma barbatana dorsal muito longa que percorre grande parte do dorso.",
      en: "Robust deep-bodied fish with an arched back, covered in large golden-brown scales (or mostly scaleless in the mirror carp variety). Features two pairs of short barbels near the inferior mouth and a very long dorsal fin spanning much of the back.",
    },
    confusao: {
      pt: "Pimpão (Carassius gibelio): o pimpão não tem barbilhos na boca e tem corpo mais prateado/acinzentado.",
      en: "Prussian carp (Carassius gibelio): lacks mouth barbels and has a more silvery-grey body.",
    },
    iscaTecnica: {
      pt: "Milho doce, boilies, pellets, pão e minhoca ao fundo (carpfishing / feeder) com engodagem.",
      en: "Sweetcorn, boilies, pellets, bread, and earthworms on bottom ledger/feeder rigs with groundbait.",
    },
    importante: {
      pt: "Pesca permitida todo o ano em massas de água lênticas (albufeiras/lagoas). Em rios (águas lóticas) fora de época, a devolução é proibida pela lei das espécies não indígenas.",
      en: "Year-round fishing permitted in lentic waters (reservoirs/lagoons). In rivers (lotic waters) outside the season, release is prohibited under non-native species rules.",
    },
  },
  {
    id: "achiga",
    nome: { pt: "Achigã", en: "Largemouth Bass" },
    cientifico: "Micropterus salmoides",
    minCm: "20 cm (albufeiras · defeso até 14 mai)",
    habitat: {
      pt: "Água doce / rio (margens com vegetação, troncos, remansos)",
      en: "Freshwater / river (weedy margins, submerged timber, slow pools)",
    },
    epoca: "Mai–Out",
    identificacao: {
      pt: "Predador de corpo alongado e musculado, dorso verde-azeitona escuro, flancos esverdeados com uma faixa horizontal escura irregular ao longo da linha lateral e ventre claro. Boca extremamente rasgada cuja maxila ultrapassa claramente a linha vertical do olho. Barbatana dorsal dividida por um entalhe profundo.",
      en: "Elongated muscular predator with a dark olive-green back, greenish flanks marked by a dark irregular horizontal stripe along the lateral line, and a pale belly. Huge mouth whose upper jaw extends clearly past the rear edge of the eye. Dorsal fin deeply notched.",
    },
    confusao: {
      pt: "Perca-sol (Lepomis gibbosus): a perca-sol é pequena, muito achatada lateralmente, com manchas alaranjadas e uma orelha preta no opérculo.",
      en: "Pumpkinseed sunfish (Lepomis gibbosus): much smaller and laterally compressed, with orange mottling and a black ear flap on the gill cover.",
    },
    iscaTecnica: {
      pt: "Vinil (senko/grub/shad), crankbait, spinnerbait e passeante / popper em spinning/casting junto às estruturas.",
      en: "Soft plastics (senko/grub/shad), crankbait, spinnerbait, and topwater / popper worked near cover.",
    },
    importante: {
      pt: "Em albufeiras/lagoas tem defeso de 15 de março a 14 de maio e tamanho mínimo de 20 cm. Em rios e ribeiros (águas lóticas), a legislação ICNF proíbe a sua devolução à água (espécie não indígena).",
      en: "In reservoirs/lagoons, closed season runs March 15 to May 14 with a 20 cm minimum size. In rivers and streams (lotic waters), ICNF rules prohibit releasing caught specimens back into the water.",
    },
  },
  {
    id: "truta-fario",
    nome: { pt: "Truta-fário", en: "Brown Trout" },
    cientifico: "Salmo trutta fario",
    minCm: "20 cm (confirmar edital local)",
    habitat: {
      pt: "Água doce / rio (águas frias, limpas e oxigenadas)",
      en: "Freshwater / river (cold, clean, fast-flowing oxygenated water)",
    },
    epoca: "Mar–Jul",
    identificacao: {
      pt: "Corpo fusiforme e ágil, dorso castanho-oliva e flancos amarelados ou dourados salpicados de pintas pretas e pintas vermelhas rodeadas por um halo claro. Possui uma pequena barbatana adiposa carnuda entre a dorsal e a cauda (característica dos salmonídeos).",
      en: "Streamlined agile body with an olive-brown back and yellowish-golden flanks speckled with black spots and red spots ringed by pale halos. Features a small fleshy adipose fin between the dorsal and tail fins (a hallmark of salmonids).",
    },
    confusao: {
      pt: "Truta-arco-íris (Oncorhynchus mykiss): a arco-íris tem uma banda rosada/avermelhada ao longo dos flancos e inúmeras pintas pretas até na cauda (sem pintas vermelhas).",
      en: "Rainbow trout (Oncorhynchus mykiss): displays a pinkish-red lateral stripe and dense black spotting extending onto the tail fin (no red spots).",
    },
    iscaTecnica: {
      pt: "Colheres giratórias (n.º 1–2), pequenos minnows, mosca artificial ou isco natural onde permitido pelo regulamento do troço.",
      en: "Inline spinners (#1–2), micro minnows, artificial flies, or natural bait where permitted by local stretch rules.",
    },
    importante: {
      pt: "Época geral de 1 de março a 31 de julho (31 de agosto em certas bacias). Muitos troços têm limite diário específico (ex.: 5 a 10 exemplares) e proibição de isco natural — consulta sempre o edital ICNF do troço.",
      en: "General season runs March 1 to July 31 (August 31 in certain basins). Many stretches enforce strict daily bag limits (e.g., 5–10 fish) and ban natural bait — always check the local ICNF stretch notice.",
    },
  },
  {
    id: "escalo-do-norte",
    nome: { pt: "Escalo-do-norte", en: "Northern Iberian Chub" },
    cientifico: "Squalius carolitertii",
    minCm: "12 cm (confirmar edital local)",
    habitat: {
      pt: "Água doce / rio (correntes suaves e poços limpos)",
      en: "Freshwater / river (gentle currents and clean pools)",
    },
    epoca: "Abr–Set",
    identificacao: {
      pt: "Ciprinídeo de corpo fusiforme e ligeiramente comprimido, dorso escuro acinzentado ou esverdeado e flancos prateados brilhantes com escamas grandes debruadas a escuro. Cabeça relativamente larga, boca terminal sem barbilhos e barbatanas pélvicas e anal com tonalidade alaranjada ou avermelhada.",
      en: "Fusiform, slightly compressed cyprinid with a dark grey-green back and bright silver flanks covered in large dark-edged scales. Relatively broad head, terminal mouth without barbels, and pelvic/anal fins tinted orange or reddish.",
    },
    confusao: {
      pt: "Boga-portuguesa (Iberochondrostoma lusitanicum): a boga tem boca inferior reta (com lábio córneo para raspar algas) e corpo mais roliço.",
      en: "Portuguese nase (Iberochondrostoma lusitanicum): has a straight inferior mouth (with a horny lower lip for scraping algae) and a rounder body.",
    },
    iscaTecnica: {
      pt: "Asticot, minhoca pequena, gafanhoto/insetos, pão à superfície ou micro-colheres em águas correntes.",
      en: "Maggots, small worms, grasshoppers/insects, floating bread, or micro spinners in flowing runs.",
    },
    importante: {
      pt: "Defeso geral entre 15 de março e 15 de junho em águas interiores (salvo troços autorizados em edital ICNF). Devolução obrigatória se confundido com escalo-do-sul (bacias a sul do Tejo).",
      en: "General closed season from March 15 to June 15 in inland waters (unless authorized by local ICNF notice). Mandatory release if confused with Southern Iberian chub (south of the Tagus).",
    },
  },
];
