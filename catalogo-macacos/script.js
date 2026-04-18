function createPortraitPlaceholder(label, accent, deepAccent) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="100%" stop-color="${deepAccent}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="560" fill="url(#bg)"/>
      <circle cx="400" cy="190" r="86" fill="rgba(255,255,255,0.82)"/>
      <path d="M246 472c22-108 102-164 154-164s132 56 154 164" fill="rgba(255,255,255,0.82)"/>
      <text x="400" y="520" text-anchor="middle" font-family="Trebuchet MS, Arial, sans-serif" font-size="42" fill="rgba(255,255,255,0.92)">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createMonkeyPlaceholder(label, accent, deepAccent) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="100%" stop-color="${deepAccent}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="560" rx="44" fill="url(#bg)"/>
      <circle cx="280" cy="200" r="58" fill="rgba(139, 89, 42, 0.92)"/>
      <circle cx="520" cy="200" r="58" fill="rgba(139, 89, 42, 0.92)"/>
      <circle cx="400" cy="220" r="128" fill="rgba(116, 72, 31, 0.96)"/>
      <ellipse cx="400" cy="250" rx="88" ry="76" fill="rgba(222, 192, 146, 0.94)"/>
      <circle cx="364" cy="222" r="10" fill="rgba(38, 27, 18, 0.95)"/>
      <circle cx="436" cy="222" r="10" fill="rgba(38, 27, 18, 0.95)"/>
      <ellipse cx="400" cy="258" rx="18" ry="12" fill="rgba(80, 46, 24, 0.9)"/>
      <path d="M366 288c16 16 52 16 68 0" stroke="rgba(80, 46, 24, 0.85)" stroke-width="10" stroke-linecap="round" fill="none"/>
      <text x="400" y="500" text-anchor="middle" font-family="Trebuchet MS, Arial, sans-serif" font-size="38" fill="rgba(255,255,255,0.94)">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const defaultPhoto = createPortraitPlaceholder("Atlas dos Macacos", "#486a50", "#18231b");
const humanPhoto = "./668510196_3347594588873420_3070459177659163150_n.png";
const humanFallback = createPortraitPlaceholder("Macaco original", "#5e6f97", "#202841");

const species = [
  {
    id: "capuchin",
    commonName: "Macaco-prego",
    scientificName: "Sapajus apella",
    group: "Novo Mundo",
    continents: ["America do Sul"],
    habitat: "Florestas tropicais, matas secas e areas de transicao.",
    diet: "Onivoro, com frutas, sementes, insetos, ovos e pequenos vertebrados.",
    conservation: "Pouco preocupante",
    size: "30 a 56 cm de corpo, com cauda longa e forte.",
    lifespan: "15 a 25 anos na natureza.",
    social: "Forma grupos inteligentes, cooperativos e com hierarquias flexiveis.",
    description: "Conhecido pela habilidade manual e pela curiosidade intensa.",
    fact: "E uma das especies mais famosas pelo uso de ferramentas, como pedras para quebrar sementes.",
    highlight: "Excelente coordenacao motora e alta capacidade de resolver problemas.",
    image: "./images/capuchin.jpg",
    imageCredit: "Charlie Jackson via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:White-faced_Capuchin_Monkey_(49549848091).jpg"
  },
  {
    id: "spider",
    commonName: "Macaco-aranha-de-cara-preta",
    scientificName: "Ateles chamek",
    group: "Novo Mundo",
    continents: ["America do Sul"],
    habitat: "Florestas umidas altas, principalmente no dossel.",
    diet: "Frugivoro, com frutas maduras como base da dieta.",
    conservation: "Em perigo",
    size: "38 a 63 cm, com cauda preensil maior que o corpo.",
    lifespan: "20 a 30 anos.",
    social: "Vive em grupos grandes, mas se divide em subgrupos menores durante o dia.",
    description: "Tem membros longos e deslocamento muito agil entre galhos altos.",
    fact: "Sua cauda funciona como um quinto membro e ajuda a segurar o corpo no alto das arvores.",
    highlight: "Especialista em locomocao arborea veloz no topo da floresta.",
    image: "./images/spider.jpg",
    imageCredit: "BirdPhotos.com via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Black-headed_Spider_Monkey.jpg"
  },
  {
    id: "howler",
    commonName: "Macaco-uivador-ruivo",
    scientificName: "Alouatta seniculus",
    group: "Novo Mundo",
    continents: ["America do Sul"],
    habitat: "Florestas tropicais densas e areas riparias.",
    diet: "Folivoro-frugivoro, com folhas jovens, flores e frutas.",
    conservation: "Pouco preocupante",
    size: "45 a 67 cm de corpo.",
    lifespan: "15 a 20 anos.",
    social: "Grupos pequenos com vocalizacao forte para marcar territorio.",
    description: "Famoso pelo urro potente que pode ser ouvido a varios quilometros.",
    fact: "O osso hioide ampliado funciona como caixa de ressonancia natural.",
    highlight: "Uma das vocalizacoes mais marcantes entre os primatas.",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Red%20howler%20monkey%20%287958435768%29.jpg?width=900",
    imageCredit: "-JvL- via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Red_howler_monkey_(7958435768).jpg"
  },
  {
    id: "squirrel",
    commonName: "Macaco-esquilo-comum",
    scientificName: "Saimiri sciureus",
    group: "Novo Mundo",
    continents: ["America do Sul"],
    habitat: "Florestas de varzea, matas baixas e bordas florestais.",
    diet: "Insetos, frutas pequenas, flores e aranhas.",
    conservation: "Pouco preocupante",
    size: "25 a 37 cm, com corpo leve e agil.",
    lifespan: "12 a 20 anos.",
    social: "Costuma formar grupos muito numerosos e agitados.",
    description: "Pequeno, rapido e muito ativo durante o dia.",
    fact: "Sua alimentacao rica em insetos ajuda no controle de pequenos invertebrados.",
    highlight: "Excelente equilibrio entre rapidez, visao e sociabilidade.",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Squirrel%20monkey.jpg?width=900",
    imageCredit: "Boris23 via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Squirrel_monkey.jpg"
  },
  {
    id: "lion-tamarin",
    commonName: "Sagui-leao-dourado",
    scientificName: "Leontopithecus rosalia",
    group: "Novo Mundo",
    continents: ["America do Sul"],
    habitat: "Mata Atlantica brasileira.",
    diet: "Frutas, insetos, pequenos vertebrados, nectar e ovos.",
    conservation: "Em perigo",
    size: "20 a 34 cm de corpo.",
    lifespan: "10 a 15 anos na natureza.",
    social: "Grupos familiares muito unidos com cuidado coletivo da prole.",
    description: "Tem pelagem alaranjada vibrante e juba caracteristica.",
    fact: "E um simbolo importante dos programas de conservacao no Brasil.",
    highlight: "Especie simbolo da preservacao da Mata Atlantica.",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Golden%20lion%20tamarin.JPG?width=900",
    imageCredit: "The Lord of the Allosaurs via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Golden_lion_tamarin.JPG"
  },
  {
    id: "mandrill",
    commonName: "Mandril",
    scientificName: "Mandrillus sphinx",
    group: "Velho Mundo",
    continents: ["Africa"],
    habitat: "Florestas tropicais da Africa central.",
    diet: "Onivoro, com frutas, sementes, fungos, invertebrados e pequenos animais.",
    conservation: "Vulneravel",
    size: "Machos podem ultrapassar 80 cm de corpo.",
    lifespan: "20 a 30 anos.",
    social: "Bandos grandes com estrutura social complexa.",
    description: "E um dos macacos mais coloridos e robustos do mundo.",
    fact: "As cores do rosto ficam ainda mais intensas em individuos dominantes.",
    highlight: "Grande porte e forte sinalizacao visual dentro do grupo.",
    image: "./images/mandrill.jpg",
    imageCredit: "Panji Precious via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:The_Mandrill.jpg"
  },
  {
    id: "olive-baboon",
    commonName: "Babuino-anubis",
    scientificName: "Papio anubis",
    group: "Velho Mundo",
    continents: ["Africa"],
    habitat: "Savanas, bosques e areas rochosas.",
    diet: "Onivoro oportunista, com frutas, raizes, sementes e pequenos animais.",
    conservation: "Pouco preocupante",
    size: "50 a 86 cm de corpo.",
    lifespan: "20 a 30 anos.",
    social: "Vive em tropas com varias relacoes de alianca e disputa.",
    description: "Adaptavel e muito bem-sucedido em ambientes variados.",
    fact: "Pode viver tanto em areas abertas quanto perto de vilas humanas, aproveitando recursos diversos.",
    highlight: "Alta flexibilidade ecologica e social.",
    image: "./images/olive-baboon.jpg",
    imageCredit: "Gary M. Stolz / USFWS via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Olive_baboon.jpg"
  },
  {
    id: "japanese-macaque",
    commonName: "Macaco-japones",
    scientificName: "Macaca fuscata",
    group: "Velho Mundo",
    continents: ["Asia"],
    habitat: "Florestas temperadas e montanhas frias do Japao.",
    diet: "Frutas, folhas, sementes, cascas, insetos e brotos.",
    conservation: "Pouco preocupante",
    size: "47 a 60 cm de corpo.",
    lifespan: "20 a 30 anos.",
    social: "Grupos estaveis com forte aprendizagem social.",
    description: "Popularmente chamado de macaco-da-neve.",
    fact: "Algumas populacoes ficaram famosas por usar fontes termais no inverno.",
    highlight: "Grande capacidade de adaptacao a clima frio.",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Japanese%20macaque.jpg?width=900",
    imageCredit: "Scottmliddell via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Japanese_macaque.jpg"
  },
  {
    id: "rhesus",
    commonName: "Macaco-rhesus",
    scientificName: "Macaca mulatta",
    group: "Velho Mundo",
    continents: ["Asia"],
    habitat: "Florestas, pradarias, montanhas e zonas urbanas.",
    diet: "Frutas, sementes, brotos, insetos e alimentos variados.",
    conservation: "Pouco preocupante",
    size: "47 a 64 cm de corpo.",
    lifespan: "20 a 25 anos.",
    social: "Bandos numerosos com hierarquia matrilinear.",
    description: "Uma das especies mais difundidas e estudadas do mundo.",
    fact: "Foi importante em pesquisas biologicas e comportamentais ao longo do seculo XX.",
    highlight: "Altissima adaptabilidade a ambientes modificados.",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Rhesus%20macaques.jpg?width=900",
    imageCredit: "Ronit Dhanphole via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Rhesus_macaques.jpg"
  },
  {
    id: "proboscis",
    commonName: "Macaco-narigudo",
    scientificName: "Nasalis larvatus",
    group: "Velho Mundo",
    continents: ["Asia"],
    habitat: "Manguezais, florestas ribeirinhas e zonas pantanosas de Borneu.",
    diet: "Folhas, frutos verdes e sementes.",
    conservation: "Em perigo",
    size: "Machos podem ter 66 a 76 cm de corpo.",
    lifespan: "15 a 20 anos.",
    social: "Forma harens pequenos e agrupamentos maiores nas margens dos rios.",
    description: "Tem nariz longo e abdomen volumoso por causa da digestao especializada.",
    fact: "E um excelente nadador e atravessa rios com facilidade.",
    highlight: "Especialista de ambientes alagados e vegetacao ribeirinha.",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Proboscis%20monkey.jpg?width=900",
    imageCredit: "Benjamint444 via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Proboscis_monkey.jpg"
  },
  {
    id: "francois-langur",
    commonName: "Langur-de-Francois",
    scientificName: "Trachypithecus francoisi",
    group: "Velho Mundo",
    continents: ["Asia"],
    habitat: "Florestas calcarias e encostas rochosas do sudeste asiatico.",
    diet: "Folhas, brotos, flores e frutas.",
    conservation: "Em perigo",
    size: "48 a 67 cm de corpo.",
    lifespan: "20 anos ou mais.",
    social: "Grupos pequenos com comportamento atento e cauteloso.",
    description: "Pelagem escura com costeletas claras bem marcantes.",
    fact: "A degradacao do habitat em areas calcarias e uma das maiores ameacas para a especie.",
    highlight: "Forte ligacao com ambientes rochosos e arborizados.",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Francois%27%20Langur%200938.jpg?width=900",
    imageCredit: "Dps austin via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Francois%27_Langur_0938.jpg"
  },
  {
    id: "barbary",
    commonName: "Macaco-de-Barbaria",
    scientificName: "Macaca sylvanus",
    group: "Velho Mundo",
    continents: ["Africa", "Europa"],
    habitat: "Bosques montanhosos e florestas mediterraneas.",
    diet: "Frutas, folhas, raizes, sementes e insetos.",
    conservation: "Em perigo",
    size: "55 a 75 cm de corpo.",
    lifespan: "20 a 30 anos.",
    social: "Bandos coesos, com grande participacao dos machos no cuidado dos filhotes.",
    description: "E um dos poucos macacos sem cauda evidente.",
    fact: "A populacao mais famosa fora da Africa vive em Gibraltar.",
    highlight: "Importante exemplo de cuidado parental compartilhado.",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Barbary%20macaque.jpg?width=900",
    imageCredit: "SugarCat1995 via Wikimedia Commons",
    imagePage: "https://commons.wikimedia.org/wiki/File:Barbary_macaque.jpg"
  },
  {
    id: "human",
    commonName: "Macaco original",
    scientificName: "Homo sapiens",
    group: "Primata humano",
    continents: ["Global"],
    habitat: "Cidades, campos, florestas, desertos e praticamente todos os ambientes habitaveis do planeta.",
    diet: "Onivoro, com alimentacao extremamente variada e moldada por cultura.",
    conservation: "Nao se aplica",
    size: "Muito variavel conforme idade, sexo e contexto populacional.",
    lifespan: "Em media varias decadas, com forte influencia de ambiente e acesso a cuidados.",
    social: "Altamente cooperativo, simbolico, tecnologico e capaz de criar culturas complexas.",
    description: "Entrada especial do catalogo para representar o humano que aparece como o original do atlas.",
    fact: "Esta ficha usa sua foto salva localmente dentro do projeto para nao bugar nem depender de links externos.",
    highlight: "O original do atlas, mostrado com foto local e ficha propria.",
    image: humanPhoto,
    imageCredit: "Foto enviada pelo usuario",
    imagePage: ""
  }
];

const threatenedStatuses = new Set(["Vulneravel", "Em perigo", "Criticamente em perigo"]);

const searchInput = document.querySelector("#search-input");
const continentFilter = document.querySelector("#continent-filter");
const groupFilter = document.querySelector("#group-filter");
const statusFilter = document.querySelector("#status-filter");
const resetButton = document.querySelector("#reset-filters");
const catalogGrid = document.querySelector("#catalog-grid");
const comparisonGrid = document.querySelector("#comparison-grid");
const resultsCount = document.querySelector("#results-count");

const detailsName = document.querySelector("#details-name");
const detailsImage = document.querySelector("#details-image");
const detailsSummary = document.querySelector("#details-summary");
const detailsCredit = document.querySelector("#details-credit");
const detailsBadges = document.querySelector("#details-badges");
const detailsList = document.querySelector("#details-list");
const detailsFact = document.querySelector("#details-fact");

const speciesCount = document.querySelector("#species-count");
const continentCount = document.querySelector("#continent-count");
const threatenedCount = document.querySelector("#threatened-count");
const groupCount = document.querySelector("#group-count");
const spotlightName = document.querySelector("#spotlight-name");
const spotlightText = document.querySelector("#spotlight-text");

const cardTemplate = document.querySelector("#card-template");
const comparisonTemplate = document.querySelector("#comparison-template");

let activeSpeciesId = species[0]?.id ?? null;

const monkeyPalette = [
  ["#587a54", "#1a3824"],
  ["#6e7d43", "#22311d"],
  ["#8a6a3e", "#2d2118"],
  ["#4d7a70", "#183132"],
  ["#bc7a29", "#4b2a16"],
  ["#6f5b7d", "#271d33"],
  ["#7c5f3f", "#2d2117"],
  ["#6d8199", "#243042"],
  ["#8b7464", "#342720"],
  ["#7a5e39", "#2c2418"],
  ["#4f6862", "#1b2d2a"],
  ["#7a5a50", "#2b1f1d"]
];

species.forEach((item, index) => {
  const colors = monkeyPalette[index % monkeyPalette.length];
  item.fallbackImage = item.id === "human"
    ? humanFallback
    : createMonkeyPlaceholder(item.commonName, colors[0], colors[1]);
});

function applyImage(node, item) {
  const fallback = item.fallbackImage || defaultPhoto;
  node.alt = `Foto de ${item.commonName}`;
  node.loading = "lazy";
  node.decoding = "async";
  node.src = fallback;

  if (!item.image) {
    return;
  }

  const loader = new Image();
  loader.onload = () => {
    node.src = item.image;
  };
  loader.onerror = () => {
    node.src = fallback;
  };
  loader.src = item.image;
}

function fillSelect(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function buildFilterOptions() {
  const continents = [...new Set(species.flatMap((item) => item.continents))].sort();
  const groups = [...new Set(species.map((item) => item.group))].sort();
  const statuses = [...new Set(species.map((item) => item.conservation))];

  fillSelect(continentFilter, continents);
  fillSelect(groupFilter, groups);
  fillSelect(statusFilter, statuses);
}

function updateHeroMetrics() {
  speciesCount.textContent = String(species.length);
  continentCount.textContent = String(new Set(species.flatMap((item) => item.continents)).size);
  threatenedCount.textContent = String(species.filter((item) => threatenedStatuses.has(item.conservation)).length);
  groupCount.textContent = String(new Set(species.map((item) => item.group)).size);

  const spotlight = species.find((item) => item.id === "lion-tamarin") ?? species[0];
  spotlightName.textContent = spotlight.commonName;
  spotlightText.textContent = `${spotlight.description} ${spotlight.fact}`;
}

function getFilteredSpecies() {
  const search = searchInput.value.trim().toLowerCase();
  const continent = continentFilter.value;
  const group = groupFilter.value;
  const status = statusFilter.value;

  return species.filter((item) => {
    const searchableText = [
      item.commonName,
      item.scientificName,
      item.group,
      item.habitat,
      item.diet,
      item.description,
      item.fact,
      ...item.continents
    ].join(" ").toLowerCase();

    const matchesSearch = !search || searchableText.includes(search);
    const matchesContinent = continent === "Todos" || item.continents.includes(continent);
    const matchesGroup = group === "Todos" || item.group === group;
    const matchesStatus = status === "Todos" || item.conservation === status;

    return matchesSearch && matchesContinent && matchesGroup && matchesStatus;
  });
}

function renderDetails(item) {
  if (!item) {
    detailsImage.removeAttribute("src");
    detailsImage.alt = "Sem imagem selecionada";
    detailsName.textContent = "Nenhuma especie selecionada";
    detailsSummary.textContent = "Ajuste os filtros para voltar a visualizar especies.";
    detailsCredit.textContent = "";
    detailsBadges.innerHTML = "";
    detailsList.innerHTML = "";
    detailsFact.textContent = "Sem dados para exibir.";
    return;
  }

  applyImage(detailsImage, item);
  detailsName.textContent = item.commonName;
  detailsSummary.textContent = item.highlight;
  detailsCredit.innerHTML = "";

  if (item.imageCredit) {
    if (item.imagePage) {
      const creditPrefix = document.createElement("span");
      creditPrefix.textContent = "Foto: ";
      const creditLink = document.createElement("a");
      creditLink.href = item.imagePage;
      creditLink.target = "_blank";
      creditLink.rel = "noreferrer";
      creditLink.textContent = item.imageCredit;
      detailsCredit.append(creditPrefix, creditLink);
    } else {
      detailsCredit.textContent = `Foto: ${item.imageCredit}`;
    }
  }

  detailsBadges.innerHTML = "";

  [item.group, item.conservation, ...item.continents].forEach((text) => {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = text;
    detailsBadges.append(badge);
  });

  const rows = [
    ["Nome cientifico", item.scientificName],
    ["Habitat", item.habitat],
    ["Dieta", item.diet],
    ["Tamanho", item.size],
    ["Longevidade", item.lifespan],
    ["Comportamento social", item.social]
  ];

  detailsList.innerHTML = "";
  rows.forEach(([label, value]) => {
    const row = document.createElement("div");
    row.className = "details-row";
    row.innerHTML = `<dt>${label}</dt><dd>${value}</dd>`;
    detailsList.append(row);
  });

  detailsFact.textContent = item.fact;
}

function renderComparison(items) {
  comparisonGrid.innerHTML = "";

  items.slice(0, 6).forEach((item) => {
    const fragment = comparisonTemplate.content.cloneNode(true);
    fragment.querySelector(".comparison-name").textContent = item.commonName;
    fragment.querySelector(".comparison-continent").textContent = `Continente: ${item.continents.join(", ")}`;
    fragment.querySelector(".comparison-status").textContent = `Conservacao: ${item.conservation}`;
    fragment.querySelector(".comparison-diet").textContent = `Dieta: ${item.diet}`;
    comparisonGrid.append(fragment);
  });
}

function renderCatalog() {
  const filtered = getFilteredSpecies();
  resultsCount.textContent = `${filtered.length} especie${filtered.length === 1 ? "" : "s"} encontrada${filtered.length === 1 ? "" : "s"}`;
  catalogGrid.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Nenhuma especie combina com os filtros atuais.";
    catalogGrid.append(empty);
    renderDetails(null);
    renderComparison([]);
    return;
  }

  if (!filtered.some((item) => item.id === activeSpeciesId)) {
    activeSpeciesId = filtered[0].id;
  }

  filtered.forEach((item) => {
    const fragment = cardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".species-card");
    const photo = fragment.querySelector(".card-photo");

    applyImage(photo, item);
    fragment.querySelector(".card-group").textContent = item.group;
    fragment.querySelector(".card-name").textContent = item.commonName;
    fragment.querySelector(".card-scientific").textContent = item.scientificName;
    fragment.querySelector(".card-description").textContent = item.description;

    const tagsNode = fragment.querySelector(".card-tags");
    [item.conservation, ...item.continents].forEach((text) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = text;
      tagsNode.append(tag);
    });

    if (item.id === activeSpeciesId) {
      card.classList.add("is-active");
    }

    card.addEventListener("click", () => {
      activeSpeciesId = item.id;
      renderCatalog();
    });

    catalogGrid.append(fragment);
  });

  renderDetails(filtered.find((item) => item.id === activeSpeciesId) ?? filtered[0]);
  renderComparison(filtered);
}

function resetFilters() {
  searchInput.value = "";
  continentFilter.value = "Todos";
  groupFilter.value = "Todos";
  statusFilter.value = "Todos";
  activeSpeciesId = species[0]?.id ?? null;
  renderCatalog();
}

[searchInput, continentFilter, groupFilter, statusFilter].forEach((node) => {
  node.addEventListener("input", renderCatalog);
  node.addEventListener("change", renderCatalog);
});

resetButton.addEventListener("click", resetFilters);

buildFilterOptions();
updateHeroMetrics();
renderCatalog();
