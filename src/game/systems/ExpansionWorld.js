/*
 * GERAÇÃO Z: NOVOS CAMINHOS
 * NOVA AURORA — EXPANSION WORLD 2.0
 *
 * Mundo expandido com:
 * - Gramado natural e uniforme
 * - Ruas e calçadas conectadas
 * - Bairros residenciais
 * - Edifícios personalizados
 * - NPCs e interações
 * - Colisões preservadas
 *
 * Dimensões: 3200 x 2240
 * Compatível com Phaser 3.
 */

const WORLD = {
  width: 3200,
  height: 2240,
  oldWidth: 1600,
  oldHeight: 1120,
};

const C = {
  // Terreno
  grass: 0x79b775,
  grassLight: 0x86c180,
  grassDark: 0x6ba969,
  grassDetail: 0x50965b,

  // Ruas
  asphalt: 0x4c5963,
  asphaltLight: 0x5e6972,
  asphaltDark: 0x404c57,

  // Calçadas
  sidewalk: 0xd6cbb6,
  sidewalkLight: 0xe5dac5,

  // Sinalização
  yellow: 0xf1d48b,
  white: 0xf0efe6,

  // Terra
  soil: 0x997b5b,
  soilLight: 0xbba07a,

  // Árvores
  bark: 0x76533d,
  barkLight: 0xad7955,

  shadow: 0x254934,
};

// ==========================================
// PRÉDIOS DA EXPANSÃO
// ==========================================

const BUILDINGS = [
  {
    id: "university",
    name: "UNIVERSIDADE AURORA",
    x: 160,
    y: 1430,
    w: 360,
    h: 260,
    roof: 0x527f98,
    wall: 0xd0e1e8,
    district: "Bairro Universitário",
  },

  {
    id: "library",
    name: "BIBLIOTECA MUNICIPAL",
    x: 1010,
    y: 1420,
    w: 320,
    h: 230,
    roof: 0x94734e,
    wall: 0xf0d6ae,
    district: "Bairro Universitário",
  },

  {
    id: "company",
    name: "TECHNOVA",
    x: 1880,
    y: 130,
    w: 360,
    h: 260,
    roof: 0x356d87,
    wall: 0xbcd9e8,
    district: "Distrito Tecnológico",
  },

  {
    id: "startup",
    name: "HUB DE STARTUPS",
    x: 2520,
    y: 140,
    w: 350,
    h: 250,
    roof: 0x5d659f,
    wall: 0xd6d4ed,
    district: "Distrito Tecnológico",
  },

  {
    id: "community",
    name: "CENTRO COMUNITÁRIO",
    x: 1930,
    y: 789,
    w: 330,
    h: 174,
    roof: 0x62917b,
    wall: 0xe5ddc0,
    district: "Bairro das Palmeiras",
  },

  {
    id: "factory",
    name: "INDÚSTRIA AURORA",
    x: 2100,
    y: 1495,
    w: 420,
    h: 200,
    roof: 0x627588,
    wall: 0xc9d0d4,
    district: "Distrito Industrial",
  },

  {
    id: "logistics",
    name: "CENTRO LOGÍSTICO",
    x: 2740,
    y: 1490,
    w: 270,
    h: 230,
    roof: 0xa27a54,
    wall: 0xe5cba9,
    district: "Distrito Industrial",
  },
];

// ==========================================
// NPCs PRINCIPAIS
// ==========================================

const IMPORTANT_PEOPLE = [
  {
    id: "mentor",
    name: "MARINA",
    x: 615,
    y: 1560,
    shirt: 0x9a69bd,
    hair: 0x49342c,
    text: "Sou orientadora de carreiras. Vamos descobrir novas possibilidades de formação e trabalho!",
  },
  {
    id: "student",
    name: "GABRIEL",
    x: 930,
    y: 1730,
    shirt: 0x4c92be,
    hair: 0x302a28,
    text: "Estou estudando e criando projetos para começar minha carreira.",
  },
  {
    id: "developer",
    name: "SOFIA",
    x: 2340,
    y: 630,
    shirt: 0x69a57c,
    hair: 0x4b3028,
    text: "Trabalho com programação. Resolver problemas é uma das melhores partes da profissão.",
  },
  {
    id: "entrepreneur",
    name: "DAVI",
    x: 2920,
    y: 810,
    shirt: 0xc89953,
    hair: 0x3e3028,
    text: "Empreender exige planejamento, organização e disposição para aprender.",
  },
  {
    id: "neighbor",
    name: "CLARA",
    x: 2350,
    y: 1010,
    shirt: 0xc87589,
    hair: 0x704830,
    text: "O Centro Comunitário oferece cursos e atividades para os moradores.",
  },
  {
    id: "worker",
    name: "ANDRÉ",
    x: 1950,
    y: 1835,
    shirt: 0xdbad52,
    hair: 0x49372c,
    text: "Na indústria, qualificação e segurança são fundamentais.",
  },
];

// ==========================================
// MORADORES
// ==========================================

const RESIDENT_NAMES = [
  "BIA",
  "PEDRO",
  "LÍVIA",
  "MATEUS",
  "JÚLIA",
  "CAIO",
  "NINA",
  "BEATRIZ",
  "JOÃO",
  "LAURA",
  "MIGUEL",
  "ALICE",
  "DANIEL",
  "HELENA",
  "IGOR",
  "ISABEL",
  "LEO",
  "MANU",
  "THIAGO",
  "VITÓRIA",
  "BRUNO",
  "LUANA",
  "FELIPE",
  "CAROL",
];

const RESIDENT_LINES = [
  "Estou procurando meu primeiro emprego e conhecendo as oportunidades da cidade.",
  "A universidade tem vários cursos interessantes. Você já visitou o campus?",
  "Gosto de trabalhar com tecnologia, mas também tenho interesse por design.",
  "Acho importante encontrar equilíbrio entre estudos, trabalho e descanso.",
  "Estou montando meu currículo para tentar uma vaga de estágio.",
  "Meu sonho é abrir um pequeno negócio algum dia.",
  "Sempre encontro gente interessante caminhando pelos bairros de Nova Aurora.",
  "Estou fazendo um curso técnico e aprendendo muitas coisas novas.",
  "Projetos pessoais ajudam a mostrar nossas habilidades.",
  "Não precisamos decidir nosso futuro inteiro de uma vez. Podemos aprender durante o caminho.",
];

const HOUSE_ROOFS = [0xb36b5d, 0x916954, 0x69889b, 0x88779c, 0xae8b68];

const HOUSE_WALLS = [0xf0d8bc, 0xd7e3de, 0xe5c8b6, 0xc9dce7, 0xe8deca];

const SHIRTS = [0x5c9fc0, 0xb17bab, 0x79ab7d, 0xd29b64, 0x9582bc, 0xc87d83];

// ==========================================
// CLASSE PRINCIPAL
// ==========================================

export default class ExpansionWorld {
  constructor(scene) {
    this.scene = scene;

    this.width = WORLD.width;
    this.height = WORLD.height;

    this.seed = 20261120;

    this.buildings = BUILDINGS.map((b) => ({ ...b }));
    this.people = IMPORTANT_PEOPLE.map((p) => ({ ...p }));

    this.roads = [];
    this.houses = [];
    this.trees = [];
    this.bushes = [];
    this.reserved = [];

    this.configureRoads();
    this.configureReservedAreas();

    this.generateHouses();
    this.generateResidents();
    this.generateVegetation();
  }

  // ==========================================
  // GERADOR DETERMINÍSTICO
  // ==========================================

  random() {
    this.seed = (Math.imul(1664525, this.seed) + 1013904223) >>> 0;

    return this.seed / 4294967296;
  }

  integer(min, max) {
    return min + Math.floor(this.random() * (max - min + 1));
  }

  pick(array) {
    return array[this.integer(0, array.length - 1)];
  }

  // ==========================================
  // DESENHO BÁSICO
  // ==========================================

  rect(g, x, y, w, h, color, alpha = 1) {
    if (w <= 0 || h <= 0) return;

    g.fillStyle(color, alpha);

    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  createGraphics() {
    const g = this.scene.add.graphics();
    this.scene.worldLayer.add(g);
    return g;
  }

  label(x, y, value, size = 12, color = "#ffffff") {
    const text = this.scene.add
      .text(x, y, value, {
        fontFamily: "Arial, sans-serif",
        fontSize: `${size}px`,
        fontStyle: "bold",
        color,
        stroke: "#1d3842",
        strokeThickness: 3,
        resolution: 2,
        align: "center",
      })
      .setOrigin(0.5);

    this.scene.worldLayer.add(text);

    return text;
  }

  // ==========================================
  // VERIFICAÇÃO DAS ÁREAS DO MAPA
  // ==========================================

  isExpansion(x, y) {
    return x >= WORLD.oldWidth || y >= WORLD.oldHeight;
  }

  isInsideExpansion(area) {
    if (
      area.x < 0 ||
      area.y < 0 ||
      area.x + area.w > this.width ||
      area.y + area.h > this.height
    ) {
      return false;
    }

    // Impede gerar construções dentro da cidade original.
    return !(area.x < WORLD.oldWidth && area.y < WORLD.oldHeight);
  }

  // ==========================================
  // VERIFICAÇÃO DE SOBREPOSIÇÃO
  // ==========================================

  intersects(a, b, gap = 0) {
    return (
      a.x < b.x + b.w + gap &&
      a.x + a.w + gap > b.x &&
      a.y < b.y + b.h + gap &&
      a.y + a.h + gap > b.y
    );
  }

  // ==========================================
  // RESERVAR ÁREA
  // ==========================================

  reserve(area) {
    this.reserved.push({ ...area });
  }

  // ==========================================
  // VERIFICAR ESPAÇO LIVRE
  // ==========================================

  isFree(area, gap = 0) {
    if (!this.isInsideExpansion(area)) {
      return false;
    }

    return !this.reserved.some((reserved) =>
      this.intersects(area, reserved, gap),
    );
  }

  // ==========================================
  // VERIFICAR SE ESTÁ SOBRE UMA RUA
  // ==========================================

  isOnRoad(x, y, margin = 0) {
    return this.roads.some(
      (road) =>
        x >= road.x - margin &&
        x <= road.x + road.w + margin &&
        y >= road.y - margin &&
        y <= road.y + road.h + margin,
    );
  }

  // ==========================================
  // RUAS DA EXPANSÃO
  // ==========================================

  configureRoads() {
    const add = (x, y, w, h, main = false) => {
      this.roads.push({
        x,
        y,
        w,
        h,
        main,
        horizontal: w >= h,
      });
    };

    // ========================================
    // 1. AVENIDAS PRINCIPAIS
    // ========================================

    // Continuação da avenida vertical original.
    add(704, 1120, 192, 1120, true);

    // Avenida leste.
    add(1600, 480, 1600, 128, true);

    // Ligação com os novos bairros.
    add(1600, 480, 130, 640, true);

    // Avenida vertical central da expansão.
    add(1560, 1120, 170, 1120, true);

    // Avenida vertical leste.
    add(3050, 480, 125, 1760, true);

    // Via horizontal central.
    add(704, 1150, 2496, 110, true);

    // Avenida sul.
    add(0, 1900, 3200, 110, true);

    // ========================================
    // 2. BAIRRO UNIVERSITÁRIO
    // ========================================

    add(0, 1300, 704, 76);
    add(896, 1300, 664, 76);
    add(896, 1780, 664, 76);

    add(570, 1300, 78, 600);
    add(1380, 1300, 78, 600);

    // ========================================
    // 3. DISTRITO TECNOLÓGICO
    // ========================================

    add(1730, 690, 1320, 82);

    add(2350, 0, 86, 480);
    add(2350, 608, 86, 82);

    // ========================================
    // 4. BAIRRO DAS PALMEIRAS
    // ========================================

    add(1730, 1040, 1320, 78);
    add(2700, 772, 78, 268);

    // ========================================
    // 5. DISTRITO INDUSTRIAL
    // ========================================

    add(1730, 1370, 1320, 82);
    add(1730, 1820, 1320, 80);

    add(2620, 1452, 86, 368);
  }

  // ==========================================
  // ÁREAS RESERVADAS
  // ==========================================

  configureReservedAreas() {
    // ========================================
    // 1. RUAS E CALÇADAS
    // ========================================

    for (const road of this.roads) {
      this.reserve({
        x: road.x - 16,
        y: road.y - 16,
        w: road.w + 32,
        h: road.h + 32,
      });
    }

    // ========================================
    // 2. EDIFÍCIOS PRINCIPAIS
    // ========================================

    for (const building of this.buildings) {
      this.reserve({
        x: building.x - 25,
        y: building.y - 45,
        w: building.w + 50,
        h: building.h + 110,
      });
    }

    // ========================================
    // 3. NPCs IMPORTANTES
    // ========================================

    for (const person of this.people) {
      this.reserve({
        x: person.x - 38,
        y: person.y - 80,
        w: 76,
        h: 100,
      });
    }

    // ========================================
    // 4. ÁREA DE PRAÇA
    // ========================================

    this.reserve({
      x: 110,
      y: 2030,
      w: 460,
      h: 165,
    });

    // ========================================
    // 5. ESPAÇO PARA MOBILIÁRIO
    // ========================================

    this.reserve({
      x: 1780,
      y: 830,
      w: 130,
      h: 190,
    });

    // ========================================
    // 6. DIVISAS COM A CIDADE ORIGINAL
    // ========================================

    // Divisa leste.
    this.reserve({
      x: 1570,
      y: 0,
      w: 30,
      h: 1120,
    });

    // Divisa sul.
    this.reserve({
      x: 0,
      y: 1110,
      w: 1570,
      h: 35,
    });
  }

  // ==========================================
  // CASAS E MORADORES
  // CONTINUA NA PARTE 3
  // ==========================================

  // ==========================================
  // GERAÇÃO DAS CASAS
  // ==========================================

  generateHouses() {
    const districts = [
      {
        x: 45,
        y: 1150,
        w: 1480,
        h: 1080,
        stepX: 180,
        stepY: 158,
        kind: "residential",
      },
      {
        x: 1795,
        y: 35,
        w: 1220,
        h: 1090,
        stepX: 180,
        stepY: 160,
        kind: "commercial",
      },
      {
        x: 1795,
        y: 780,
        w: 1220,
        h: 550,
        stepX: 178,
        stepY: 150,
        kind: "residential",
      },
      {
        x: 1795,
        y: 1470,
        w: 1220,
        h: 755,
        stepX: 205,
        stepY: 170,
        kind: "industrial",
      },
    ];

    let index = 0;

    for (const region of districts) {
      for (let y = region.y; y + 140 < region.y + region.h; y += region.stepY) {
        for (
          let x = region.x;
          x + 145 < region.x + region.w;
          x += region.stepX
        ) {
          if (this.random() < 0.13) continue;

          const w =
            region.kind === "industrial"
              ? this.integer(125, 153)
              : this.integer(105, 128);

          const h =
            region.kind === "industrial"
              ? this.integer(100, 113)
              : this.integer(88, 108);

          const hx = x + 8;
          const hy = y + 9;

          const lot = {
            x: hx - 13,
            y: hy - 12,
            w: w + 26,
            h: h + 43,
          };

          // Não constrói sobre ruas, prédios
          // ou outras áreas já reservadas.
          if (!this.isFree(lot, 8)) continue;

          let kind = "house";

          if (region.kind === "industrial") {
            kind = this.random() < 0.65 ? "warehouse" : "house";
          } else if (region.kind === "commercial") {
            kind = this.random() < 0.45 ? "shop" : "house";
          } else if (this.random() < 0.16) {
            kind = "shop";
          }

          this.houses.push({
            id: `house-${index++}`,
            x: hx,
            y: hy,
            w,
            h,
            kind,
            wall: this.pick(HOUSE_WALLS),
            roof: this.pick(HOUSE_ROOFS),
            accent: this.pick([0x4c9987, 0x6e91a8, 0xb28a57, 0x96728f]),
          });

          this.reserve(lot);
        }
      }
    }
  }

  // ==========================================
  // GERAÇÃO DOS MORADORES
  // ==========================================

  generateResidents() {
    const positions = [
      [175, 1400],
      [960, 1390],
      [980, 1730],
      [1480, 1730],
      [480, 1850],
      [1150, 2055],
      [1425, 2120],
      [200, 2050],
      [1840, 600],
      [2300, 635],
      [2820, 640],
      [2950, 940],
      [1850, 1010],
      [2310, 1130],
      [2800, 1130],
      [2900, 1310],
      [1825, 1500],
      [2010, 1800],
      [2600, 1800],
      [2930, 2050],
      [1820, 2125],
      [2400, 2135],
      [2750, 2120],
      [1350, 1865],
    ];

    for (let i = 0; i < positions.length; i++) {
      const [baseX, baseY] = positions[i];

      let selected = null;

      for (let attempt = 0; attempt < 30; attempt++) {
        const x = attempt === 0 ? baseX : baseX + this.integer(-85, 85);

        const y = attempt === 0 ? baseY : baseY + this.integer(-80, 80);

        const area = {
          x: x - 15,
          y: y - 60,
          w: 30,
          h: 70,
        };

        if (this.isFree(area, 10) && !this.isOnRoad(x, y, 8)) {
          selected = { x, y, area };
          break;
        }
      }

      if (!selected) continue;

      this.people.push({
        id: `resident-${i}`,
        name: RESIDENT_NAMES[i],
        x: selected.x,
        y: selected.y,
        shirt: SHIRTS[i % SHIRTS.length],
        hair: i % 2 === 0 ? 0x49352e : 0x6b4634,
        text: RESIDENT_LINES[i % RESIDENT_LINES.length],
      });

      this.reserve(selected.area);
    }
  }

  // ==========================================
  // GERAÇÃO DA VEGETAÇÃO
  // ==========================================

  generateVegetation() {
    const fixedTrees = [
      [60, 1220],
      [60, 1510],
      [60, 1770],
      [1500, 1520],
      [1500, 2090],
      [1840, 85],
      [2980, 120],
      [1835, 810],
      [2970, 950],
      [1840, 1485],
      [3000, 1490],
      [1820, 2100],
      [3020, 2110],
    ];

    const candidates = [...fixedTrees];

    // Árvores adicionais.
    for (let i = 0; i < 165; i++) {
      candidates.push([
        this.integer(42, this.width - 42),
        this.integer(115, this.height - 28),
      ]);
    }

    for (const [x, y] of candidates) {
      const scale = this.pick([0.78, 0.88, 1, 1.08]);

      const area = {
        x: x - 36 * scale,
        y: y - 106 * scale,
        w: 72 * scale,
        h: 110 * scale,
      };

      if (!this.isFree(area, 8)) continue;

      this.trees.push({
        x,
        y,
        scale,
        variant: this.integer(0, 2),
      });

      this.reserve(area);
    }

    // Arbustos menores.
    for (let i = 0; i < 170; i++) {
      const x = this.integer(25, this.width - 25);

      const y = this.integer(25, this.height - 25);

      const area = {
        x: x - 15,
        y: y - 14,
        w: 30,
        h: 28,
      };

      if (!this.isFree(area, 5)) continue;

      this.bushes.push({
        x,
        y,
        variant: this.integer(0, 2),
      });

      this.reserve(area);
    }
  }

  // ==========================================
  // TERRENO DA EXPANSÃO
  // ==========================================

  drawTerrain() {
    const g = this.createGraphics();

    // Base uniforme com a mesma cor
    // utilizada em CityVisuals.js.
    this.rect(
      g,
      WORLD.oldWidth,
      0,
      this.width - WORLD.oldWidth,
      this.height,
      C.grass,
    );

    this.rect(
      g,
      0,
      WORLD.oldHeight,
      WORLD.oldWidth,
      this.height - WORLD.oldHeight,
      C.grass,
    );

    // Camadas do cenário.
    this.drawGrass(g);
    this.drawRoads(g);
    this.drawParks(g);
    this.drawNeighborhoodPlaza(g);
    this.drawStreetFurniture(g);
  }

  // ==========================================
  // PRAÇA DE CONVIVÊNCIA — NOVA AURORA
  // ==========================================

  drawNeighborhoodPlaza(g) {
    const r = (x, y, w, h, color, alpha = 1) =>
      this.rect(g, x, y, w, h, color, alpha);

    const P = {
      stone: 0xb4aa95,
      lightStone: 0xe3d9c4,
      stoneDetail: 0xc8bda9,

      wood: 0x906b4c,
      woodLight: 0xc39565,
      woodDark: 0x574535,

      green: 0x418b59,
      greenLight: 0x81c588,
      greenDark: 0x2c7049,

      metal: 0x3e535a,
      gold: 0xf6daa0,
    };

    // ========================================
    // 1. CAMINHO PRINCIPAL
    // ========================================

    // Conecta a calçada à pequena praça.
    // Evita ocupar toda a área gramada.

    r(1251, 2010, 38, 87, P.stone);
    r(1255, 2010, 30, 87, P.lightStone);

    for (let y = 2021; y < 2090; y += 18) {
      r(1255, y, 30, 2, P.stoneDetail);
    }

    // ========================================
    // 2. PISO CENTRAL
    // ========================================

    r(1182, 2091, 176, 113, P.stone);

    r(1188, 2097, 164, 101, P.lightStone);

    // Contorno interno.
    r(1194, 2103, 152, 3, P.stoneDetail);
    r(1194, 2191, 152, 3, P.stoneDetail);

    // Pequenas divisões do pavimento.
    for (let x = 1205; x < 1345; x += 28) {
      for (let y = 2110; y < 2185; y += 23) {
        r(x, y, 2, 13, P.stoneDetail, 0.5);
      }
    }

    // ========================================
    // 3. JARDINS DECORATIVOS
    // ========================================

    const flowerBeds = [
      { x: 1035, y: 2105, w: 105 },
      { x: 1395, y: 2180, w: 105 },
    ];

    const flowerColors = [0xf6b6c4, 0xf8d88c, 0xcdb6ec, 0xf3f0df];

    for (const bed of flowerBeds) {
      r(bed.x, bed.y, bed.w, 26, P.woodDark);

      r(bed.x + 4, bed.y + 4, bed.w - 8, 18, P.greenDark);

      for (let i = 0; i < 6; i++) {
        const fx = bed.x + 9 + i * 16;
        const fy = bed.y + 8;

        // Folhas.
        r(fx, fy + 5, 12, 7, P.green);

        // Flor.
        r(fx + 2, fy, 8, 8, flowerColors[i % flowerColors.length]);

        // Miolo.
        r(fx + 4, fy + 2, 3, 3, P.gold);
      }
    }

    // ========================================
    // 4. BANCOS DE MADEIRA
    // ========================================

    const drawBench = (x, y) => {
      // Sombra.
      r(x + 4, y + 6, 72, 15, 0x244b36, 0.25);

      // Encosto.
      r(x, y - 11, 74, 11, P.woodDark);
      r(x + 3, y - 8, 68, 5, P.woodLight);

      // Assento.
      r(x - 2, y, 78, 12, P.wood);
      r(x + 2, y + 3, 70, 5, P.woodLight);

      // Pés.
      r(x + 8, y + 11, 7, 9, P.metal);
      r(x + 59, y + 11, 7, 9, P.metal);
    };

    drawBench(1060, 2170);
    drawBench(1410, 2050);

    // ========================================
    // 5. MESA DE XADREZ PIXEL ART
    // ========================================

    const tx = 1270;
    const ty = 2140;

    // Sombra.
    r(tx - 23, ty + 20, 56, 12, 0x50614d, 0.25);

    // Pé central.
    r(tx + 1, ty + 16, 8, 18, P.woodDark);

    // Tampo.
    r(tx - 18, ty - 17, 46, 46, P.woodDark);
    r(tx - 14, ty - 13, 38, 38, P.lightStone);

    // Tabuleiro de xadrez.
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if ((row + col) % 2 === 0) {
          r(tx - 11 + col * 4, ty - 10 + row * 4, 4, 4, P.woodDark);
        }
      }
    }

    // ========================================
    // 6. POSTES DE ILUMINAÇÃO
    // ========================================

    const drawLamp = (x, y) => {
      // Base.
      r(x - 8, y - 2, 16, 7, P.metal);

      // Haste.
      r(x - 3, y - 58, 6, 57, P.metal);

      // Luminária.
      r(x - 12, y - 71, 24, 16, P.metal);
      r(x - 8, y - 67, 16, 9, P.gold);
      r(x - 5, y - 65, 10, 5, 0xfff3cc);

      // Cobertura.
      r(x - 15, y - 74, 30, 5, P.metal);
    };

    drawLamp(1050, 2070);
    drawLamp(1490, 2170);

    // ========================================
    // 7. PLACA DE BOAS-VINDAS
    // ========================================

    r(1194, 2220, 152, 25, P.woodDark);
    r(1199, 2224, 142, 17, P.greenDark);

    this.label(1270, 2232, "PRAÇA DO BAIRRO", 11, "#fff6dd");
  }

  // ==========================================
  // GRAMADO NATURAL 3.0
  // SEM EFEITO QUADRICULADO
  // ==========================================

  drawGrass(g) {
    const previousSeed = this.seed;

    // Semente fixa para manter os detalhes
    // nos mesmos lugares a cada execução.
    this.seed = 917331;

    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    // ========================================
    // 1. PEQUENAS VARIAÇÕES NATURAIS
    // ========================================

    // Antes, o gramado era desenhado
    // em uma grade de 27 em 27 pixels.
    //
    // Agora os detalhes são espalhados
    // aleatoriamente, sem formar blocos.

    for (let i = 0; i < 3400; i++) {
      const x = this.integer(0, this.width - 12);

      const y = this.integer(0, this.height - 12);

      // Não desenha sobre a cidade original.
      if (!this.isExpansion(x, y)) {
        continue;
      }

      const value = this.random();

      if (value < 0.36) {
        r(x, y, this.integer(3, 7), this.integer(2, 5), C.grassLight, 0.12);
      } else if (value < 0.68) {
        r(x, y, this.integer(3, 7), this.integer(2, 5), C.grassDark, 0.12);
      } else {
        // Pequeno tufo de grama.
        r(x, y + 4, 2, 5, C.grassDetail, 0.65);

        r(x + 4, y, 2, 8, C.grassDark, 0.6);

        r(x + 8, y + 3, 2, 5, C.grassDetail, 0.65);
      }
    }

    // ========================================
    // 2. FLORES ESPALHADAS
    // ========================================

    const flowerColors = [0xf3cc98, 0xf1b6c2, 0xe5c6ef, 0xffe0a0];

    for (let i = 0; i < 180; i++) {
      const x = this.integer(12, this.width - 12);

      const y = this.integer(12, this.height - 12);

      if (!this.isExpansion(x, y)) {
        continue;
      }

      const color = this.pick(flowerColors);

      // Caule.
      r(x + 3, y + 4, 2, 7, C.grassDetail);

      // Pétalas.
      r(x, y, 8, 7, color);

      // Centro da flor.
      r(x + 2, y + 2, 4, 3, 0xfff2dc);
    }

    // Restaura o gerador para não alterar
    // a distribuição de outros elementos.
    this.seed = previousSeed;
  }

  // ==========================================
  // ASFALTO E CRUZAMENTOS
  // CONTINUA NA PARTE 4
  // ==========================================

  // ==========================================
  // ASFALTO E CRUZAMENTOS
  // ==========================================

  drawRoads(g) {
    // ========================================
    // 1. CALÇADAS
    // ========================================

    // Primeiro desenhamos todas as calçadas.
    // Isso evita que uma calçada seja pintada
    // por cima do asfalto de outra avenida.

    for (const road of this.roads) {
      this.rect(
        g,
        road.x - 14,
        road.y - 14,
        road.w + 28,
        road.h + 28,
        C.sidewalk,
      );
    }

    // ========================================
    // 2. PISTAS
    // ========================================

    // Depois desenhamos todo o asfalto,
    // mantendo as interseções contínuas.

    for (const road of this.roads) {
      this.rect(g, road.x, road.y, road.w, road.h, C.asphalt);
    }

    // ========================================
    // 3. TEXTURA SUAVE DO ASFALTO
    // ========================================

    const previousSeed = this.seed;

    // Padrão fixo de detalhes.
    this.seed = 71028;

    for (const road of this.roads) {
      for (let y = road.y + 13; y + 3 < road.y + road.h - 7; y += 31) {
        for (let x = road.x + 12; x + 10 < road.x + road.w - 7; x += 35) {
          const value = this.random();

          // Evita texturas sobrepostas
          // nos cruzamentos.
          if (this.roadOverlapPoint(x + 5, y + 2, road)) {
            continue;
          }

          if (value < 0.13) {
            this.rect(g, x, y, 10, 2, C.asphaltLight, 0.23);
          } else if (value > 0.94) {
            this.rect(g, x, y, 7, 3, C.asphaltDark, 0.23);
          }
        }
      }
    }

    // Restaura o gerador.
    this.seed = previousSeed;

    // ========================================
    // 4. SINALIZAÇÃO
    // ========================================

    this.drawRoadMarkings(g);
    this.drawCrosswalks(g);
  }

  // ==========================================
  // DETECÇÃO DE CRUZAMENTOS
  // ==========================================

  roadOverlapPoint(x, y, current) {
    return this.roads.some(
      (road) =>
        road !== current &&
        x >= road.x &&
        x < road.x + road.w &&
        y >= road.y &&
        y < road.y + road.h,
    );
  }

  // ==========================================
  // MARCAÇÕES DAS AVENIDAS
  // ==========================================

  drawRoadMarkings(g) {
    for (const road of this.roads) {
      // Apenas avenidas principais
      // recebem faixa central.
      if (!road.main) continue;

      if (road.horizontal) {
        // ====================================
        // AVENIDA HORIZONTAL
        // ====================================

        const cy = road.y + road.h / 2;

        for (let x = road.x + 24; x + 44 < road.x + road.w - 12; x += 100) {
          // Não desenha faixa central
          // dentro de cruzamentos.
          if (
            this.roadOverlapPoint(x + 10, cy, road) ||
            this.roadOverlapPoint(x + 34, cy, road)
          ) {
            continue;
          }

          this.rect(g, x, cy - 3, 44, 6, C.yellow, 0.85);
        }
      } else {
        // ====================================
        // AVENIDA VERTICAL
        // ====================================

        const cx = road.x + road.w / 2;

        for (let y = road.y + 22; y + 36 < road.y + road.h - 12; y += 92) {
          if (
            this.roadOverlapPoint(cx, y + 8, road) ||
            this.roadOverlapPoint(cx, y + 28, road)
          ) {
            continue;
          }

          this.rect(g, cx - 3, y, 6, 36, C.yellow, 0.85);
        }
      }
    }
  }

  // ==========================================
  // FAIXAS DE PEDESTRES
  // ==========================================

  drawCrosswalks(g) {
    const crossings = [
      // Avenida leste.
      {
        x: 1675,
        y: 490,
        w: 96,
        h: 43,
      },

      // Cruzamento central.
      {
        x: 1650,
        y: 1160,
        w: 96,
        h: 43,
      },

      // Avenida sul — setor oeste.
      {
        x: 752,
        y: 1925,
        w: 96,
        h: 43,
      },

      // Avenida sul — setor central.
      {
        x: 1600,
        y: 1925,
        w: 96,
        h: 43,
      },

      // Avenida leste — conexão sul.
      {
        x: 3060,
        y: 1160,
        w: 96,
        h: 43,
      },
    ];

    for (const crossing of crossings) {
      for (let i = 0; i < 6; i++) {
        this.rect(
          g,
          crossing.x + i * 17,
          crossing.y,
          11,
          crossing.h,
          C.white,
          0.9,
        );
      }
    }
  }

  // ==========================================
  // PARQUES E MOBILIÁRIO URBANO
  // CONTINUA NA PARTE 5
  // ==========================================

  // ==========================================
  // PARQUES — VERSÃO 2.0
  // ==========================================

  drawParks(g) {
    const parks = [
      {
        x: 120,
        y: 2040,
        w: 430,
        h: 145,
        fountain: true,
      },
      {
        x: 1785,
        y: 835,
        w: 110,
        h: 180,
        fountain: false,
      },
    ];

    const r = (x, y, w, h, color, alpha = 1) =>
      this.rect(g, x, y, w, h, color, alpha);

    for (const p of parks) {
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;

      // ======================================
      // 1. ESTRUTURA DO PARQUE
      // ======================================

      // Sombra externa.
      r(p.x + 5, p.y + 7, p.w, p.h, 0x47674d, 0.35);

      // Moldura de pedra.
      r(p.x, p.y, p.w, p.h, 0xa99d83);

      r(p.x + 6, p.y + 6, p.w - 12, p.h - 12, 0xddd0b5);

      // Jardim.
      r(p.x + 14, p.y + 14, p.w - 28, p.h - 28, C.grass);

      // Pequenos detalhes naturais.
      for (let i = 0; i < 9; i++) {
        const gx = p.x + 24 + i * ((p.w - 48) / 9);

        r(gx, p.y + 24, 11, 3, C.grassLight, 0.45);

        r(gx, p.y + p.h - 30, 9, 3, C.grassDark, 0.35);
      }

      // ======================================
      // 2. CAMINHOS
      // ======================================

      if (p.fountain) {
        // Caminho horizontal.
        r(p.x + 15, cy - 12, p.w - 30, 24, 0xb7a98f);

        r(p.x + 15, cy - 9, p.w - 30, 18, 0xe7dbc2);

        // Caminho vertical.
        r(cx - 14, p.y + 15, 28, p.h - 30, 0xb7a98f);

        r(cx - 11, p.y + 15, 22, p.h - 30, 0xe7dbc2);

        // Divisões das pedras.
        for (let x = p.x + 26; x < p.x + p.w - 20; x += 27) {
          if (Math.abs(x - cx) < 57) continue;

          r(x, cy - 8, 2, 16, 0xc8b89f, 0.7);
        }

        // ====================================
        // 3. CHAFARIZ PRINCIPAL
        // ====================================

        // Sombra.
        g.fillStyle(0x3b655d, 0.35);
        g.fillEllipse(cx + 4, cy + 6, 126, 90);

        // Estrutura externa.
        r(cx - 44, cy - 45, 88, 90, 0x4a6473);

        r(cx - 59, cy - 31, 118, 62, 0x4a6473);

        // Bordas de pedra.
        r(cx - 41, cy - 40, 82, 80, 0x8ca6ae);

        r(cx - 54, cy - 27, 108, 54, 0x8ca6ae);

        // Água.
        r(cx - 37, cy - 34, 74, 68, 0x399bb7);
        r(cx - 48, cy - 22, 96, 44, 0x399bb7);

        // Água clara.
        r(cx - 32, cy - 29, 64, 58, 0x77d6eb);
        r(cx - 42, cy - 17, 84, 34, 0x77d6eb);

        // Reflexos.
        r(cx - 36, cy - 12, 15, 3, 0xd6f9ff);
        r(cx + 20, cy - 7, 13, 3, 0xd6f9ff);
        r(cx - 25, cy + 16, 17, 3, 0xb8f1fa);
        r(cx + 14, cy + 20, 12, 3, 0xb8f1fa);

        // ====================================
        // 4. PEDESTAL E JATOS D'ÁGUA
        // ====================================

        // Base.
        r(cx - 19, cy + 10, 38, 12, 0x6a8b9b);
        r(cx - 15, cy + 6, 30, 13, 0xe4efec);

        // Coluna.
        r(cx - 7, cy - 17, 14, 25, 0xb5ced3);
        r(cx - 4, cy - 19, 8, 26, 0xf1f9f3);

        // Taça.
        r(cx - 20, cy - 23, 40, 7, 0x6c94a4);
        r(cx - 16, cy - 27, 32, 7, 0xd7e9e9);

        // Jato principal.
        r(cx - 3, cy - 49, 6, 23, 0xb9f4ff);
        r(cx - 6, cy - 42, 3, 13, 0xe3fbff);
        r(cx + 4, cy - 42, 3, 13, 0xe3fbff);

        // Água caindo.
        r(cx - 21, cy - 16, 4, 15, 0xb9f4ff);
        r(cx + 17, cy - 16, 4, 15, 0xb9f4ff);

        // Respingos.
        for (const [dx, dy] of [
          [-31, -7],
          [28, -12],
          [-26, 21],
          [27, 17],
        ]) {
          r(cx + dx, cy + dy, 5, 3, 0xe2fbff);
        }

        // ====================================
        // 5. BANCOS DECORATIVOS
        // ====================================

        const drawParkBench = (bx, by) => {
          // Sombra.
          r(bx - 24, by + 3, 48, 15, 0x506f58, 0.3);

          // Encosto.
          r(bx - 23, by - 12, 46, 10, 0x664b37);
          r(bx - 20, by - 9, 40, 3, 0xc18e5c);
          r(bx - 20, by - 4, 40, 2, 0xa8794c);

          // Assento.
          r(bx - 25, by, 50, 10, 0x654832);
          r(bx - 22, by + 2, 44, 4, 0xbd8c5b);

          // Pés.
          r(bx - 18, by + 10, 5, 8, 0x49545a);
          r(bx + 13, by + 10, 5, 8, 0x49545a);
        };

        drawParkBench(p.x + 92, p.y + 44);
        drawParkBench(p.x + p.w - 92, p.y + 44);

        drawParkBench(p.x + 92, p.y + 111);
        drawParkBench(p.x + p.w - 92, p.y + 111);

        // ====================================
        // 6. CANTEIROS FLORIDOS
        // ====================================

        const drawFlowerBed = (bx, by, bw) => {
          r(bx, by, bw, 16, 0x987e5f);
          r(bx + 3, by + 3, bw - 6, 10, 0x488a56);

          const colors = [0xffd88f, 0xf4a9c0, 0xd3aaf6, 0xffffff];

          const count = Math.floor((bw - 12) / 15);

          for (let i = 0; i < count; i++) {
            const fx = bx + 8 + i * 15;

            r(fx, by + 5, 7, 7, colors[i % colors.length]);

            r(fx + 2, by + 7, 3, 3, 0xffefba);
          }
        };

        drawFlowerBed(p.x + 21, p.y + 18, 115);
        drawFlowerBed(p.x + p.w - 136, p.y + 18, 115);

        drawFlowerBed(p.x + 21, p.y + p.h - 34, 115);

        drawFlowerBed(p.x + p.w - 136, p.y + p.h - 34, 115);

        // ====================================
        // 7. POSTES ORNAMENTAIS
        // ====================================

        const drawParkLamp = (lx, ly) => {
          r(lx - 3, ly - 24, 6, 31, 0x485b64);

          r(lx - 7, ly + 5, 14, 5, 0x40505a);

          r(lx - 11, ly - 41, 22, 18, 0x344b53);

          r(lx - 8, ly - 38, 16, 12, 0xffdfa0);

          r(lx - 5, ly - 35, 10, 6, 0xfff6c9);

          r(lx - 13, ly - 44, 26, 5, 0x344b53);
        };

        drawParkLamp(p.x + 25, p.y + 70);

        drawParkLamp(p.x + p.w - 25, p.y + 70);

        // ====================================
        // 8. PLACA DO PARQUE
        // ====================================

        r(cx - 63, p.y + p.h - 25, 126, 21, 0x315e52);

        r(cx - 59, p.y + p.h - 22, 118, 15, 0x477d66);

        this.label(cx, p.y + p.h - 15, "JARDIM DAS ÁGUAS", 10, "#fff6d9");
      } else {
        // ====================================
        // PARQUE SECUNDÁRIO
        // ====================================

        // Caminho central vertical.
        r(cx - 9, p.y + 15, 18, p.h - 30, 0xe3d6bb);

        // Caminhos laterais.
        r(p.x + 14, cy - 8, p.w - 28, 16, 0xd3c3a7);

        // Jardins.
        const flowers = [0xf6b4bd, 0xf6d68e, 0xd2a8ee];

        for (let i = 0; i < 5; i++) {
          const fy = p.y + 25 + i * 29;

          for (const fx of [p.x + 25, p.x + p.w - 32]) {
            r(fx, fy, 9, 9, flowers[i % flowers.length]);

            r(fx + 3, fy + 3, 3, 3, 0xfff3bb);
          }
        }

        // Arbustos.
        for (const bx of [p.x + 19, p.x + p.w - 34]) {
          r(bx, p.y + 70, 15, 13, 0x387d4d);

          r(bx + 3, p.y + 66, 10, 12, 0x6bb777);
        }

        this.label(cx, p.y + p.h - 12, "JARDIM", 10, "#fff6d9");
      }
    }
  }

  // ==========================================
  // OBJETOS URBANOS
  // ==========================================

  drawStreetFurniture(g) {
    const benches = [
      [260, 1850],
      [1110, 1865],
      [1920, 1040],
      [2840, 1025],
      [1880, 2045],
      [2800, 2040],
    ];

    for (const [x, y] of benches) {
      this.drawBench(g, x, y);
    }

    const lamps = [
      [665, 1415],
      [925, 1415],
      [665, 1755],
      [1500, 1720],
      [1835, 610],
      [2470, 625],
      [2990, 625],
      [1830, 1290],
      [2470, 1285],
      [2990, 1290],
      [1830, 2035],
      [2470, 2035],
      [2990, 2035],
    ];

    for (const [x, y] of lamps) {
      this.drawLamp(g, x, y);
    }
  }

  // ==========================================
  // BANCO URBANO
  // ==========================================

  drawBench(g, x, y) {
    // Sombra.
    this.rect(g, x + 5, y + 12, 55, 7, 0x554334);

    // Estrutura.
    this.rect(g, x, y, 65, 12, 0x936b4c);

    // Madeira.
    this.rect(g, x + 4, y + 2, 57, 5, 0xbe9062);

    // Pés.
    this.rect(g, x + 8, y + 13, 7, 12, 0x564638);

    this.rect(g, x + 50, y + 13, 7, 12, 0x564638);
  }

  // ==========================================
  // POSTE URBANO
  // ==========================================

  drawLamp(g, x, y) {
    // Haste.
    this.rect(g, x - 3, y - 48, 6, 55, 0x415b67);

    // Luminária.
    this.rect(g, x - 8, y - 55, 16, 10, 0x334956);

    this.rect(g, x - 6, y - 52, 12, 6, 0xffdfa2);

    // Cobertura.
    this.rect(g, x - 11, y - 58, 22, 3, 0x5f7881);
  }

  // ==========================================
  // DESENHO DOS OBJETOS DO MUNDO
  // ==========================================

  drawPlaces() {
    const g = this.createGraphics();

    // ========================================
    // 1. CASAS, LOJAS E GALPÕES
    // ========================================

    for (const house of this.houses) {
      this.drawHouse(g, house);

      // Colisão física.
      this.scene.addObstacle(
        house.x - 5,
        house.y + 20,
        house.w + 10,
        house.h - 14,
      );
    }

    // ========================================
    // 2. EDIFÍCIOS PRINCIPAIS
    // ========================================

    for (const building of this.buildings) {
      if (building.id === "library") {
        this.drawLibraryExterior(g, building);
      } else if (building.id === "university") {
        this.drawUniversityExterior(g, building);
      } else if (building.id === "factory") {
        this.drawFactoryExterior(g, building);
      } else if (building.id === "logistics") {
        this.drawLogisticsExterior(g, building);
      } else if (building.id === "community") {
        this.drawCommunityExterior(g, building);
      } else if (building.id === "company") {
        this.drawTechNovaExterior(g, building);
      } else if (building.id === "startup") {
        this.drawStartupExterior(g, building);
      } else {
        this.drawMainBuilding(g, building);
      }

      // Colisão do edifício.
      this.scene.addObstacle(
        building.x - 12,
        building.y,
        building.w + 24,
        building.h,
      );

      // Ponto de entrada.
      this.scene.worldInteractions.push({
        x: building.x + building.w / 2,
        y: building.y + building.h + 19,
        radius: 65,
        type: "door",
        id: building.id,
      });
    }

    // ========================================
    // 3. ARBUSTOS
    // ========================================

    for (const bush of this.bushes) {
      this.drawBush(g, bush);
    }

    // ========================================
    // 4. ÁRVORES
    // ========================================

    for (const tree of this.trees) {
      this.drawTree(g, tree);

      const radius = Math.ceil(9 * tree.scale);

      this.scene.addObstacle(
        tree.x - radius,
        tree.y - 17 * tree.scale,
        radius * 2,
        23 * tree.scale,
      );
    }

    // ========================================
    // 5. MORADORES E NPCs
    // ========================================

    for (const person of this.people) {
      this.drawPerson(g, person);

      this.label(person.x, person.y - 78, person.name, 11);

      this.scene.worldInteractions.push({
        x: person.x,
        y: person.y,
        radius: 74,
        type: "expansion-npc",
        id: person.id,
      });
    }

    // ========================================
    // 6. PLACAS DOS BAIRROS
    // ========================================

    this.drawSigns(g);
  }

  // ==========================================
  // CASAS E FACHADAS
  // CONTINUA NA PARTE 6
  // ==========================================

  // ==========================================
  // CASAS, LOJAS E GALPÕES
  // ==========================================

  drawHouse(g, b) {
    this.drawYard(g, b);

    const { x, y, w, h } = b;

    const isSimpleHouse = b.kind === "house";

    // Casas residenciais seguem um visual
    // parecido com a casa do protagonista.
    const roofColor = isSimpleHouse ? 0xb56d63 : b.roof;

    const wallColor = isSimpleHouse ? 0xe8e7e2 : b.wall;

    // ========================================
    // 1. SOMBRA DA CONSTRUÇÃO
    // ========================================

    this.rect(g, x + 6, y + 10, w, h, C.shadow, 0.16);

    // ========================================
    // 2. CORPO DA CONSTRUÇÃO
    // ========================================

    this.rect(g, x, y + 22, w, h - 22, wallColor);

    // Rodapé.
    this.rect(g, x, y + h - 10, w, 10, 0xb3b1aa);

    // ========================================
    // 3. TELHADO
    // ========================================

    // Sombra.
    this.rect(g, x - 4, y + 5, w + 8, 30, 0x4a403d, 0.22);

    // Cobertura principal.
    this.rect(g, x - 4, y, w + 8, 31, roofColor);

    // Reflexo superior.
    this.rect(g, x - 4, y, w + 8, 3, 0xffffff, 0.1);

    // Detalhes das telhas.
    for (let px = x + 10; px < x + w - 10; px += 22) {
      this.rect(g, px, y + 10, 13, 2, 0xffffff, 0.1);
    }

    // Friso entre telhado e parede.
    this.rect(g, x, y + 30, w, 4, 0xf3eadf, 0.45);

    // ========================================
    // 4. FACHADA ESPECÍFICA
    // ========================================

    if (b.kind === "warehouse") {
      this.drawWarehouseFront(g, b);
    } else if (b.kind === "shop") {
      this.drawShopFront(g, b);
    } else {
      this.drawHomeFront(g, b);
    }
  }

  // ==========================================
  // QUINTAIS DAS CONSTRUÇÕES
  // ==========================================

  drawYard(g, b) {
    const x = b.x - 12;
    const y = b.y - 12;
    const w = b.w + 24;
    const h = b.h + 39;

    // Base do lote.
    this.rect(g, x, y, w, h, 0x72a86d);

    // Gramado do quintal.
    this.rect(g, x + 4, y + 4, w - 8, h - 8, 0x8bc281);

    // Caminho até a porta.
    this.rect(g, b.x + b.w / 2 - 13, b.y + b.h - 10, 26, 33, C.sidewalk);

    // Arbustos ornamentais.
    this.rect(g, x + 9, y + h - 24, 24, 13, 0x519b5f);

    this.rect(g, x + w - 33, y + h - 24, 24, 13, 0x519b5f);
  }

  // ==========================================
  // JANELAS PIXEL ART
  // ==========================================

  drawWindow(g, x, y, w = 27, h = 28) {
    // Moldura externa.
    this.rect(g, x - 3, y - 3, w + 6, h + 6, 0xf2eadc);

    // Vidro.
    this.rect(g, x, y, w, h, 0x87c9dc);

    // Divisão central.
    this.rect(g, x + w / 2 - 2, y, 4, h, 0x537e93);

    // Acabamento inferior.
    this.rect(g, x, y + h - 4, w, 4, 0x5698ab);

    // Peitoril.
    this.rect(g, x - 5, y + h + 1, w + 10, 4, 0xc9ab84);
  }

  // ==========================================
  // FACHADA RESIDENCIAL
  // ==========================================

  drawHomeFront(g, b) {
    const { x, y, w, h } = b;

    // Duas janelas.
    this.drawWindow(g, x + 13, y + 47);

    this.drawWindow(g, x + w - 40, y + 47);

    // ========================================
    // PORTA PRINCIPAL
    // ========================================

    const dx = x + w / 2 - 17;
    const dy = y + h - 48;

    // Moldura.
    this.rect(g, dx - 4, dy - 4, 42, 52, 0x59453b);

    // Porta.
    this.rect(g, dx, dy, 34, 48, 0x9b7354);

    // Painel decorativo.
    this.rect(g, dx + 6, dy + 5, 22, 29, 0xb88c68);

    // Maçaneta.
    this.rect(g, dx + 26, dy + 28, 4, 4, 0xf8dfa1);

    // Importante:
    // esta casa é decorativa.
    // Não cria interação de entrada.
  }

  // ==========================================
  // FACHADA COMERCIAL
  // ==========================================

  drawShopFront(g, b) {
    const { x, y, w, h } = b;

    // ========================================
    // 1. TOLDO
    // ========================================

    this.rect(g, x + 8, y + 42, w - 16, 16, b.accent);

    // Listras do toldo.
    for (let px = x + 10; px < x + w - 10; px += 24) {
      this.rect(g, px, y + 43, 12, 15, C.sidewalkLight);
    }

    // ========================================
    // 2. VITRINE
    // ========================================

    this.drawWindow(g, x + 14, y + 67, 42, 30);

    // ========================================
    // 3. PORTA DE VIDRO
    // ========================================

    this.rect(g, x + w - 50, y + h - 58, 36, 58, 0x465761);

    this.rect(g, x + w - 46, y + h - 54, 28, 51, 0x9ed1dd);

    // Maçaneta.
    this.rect(g, x + w - 26, y + h - 24, 3, 6, 0xffe6b0);
  }

  // ==========================================
  // FACHADA INDUSTRIAL — GALPÃO
  // ==========================================

  drawWarehouseFront(g, b) {
    const { x, y, w, h } = b;

    // Portão metálico.
    this.rect(g, x + 17, y + 43, w - 34, h - 43, 0x536b76);

    // Divisões horizontais do portão.
    for (let py = y + 52; py < y + h - 8; py += 14) {
      this.rect(g, x + 23, py, w - 46, 3, 0x8499a3);
    }

    // Detalhe superior.
    this.rect(g, x + 8, y + 38, w - 16, 7, b.accent);
  }

  // ==========================================
  // FACHADA GENÉRICA DOS EDIFÍCIOS
  // ==========================================

  drawMainBuilding(g, b) {
    const { x, y, w, h } = b;

    // ========================================
    // 1. SOMBRA E PAREDES
    // ========================================

    this.rect(g, x + 13, y + 14, w, h, C.shadow, 0.28);

    this.rect(g, x, y + 28, w, h - 28, b.wall);

    // Rodapé.
    this.rect(g, x, y + h - 18, w, 18, 0x90978f, 0.27);

    // ========================================
    // 2. TELHADO
    // ========================================

    this.rect(g, x - 8, y + 5, w + 16, 42, 0x243947, 0.32);

    this.rect(g, x - 8, y, w + 16, 42, b.roof);

    this.rect(g, x - 8, y, w + 16, 5, 0xffffff, 0.12);

    for (let px = x + 18; px < x + w - 16; px += 46) {
      this.rect(g, px, y + 11, 23, 3, 0xffffff, 0.13);
    }

    // ========================================
    // 3. JANELAS
    // ========================================

    const columns = Math.max(2, Math.floor((w - 60) / 85));

    const gap = (w - 75) / columns;

    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < columns; col++) {
        this.drawWindow(g, x + 34 + col * gap, y + 73 + row * 69, 41, 38);
      }
    }

    // ========================================
    // 4. PORTA PRINCIPAL
    // ========================================

    const dx = x + w / 2 - 30;
    const dy = y + h - 72;

    // Moldura.
    this.rect(g, dx - 7, dy - 5, 74, 77, 0x59463b);

    // Porta.
    this.rect(g, dx, dy, 60, 72, 0x967355);

    // Detalhe decorativo.
    this.rect(g, dx + 9, dy + 8, 41, 44, 0xb78e69);

    // Maçaneta.
    this.rect(g, dx + 48, dy + 40, 6, 6, 0xffe2a1);

    // ========================================
    // 5. ESCADARIA
    // ========================================

    this.rect(g, dx - 15, y + h, 90, 12, 0xd2c6ad);

    this.rect(g, dx - 23, y + h + 12, 106, 9, 0xb6a98c);

    // ========================================
    // 6. IDENTIFICAÇÃO E INTERAÇÃO
    // ========================================

    this.label(x + w / 2, y + 56, b.name, 14);

    this.label(x + w / 2, y + h + 39, "E  ENTRAR", 12, "#e4fff0");
  }

  // ==========================================
  // PRÓXIMA PARTE:
  // UNIVERSIDADE, INDÚSTRIA E CENTRO LOGÍSTICO
  // ==========================================

  // ==========================================
  // UNIVERSIDADE AURORA — FACHADA 2.0
  // ==========================================

  drawUniversityExterior(g, b) {
    const { x, y, w, h } = b;
    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      navy: 0x203649,
      dark: 0x2b485e,
      roof: 0x426e8a,
      roofLight: 0x80adc0,
      wall: 0xdce7e5,
      wallLight: 0xf3f0e8,
      column: 0xb9ced2,
      white: 0xf8faf4,
      glass: 0x83c7dd,
      glassLight: 0xbdeaf2,
      gold: 0xe8c77d,
      stone: 0x9cacb1,
      stoneLight: 0xdce5e1,
      green: 0x427f63,
      greenLight: 0x70b78d,
    };

    // ========================================
    // 1. PÁTIO EXTERNO
    // ========================================

    // Base de concreto.
    r(x - 27, frontY + 4, w + 54, 55, T.stone);

    r(x - 22, frontY + 9, w + 44, 44, T.stoneLight);

    // Piso central de acesso.
    r(cx - 49, frontY, 98, 58, T.white);

    // Divisões do piso.
    for (let i = 0; i < 3; i++) {
      r(cx - 45, frontY + 16 + i * 13, 90, 2, T.stone, 0.4);
    }

    // ========================================
    // 2. JARDINS SIMÉTRICOS
    // ========================================

    const gardens = [
      { gx: x - 14, gw: 122 },
      { gx: x + w - 108, gw: 122 },
    ];

    for (const garden of gardens) {
      const { gx, gw } = garden;

      // Canteiro.
      r(gx, frontY + 17, gw, 28, T.navy);

      r(gx + 4, frontY + 20, gw - 8, 22, T.green);

      // Arbustos.
      for (let i = 0; i < 5; i++) {
        const px = gx + 10 + i * 21;

        r(px, frontY + 25, 15, 13, 0x286c50);
        r(px + 3, frontY + 21, 12, 11, T.greenLight);
        r(px + 6, frontY + 19, 5, 4, 0x9ad6a0);
      }
    }

    // ========================================
    // 3. SOMBRA E ESTRUTURA
    // ========================================

    // Sombra lateral.
    r(x + 10, y + 15, w, h, T.navy, 0.2);

    // Corpo principal.
    r(x, y + 35, w, h - 35, T.wall);

    // Pintura clara.
    r(x + 10, y + 43, w - 20, h - 61, T.wallLight);

    // Faixa inferior.
    r(x, frontY - 25, w, 25, T.stone);

    r(x + 6, frontY - 22, w - 12, 18, T.column);

    // ========================================
    // 4. COLUNAS LATERAIS
    // ========================================

    for (const px of [x + 8, x + w - 22]) {
      r(px, y + 43, 15, h - 43, T.navy);

      r(px + 3, y + 47, 9, h - 51, T.column);

      r(px + 5, y + 52, 3, h - 62, T.white, 0.55);

      // Base e capitel.
      r(px - 4, y + 43, 23, 9, T.roofLight);
      r(px - 4, frontY - 12, 23, 12, T.roofLight);
    }

    // ========================================
    // 5. TELHADO INSTITUCIONAL
    // ========================================

    // Sombra.
    r(x - 17, y + 7, w + 34, 49, T.navy);

    // Cobertura principal.
    r(x - 13, y, w + 26, 43, T.roof);

    // Bordas metálicas.
    r(x - 13, y, w + 26, 5, T.roofLight);

    r(x - 18, y + 39, w + 36, 13, T.navy);

    r(x - 14, y + 40, w + 28, 3, T.roofLight);

    // Detalhes do telhado.
    for (let px = x + 18; px < x + w - 15; px += 43) {
      r(px, y + 15, 24, 3, T.roofLight, 0.5);
    }

    // ========================================
    // 6. FRISO ENTRE OS ANDARES
    // ========================================

    r(x + 20, y + 151, w - 40, 8, T.navy);

    r(x + 23, y + 151, w - 46, 3, T.roofLight);

    // ========================================
    // 7. JANELAS PIXEL ART
    // ========================================

    const window = (wx, wy, ww = 58, wh = 48) => {
      // Moldura externa.
      r(wx - 5, wy - 5, ww + 10, wh + 10, T.navy);

      // Vidro.
      r(wx, wy, ww, wh, T.glass);

      // Reflexos.
      r(wx + 5, wy + 5, 13, wh - 10, T.glassLight, 0.75);

      r(wx + ww - 13, wy + 6, 6, wh - 12, T.white, 0.18);

      // Divisória central.
      r(wx + ww / 2 - 2, wy, 4, wh, T.navy);

      // Divisória horizontal.
      r(wx, wy + wh / 2 - 2, ww, 4, T.navy);

      // Peitoril.
      r(wx - 8, wy + wh, ww + 16, 7, T.stone);

      // Brilho do peitoril.
      r(wx - 5, wy + wh, ww + 10, 2, T.white, 0.55);
    };

    // Duas janelas superiores.
    window(x + 35, y + 96);
    window(x + w - 93, y + 96);

    // Duas janelas inferiores.
    window(x + 35, y + 174);
    window(x + w - 93, y + 174);

    // ========================================
    // 8. EMBLEMA ACADÊMICO CENTRAL
    // ========================================

    // Painel do emblema.
    r(cx - 35, y + 101, 70, 46, T.navy);

    r(cx - 31, y + 105, 62, 38, T.roof);

    // Livro aberto estilizado.
    r(cx - 21, y + 114, 19, 19, T.white);
    r(cx + 2, y + 114, 19, 19, T.white);

    r(cx - 2, y + 111, 4, 25, T.gold);

    // Linhas das páginas.
    for (let i = 0; i < 3; i++) {
      r(cx - 17, y + 118 + i * 5, 11, 2, T.roofLight);
      r(cx + 6, y + 118 + i * 5, 11, 2, T.roofLight);
    }

    // ========================================
    // 9. LETREIRO PRINCIPAL
    // ========================================

    r(cx - 143, y + 56, 286, 37, T.navy);

    r(cx - 137, y + 61, 274, 27, T.roof);

    // Linha dourada.
    r(cx - 132, y + 63, 264, 3, T.gold);

    this.label(cx, y + 76, "UNIVERSIDADE AURORA", 13, "#fff6de");

    // ========================================
    // 10. PORTAL DA ENTRADA
    // ========================================

    const doorTop = frontY - 101;

    // Moldura externa.
    r(cx - 64, doorTop - 8, 128, 109, T.navy);

    // Estrutura interna.
    r(cx - 57, doorTop - 2, 114, 103, T.column);

    // Vidro das portas.
    r(cx - 48, doorTop + 7, 96, 94, T.navy);

    r(cx - 42, doorTop + 13, 84, 88, T.glass);

    // Reflexos.
    r(cx - 35, doorTop + 21, 14, 62, T.glassLight, 0.75);

    r(cx + 12, doorTop + 21, 12, 62, T.glassLight, 0.55);

    // Divisor.
    r(cx - 3, doorTop + 13, 6, 88, T.navy);

    // Maçanetas.
    r(cx - 13, doorTop + 60, 4, 13, T.gold);

    r(cx + 9, doorTop + 60, 4, 13, T.gold);

    // ========================================
    // 11. MARQUISE
    // ========================================

    r(cx - 76, doorTop - 19, 152, 17, T.navy);

    r(cx - 70, doorTop - 16, 140, 9, T.roof);

    r(cx - 60, doorTop - 6, 120, 3, T.gold);

    // Luzes da marquise.
    for (const lx of [cx - 49, cx + 45]) {
      r(lx, doorTop - 11, 7, 3, 0xffecb6);
    }

    // ========================================
    // 12. ESCADARIA
    // ========================================

    r(cx - 67, frontY, 134, 10, T.stone);

    r(cx - 75, frontY + 10, 150, 10, T.stoneLight);

    r(cx - 83, frontY + 20, 166, 9, T.stone);

    // Destaques das bordas.
    r(cx - 79, frontY + 20, 158, 2, T.white, 0.6);

    // ========================================
    // 13. LUMINÁRIAS EXTERNAS
    // ========================================

    for (const lx of [x + 29, x + w - 29]) {
      r(lx - 5, frontY - 75, 10, 24, T.navy);

      r(lx - 3, frontY - 72, 6, 17, T.gold);

      r(lx - 2, frontY - 69, 4, 11, 0xfff4ce);
    }

    // ========================================
    // 14. ENTRADA INTERATIVA
    // ========================================

    r(cx - 60, frontY + 34, 120, 23, T.navy);

    r(cx - 55, frontY + 38, 110, 15, T.green);

    this.label(cx, frontY + 45, "E  ENTRAR", 11, "#effff3");
  }

  // ==========================================
  // INDÚSTRIA AURORA
  // ==========================================

  drawFactoryExterior(g, b) {
    const { x, y, w, h } = b;
    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      dark: 0x2a3947,
      steel: 0x526a7b,
      steelLight: 0x91a6b0,
      wall: 0xc4ced0,
      wallLight: 0xe0e6e3,
      glass: 0x76b7c9,
      roof: 0x526475,
      concrete: 0x98a6aa,
      concreteLight: 0xd5dcd8,
      yellow: 0xe6bb64,
      orange: 0xd68c4e,
      green: 0x49796a,
    };

    // ========================================
    // 1. PÁTIO INDUSTRIAL
    // ========================================

    r(x - 26, frontY + 4, w + 52, 63, 0x8d9a9c);

    r(x - 20, frontY + 10, w + 40, 51, T.concreteLight);

    // Marcações de segurança.
    for (let px = x - 12; px < x + w + 12; px += 34) {
      r(px, frontY + 51, 19, 5, T.yellow);
    }

    // ========================================
    // 2. GALPÃO PRINCIPAL
    // ========================================

    // Sombra.
    r(x + 15, y + 18, w, h, T.dark, 0.3);

    // Estrutura.
    r(x, y + 36, w, h - 36, T.wall);

    r(x + 10, y + 44, w - 20, h - 61, T.wallLight);

    // Vigas laterais.
    for (const px of [x + 12, x + w - 28]) {
      r(px, y + 47, 16, h - 66, T.steel);

      r(px + 5, y + 50, 4, h - 72, T.steelLight);
    }

    // Frisos horizontais.
    for (let i = 0; i < 4; i++) {
      r(x + 20, y + 95 + i * 34, w - 40, 3, T.concrete, 0.43);
    }

    // ========================================
    // 3. COBERTURA INDUSTRIAL
    // ========================================

    r(x - 15, y + 6, w + 30, 45, T.dark);

    r(x - 10, y, w + 20, 43, T.roof);

    r(x - 10, y, w + 20, 5, T.steelLight);

    // Telhas metálicas.
    for (let px = x + 10; px < x + w - 10; px += 26) {
      r(px, y + 11, 4, 23, T.dark, 0.45);
    }

    r(x - 16, y + 40, w + 32, 12, T.dark);

    // ========================================
    // 4. DUTOS E EQUIPAMENTOS DO TELHADO
    // ========================================

    const vents = [x + 66, x + 155, x + w - 100];

    for (const vx of vents) {
      r(vx, y - 18, 36, 19, T.steel);

      r(vx + 4, y - 25, 28, 9, T.dark);

      r(vx + 7, y - 21, 22, 3, T.steelLight);
    }

    // ========================================
    // 5. JANELAS SUPERIORES
    // ========================================

    for (let i = 0; i < 5; i++) {
      const wx = x + 28 + i * 76;
      const wy = y + 90;

      r(wx - 4, wy - 4, 61, 41, T.dark);

      r(wx, wy, 53, 33, T.glass);

      r(wx + 5, wy + 4, 12, 24, 0xb4e0e7, 0.65);

      r(wx + 25, wy, 4, 33, T.steel);
    }

    // ========================================
    // 6. PORTÃO INDUSTRIAL
    // ========================================

    const gateX = x + 42;
    const gateY = frontY - 126;
    const gateW = 178;
    const gateH = 126;

    // Moldura.
    r(gateX - 9, gateY - 10, gateW + 18, gateH + 10, T.dark);

    // Portão.
    r(gateX, gateY, gateW, gateH, T.steel);

    // Faixas metálicas.
    for (let i = 0; i < 8; i++) {
      r(gateX + 5, gateY + 8 + i * 15, gateW - 10, 4, T.steelLight);
    }

    // Divisão central.
    r(gateX + gateW / 2 - 3, gateY, 6, gateH, T.dark);

    // Aviso de segurança.
    r(gateX + 53, gateY + 42, 72, 26, T.yellow);

    r(gateX + 57, gateY + 46, 64, 18, T.dark);

    this.label(gateX + gateW / 2, gateY + 55, "SEGURANÇA", 9, "#ffdc8d");

    // ========================================
    // 7. PORTA DE FUNCIONÁRIOS
    // ========================================

    const doorX = x + w - 123;
    const doorY = frontY - 99;

    r(doorX - 8, doorY - 9, 90, 108, T.dark);

    r(doorX, doorY, 74, 99, T.green);

    r(doorX + 7, doorY + 8, 60, 43, T.glass);

    r(doorX + 12, doorY + 12, 14, 32, 0xbbe8ed, 0.6);

    r(doorX + 61, doorY + 62, 4, 10, T.yellow);

    // ========================================
    // 8. PLACA DA INDÚSTRIA
    // ========================================

    r(cx - 125, y + 54, 250, 33, T.dark);

    r(cx - 120, y + 59, 240, 23, T.steel);

    r(cx - 116, y + 61, 232, 3, T.yellow);

    this.label(cx, y + 71, "INDÚSTRIA AURORA", 13, "#ffffff");

    // ========================================
    // 9. ENTRADA INTERATIVA
    // ========================================

    r(cx - 62, frontY + 32, 124, 25, T.dark);

    r(cx - 58, frontY + 36, 116, 17, T.green);

    this.label(cx, frontY + 44, "E  ENTRAR", 11, "#f0fff3");
  }

  // ==========================================
  // CENTRO LOGÍSTICO
  // ==========================================

  drawLogisticsExterior(g, b) {
    const { x, y, w, h } = b;
    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      dark: 0x453e38,
      roof: 0x98724f,
      roofLight: 0xc49a6d,
      wall: 0xe7cfad,
      wallLight: 0xf3e3c7,
      metal: 0x687c83,
      metalLight: 0xa2b3b4,
      concrete: 0x9e9d94,
      concreteLight: 0xd8d5c9,
      green: 0x42776b,
      gold: 0xe5c17a,
      glass: 0x8bc5d2,
    };

    // ========================================
    // 1. PÁTIO DE CARGAS
    // ========================================

    r(x - 20, frontY + 4, w + 40, 70, 0x8d958f);

    r(x - 16, frontY + 10, w + 32, 56, T.concreteLight);

    // Marcações do pátio.
    for (let px = x - 10; px < x + w + 20; px += 45) {
      r(px, frontY + 57, 28, 5, T.gold);
    }

    // ========================================
    // 2. ESTRUTURA DO GALPÃO
    // ========================================

    // Sombra.
    r(x + 12, y + 14, w, h, T.dark, 0.23);

    // Paredes.
    r(x, y + 30, w, h - 30, T.wall);

    r(x + 9, y + 39, w - 18, h - 56, T.wallLight);

    // Colunas.
    for (const px of [x + 9, x + w - 23]) {
      r(px, y + 45, 14, h - 63, T.roof);

      r(px + 4, y + 48, 4, h - 69, T.roofLight);
    }

    // ========================================
    // 3. TELHADO
    // ========================================

    r(x - 14, y + 5, w + 28, 45, T.dark);

    r(x - 10, y, w + 20, 40, T.roof);

    r(x - 10, y, w + 20, 5, T.roofLight);

    // Textura do telhado.
    for (let px = x + 15; px < x + w - 5; px += 30) {
      r(px, y + 13, 17, 3, T.roofLight, 0.5);
    }

    r(x - 15, y + 39, w + 30, 10, T.dark);

    // ========================================
    // 4. LETREIRO
    // ========================================

    r(cx - 125, y + 55, 250, 34, T.dark);

    r(cx - 120, y + 60, 240, 24, T.green);

    r(cx - 115, y + 62, 230, 3, T.gold);

    this.label(cx, y + 73, "CENTRO LOGÍSTICO", 13, "#fff6dc");

    // ========================================
    // 5. DOCA DE CARGAS
    // ========================================

    const loadingX = x + 23;
    const loadingY = frontY - 119;
    const loadingW = 144;

    // Moldura da doca.
    r(loadingX - 8, loadingY - 11, loadingW + 16, 130, T.dark);

    // Porta metálica.
    r(loadingX, loadingY, loadingW, 119, T.metal);

    // Segmentos horizontais.
    for (let i = 0; i < 8; i++) {
      r(loadingX + 5, loadingY + 8 + i * 13, loadingW - 10, 4, T.metalLight);
    }

    // Batentes.
    r(loadingX - 9, loadingY - 3, 9, 122, T.dark);

    r(loadingX + loadingW, loadingY - 3, 9, 122, T.dark);

    // Plataforma elevada.
    r(loadingX - 12, frontY, loadingW + 24, 12, T.concrete);

    r(loadingX - 18, frontY + 12, loadingW + 36, 8, T.concreteLight);

    // ========================================
    // 6. PORTA ADMINISTRATIVA
    // ========================================

    const doorX = x + w - 92;
    const doorY = frontY - 95;

    r(doorX - 6, doorY - 8, 78, 103, T.dark);

    r(doorX, doorY, 66, 95, T.roof);

    r(doorX + 7, doorY + 8, 52, 44, T.glass);

    r(doorX + 12, doorY + 13, 11, 32, 0xbde8ec, 0.7);

    // Maçaneta.
    r(doorX + 53, doorY + 64, 4, 9, T.gold);

    // Marquise.
    r(doorX - 13, doorY - 22, 92, 14, T.dark);

    r(doorX - 9, doorY - 19, 84, 7, T.roofLight);

    // ========================================
    // 7. JANELAS ADMINISTRATIVAS
    // ========================================

    for (const wx of [x + 34, x + w - 86]) {
      const wy = y + 104;

      r(wx - 4, wy - 4, 56, 40, T.dark);

      r(wx, wy, 48, 32, T.glass);

      r(wx + 5, wy + 4, 12, 23, 0xc6eaec, 0.65);

      r(wx + 22, wy, 4, 32, T.metal);
    }

    // ========================================
    // 8. CAIXAS DE MERCADORIAS
    // ========================================

    const boxes = [
      [x - 10, frontY - 35, 29, 35],
      [x + 5, frontY - 60, 30, 25],
      [x + w - 32, frontY - 34, 34, 34],
    ];

    for (const [bx, by, bw, bh] of boxes) {
      // Sombra.
      r(bx + 3, by + 4, bw, bh, T.dark, 0.2);

      // Caixa.
      r(bx, by, bw, bh, 0xb78657);

      // Tampa.
      r(bx, by, bw, 5, 0x8c6547);

      // Fita.
      r(bx + bw / 2 - 2, by + 5, 4, bh - 5, 0xe3c38c);
    }

    // ========================================
    // 9. IDENTIFICAÇÃO DA ENTRADA
    // ========================================

    r(cx - 62, frontY + 32, 124, 25, T.dark);

    r(cx - 58, frontY + 36, 116, 17, T.green);

    this.label(cx, frontY + 44, "E  ENTRAR", 11, "#effff2");
  }

  // ==========================================
  // PRÓXIMA PARTE:
  // CENTRO COMUNITÁRIO
  // TECHNOVA
  // HUB DE STARTUPS
  // BIBLIOTECA
  // VEGETAÇÃO E NPCs
  // FECHAMENTO DA CLASSE
  // ==========================================

  // ==========================================
  // CENTRO COMUNITÁRIO
  // ==========================================

  drawCommunityExterior(g, b) {
    const { x, y, w, h } = b;
    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      dark: 0x304e48,
      forest: 0x426f61,
      green: 0x619784,
      mint: 0xa2d3be,
      roof: 0x648f80,
      roofLight: 0x89b4a1,
      wall: 0xdedbc1,
      cream: 0xf2ebd8,
      white: 0xfffaf0,
      glass: 0x80bfd0,
      glassLight: 0xb6e5e4,
      stone: 0xbac5b8,
      gold: 0xe7c77e,
      wood: 0xa07d59,
    };

    // Área de acesso.
    r(x - 22, frontY + 4, w + 44, 58, T.stone);
    r(x - 16, frontY + 10, w + 32, 46, T.cream);
    r(cx - 40, frontY + 4, 80, 58, T.white);

    // Jardins da entrada.
    for (const gx of [x + 12, x + w - 102]) {
      r(gx, frontY + 15, 90, 30, T.forest);
      r(gx + 4, frontY + 19, 82, 22, T.green);

      for (let i = 0; i < 4; i++) {
        r(gx + 10 + i * 19, frontY + 22, 12, 12, T.forest);
        r(gx + 13 + i * 19, frontY + 17, 9, 10, T.mint);
      }
    }

    // Estrutura.
    r(x + 12, y + 14, w, h, T.dark, 0.24);
    r(x, y + 31, w, h - 31, T.wall);
    r(x + 9, y + 39, w - 18, h - 58, T.cream);

    for (const px of [x + 8, x + w - 22]) {
      r(px, y + 45, 14, h - 66, T.stone);
      r(px + 4, y + 48, 4, h - 73, T.white);
    }

    // Telhado.
    r(x - 13, y + 6, w + 26, 43, T.dark);
    r(x - 9, y, w + 18, 42, T.roof);
    r(x - 9, y, w + 18, 5, T.roofLight);
    r(x - 14, y + 39, w + 28, 10, T.dark);

    for (let px = x + 17; px < x + w - 10; px += 35) {
      r(px, y + 12, 21, 3, T.roofLight, 0.55);
    }

    // Janelas.
    for (const wx of [x + 28, x + w - 91]) {
      for (const wy of [y + 107]) {
        r(wx - 5, wy - 5, 68, 53, T.dark);
        r(wx, wy, 58, 43, T.glass);
        r(wx + 5, wy + 5, 13, 32, T.glassLight, 0.65);
        r(wx + 27, wy, 4, 43, T.dark);
        r(wx, wy + 20, 58, 4, T.dark);
        r(wx - 7, wy + 43, 72, 7, T.stone);
      }
    }

    // Letreiro.
    r(cx - 131, y + 54, 262, 35, T.dark);
    r(cx - 126, y + 59, 252, 25, T.forest);
    r(cx - 120, y + 61, 240, 3, T.gold);

    this.label(cx, y + 73, "CENTRO COMUNITÁRIO", 13, "#fff8e6");

    // Porta principal.
    r(cx - 55, frontY - 95, 110, 95, T.dark);
    r(cx - 48, frontY - 88, 96, 88, T.wood);

    r(cx - 39, frontY - 80, 78, 52, T.glass);
    r(cx - 34, frontY - 75, 14, 42, T.glassLight, 0.7);
    r(cx - 3, frontY - 80, 6, 80, T.dark);

    r(cx - 13, frontY - 29, 4, 11, T.gold);
    r(cx + 9, frontY - 29, 4, 11, T.gold);

    // Marquise.
    r(cx - 69, frontY - 113, 138, 17, T.dark);
    r(cx - 64, frontY - 110, 128, 9, T.roof);
    r(cx - 55, frontY - 99, 110, 3, T.gold);

    // Escadaria.
    r(cx - 64, frontY, 128, 10, T.stone);
    r(cx - 73, frontY + 10, 146, 9, T.cream);
    r(cx - 81, frontY + 19, 162, 8, T.stone);

    // Placa de entrada.
    r(cx - 61, frontY + 33, 122, 24, T.dark);
    r(cx - 57, frontY + 37, 114, 16, T.forest);

    this.label(cx, frontY + 45, "E  ENTRAR", 11, "#f1fff2");
  }

 
  // ==========================================
  // TECHNOVA — EXTERIOR PREMIUM 3.0
  // FACHADA CORPORATIVA PIXEL ART
  // ==========================================

  drawTechNovaExterior(g, b) {
    const { x, y, w, h } = b;
    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) => {
      this.rect(g, px, py, pw, ph, color, alpha);
    };

    const C = {
      deepest: 0x102636,
      navy: 0x193346,
      dark: 0x23465c,
      panel: 0x365d76,
      panelLight: 0x477b94,
      steel: 0x7698ae,
      silver: 0xa9c7d5,
      white: 0xe6f3f4,
      glassDark: 0x327d9f,
      glass: 0x70c2df,
      glassLight: 0xa9e8f4,
      cyan: 0x55ebf2,
      gold: 0xffe4ac,
      concrete: 0xb6cbd2,
      pavement: 0x94afbc,
      greenDark: 0x286c50,
      green: 0x4fa66b,
      greenLight: 0x86c77b,
    };

    // ========================================
    // 1. SOMBRA E ESTRUTURA PRINCIPAL
    // ========================================

    r(x + 11, y + 16, w, h - 7, C.deepest, 0.3);

    r(x, y + 34, w, h - 34, C.deepest);
    r(x + 7, y + 40, w - 14, h - 51, C.panel);
    r(x + 12, y + 44, w - 24, h - 60, C.dark);

    // Painéis horizontais.
    for (let py = y + 56; py < frontY - 12; py += 25) {
      r(x + 12, py, w - 24, 2, C.steel, 0.24);
    }

    // Colunas laterais.
    for (const px of [x + 8, x + w - 18]) {
      r(px, y + 42, 10, h - 55, C.deepest);
      r(px + 2, y + 45, 5, h - 61, C.panelLight);
      r(px + 3, y + 91, 3, 93, C.cyan, 0.8);
    }

    // Rodapé estrutural.
    r(x + 3, frontY - 14, w - 6, 14, C.deepest);
    r(x + 6, frontY - 14, w - 12, 3, C.steel);

    // ========================================
    // 2. TELHADO METÁLICO PREMIUM
    // ========================================

    // Sombra do beiral.
    r(x - 16, y + 14, w + 32, 38, C.deepest, 0.4);

    // Cobertura principal.
    r(x - 15, y - 7, w + 30, 48, C.deepest);
    r(x - 10, y - 4, w + 20, 36, C.panel);
    r(x - 7, y - 2, w + 14, 5, C.silver);

    // Painel do telhado.
    r(x - 8, y + 4, w + 16, 27, C.dark);

    // Janelas superiores do telhado.
    const roofWindowW = 43;
    const roofWindowGap = 17;
    const roofCount = 5;

    const roofTotal =
      roofCount * roofWindowW +
      (roofCount - 1) * roofWindowGap;

    const roofStart = cx - roofTotal / 2;

    for (let i = 0; i < roofCount; i++) {
      const wx =
        roofStart + i * (roofWindowW + roofWindowGap);

      r(wx - 3, y + 5, roofWindowW + 6, 23, C.deepest);
      r(wx, y + 8, roofWindowW, 17, C.glassDark);

      for (let j = 0; j < 3; j++) {
        r(
          wx + 4 + j * 13,
          y + 10,
          8,
          13,
          j === 1 ? C.glassLight : C.glass
        );
      }

      r(wx + 3, y + 9, roofWindowW - 6, 2, C.white, 0.4);
    }

    // Beiral com camadas.
    r(x - 17, y + 30, w + 34, 15, C.deepest);
    r(x - 14, y + 31, w + 28, 4, C.steel);
    r(x - 12, y + 40, w + 24, 3, C.cyan);
    r(x - 9, y + 43, w + 18, 4, C.dark);

    // Luminárias sob o beiral.
    for (const lx of [x + 48, x + w - 48]) {
      r(lx - 7, y + 47, 14, 4, C.gold);
      r(lx - 12, y + 51, 24, 7, C.gold, 0.13);
    }

    // ========================================
    // 3. LETREIRO TECHNOVA
    // ========================================

    const signW = Math.min(w - 85, 275);
    const signX = cx - signW / 2;
    const signY = y + 54;

    // Sombra.
    r(signX + 5, signY + 5, signW, 43, C.deepest, 0.5);

    // Moldura metálica.
    r(signX - 3, signY - 3, signW + 6, 42, C.steel);
    r(signX, signY, signW, 36, C.deepest);
    r(signX + 5, signY + 5, signW - 10, 26, C.navy);

    // Bordas luminosas.
    r(signX + 8, signY + 3, signW - 16, 2, C.cyan, 0.85);
    r(signX + 8, signY + 31, signW - 16, 2, C.panelLight);

    // Circuitos decorativos.
    r(signX + 12, signY + 18, 28, 2, C.cyan);
    r(signX + 12, signY + 13, 3, 7, C.cyan);
    r(signX + 9, signY + 11, 7, 5, C.glassLight);

    r(signX + signW - 40, signY + 18, 28, 2, C.cyan);
    r(signX + signW - 15, signY + 13, 3, 7, C.cyan);
    r(signX + signW - 16, signY + 11, 7, 5, C.glassLight);

    this.label(
      cx,
      signY + 18,
      "TECHNOVA",
      17,
      "#f4ffff"
    );

    // ========================================
    // 4. JANELAS DE VIDRO REFLEXIVO
    // ========================================

    const windowW = 77;
    const windowH = 43;

    const drawWindow = (wx, wy) => {
      // Sombra.
      r(wx + 3, wy + 5, windowW + 5, windowH + 6, C.deepest, 0.35);

      // Moldura externa.
      r(wx - 4, wy - 4, windowW + 8, windowH + 8, C.deepest);
      r(wx - 1, wy - 1, windowW + 2, windowH + 2, C.steel);

      // Vidros.
      r(wx + 2, wy + 2, windowW - 4, windowH - 4, C.glassDark);

      const paneW = (windowW - 12) / 2;

      for (let i = 0; i < 2; i++) {
        const px = wx + 4 + i * (paneW + 4);

        r(px, wy + 4, paneW, windowH - 8, C.glass);

        // Reflexos.
        r(px + 3, wy + 6, 8, windowH - 12, C.glassLight, 0.85);
        r(px + 14, wy + 6, 4, windowH - 12, C.white, 0.26);

        // Divisão horizontal.
        r(px, wy + 20, paneW, 3, C.deepest);
      }

      // Divisão central.
      r(
        wx + windowW / 2 - 2,
        wy + 2,
        4,
        windowH - 4,
        C.deepest
      );

      // Peitoril.
      r(wx - 6, wy + windowH, windowW + 12, 6, C.silver);
      r(wx - 6, wy + windowH, windowW + 12, 2, C.white);

      // Luz sob a janela.
      r(
        wx + 14,
        wy + windowH + 7,
        windowW - 28,
        2,
        C.gold,
        0.6
      );
    };

    const leftWindowX = x + 34;
    const rightWindowX = x + w - 34 - windowW;

    drawWindow(leftWindowX, y + 104);
    drawWindow(rightWindowX, y + 104);

    drawWindow(leftWindowX, y + 165);
    drawWindow(rightWindowX, y + 165);

    // ========================================
    // 5. PAINEL TECNOLÓGICO CENTRAL
    // ========================================

    r(cx - 48, y + 107, 96, 43, C.deepest);
    r(cx - 44, y + 111, 88, 35, C.dark);

    // Linhas de acabamento.
    r(cx - 42, y + 113, 84, 2, C.panelLight);
    r(cx - 42, y + 142, 84, 2, C.steel, 0.4);

    // Circuito discreto.
    r(cx - 25, y + 126, 50, 2, C.cyan, 0.5);
    r(cx - 25, y + 121, 2, 7, C.cyan, 0.5);
    r(cx + 23, y + 126, 2, 7, C.cyan, 0.5);

    // ========================================
    // 6. MARQUISE DA ENTRADA
    // ========================================

    const canopyY = frontY - 94;

    r(cx - 65, canopyY + 6, 130, 17, C.deepest, 0.35);
    r(cx - 68, canopyY, 136, 17, C.deepest);
    r(cx - 64, canopyY + 2, 128, 5, C.silver);
    r(cx - 61, canopyY + 8, 122, 7, C.dark);

    // Iluminação ciano.
    r(cx - 51, canopyY + 11, 102, 3, C.cyan);

    // Luzes embutidas.
    for (const lx of [cx - 28, cx, cx + 28]) {
      r(lx - 5, canopyY + 17, 10, 4, C.gold);
    }

    // ========================================
    // 7. ENTRADA DE VIDRO DUPLA
    // ========================================

    const doorW = 94;
    const doorH = 73;
    const doorX = cx - doorW / 2;
    const doorY = frontY - doorH;

    // Estrutura.
    r(doorX - 9, doorY - 6, doorW + 18, doorH + 6, C.deepest);
    r(doorX - 5, doorY - 3, doorW + 10, doorH + 3, C.silver);
    r(doorX, doorY, doorW, doorH, C.deepest);

    const paneWidth = doorW / 2 - 5;

    // Vidro esquerdo.
    r(doorX + 4, doorY + 4, paneWidth, doorH - 8, C.glass);

    // Vidro direito.
    r(cx + 1, doorY + 4, paneWidth, doorH - 8, C.glass);

    // Reflexos.
    r(doorX + 11, doorY + 9, 11, doorH - 18, C.glassLight, 0.7);
    r(cx + 10, doorY + 9, 11, doorH - 18, C.glassLight, 0.7);

    r(doorX + 30, doorY + 8, 5, doorH - 16, C.white, 0.18);
    r(cx + 29, doorY + 8, 5, doorH - 16, C.white, 0.18);

    // Divisão central.
    r(cx - 3, doorY + 2, 6, doorH - 4, C.deepest);

    // Maçanetas.
    r(cx - 11, doorY + 42, 3, 12, C.white);
    r(cx + 8, doorY + 42, 3, 12, C.white);

    // ========================================
    // 8. PILARES ILUMINADOS DA ENTRADA
    // ========================================

    for (const px of [doorX - 14, doorX + doorW + 5]) {
      r(px, doorY - 5, 10, doorH + 5, C.steel);
      r(px + 2, doorY, 6, doorH - 5, C.dark);
      r(px + 4, doorY + 15, 2, doorH - 32, C.cyan);
    }

    // ========================================
    // 9. JARDINS CORPORATIVOS
    // ========================================

    const drawPlanter = (px, py, pw) => {
      // Base e sombra.
      r(px + 3, py + 5, pw, 23, C.deepest, 0.3);

      // Estrutura metálica.
      r(px, py, pw, 22, C.deepest);
      r(px + 3, py + 3, pw - 6, 14, C.dark);

      // Terra e folhagem.
      r(px + 6, py - 6, pw - 12, 10, C.greenDark);

      for (let i = 0; i < 6; i++) {
        const bx = px + 12 + i * ((pw - 24) / 6);

        r(bx, py - 15, 14, 12, C.greenDark);
        r(bx + 3, py - 19, 9, 13, C.green);
        r(bx + 5, py - 18, 4, 4, C.greenLight);
      }

      // Flores.
      for (const fx of [px + 18, px + pw - 21]) {
        r(fx, py - 7, 4, 4, C.white);
        r(fx + 4, py - 4, 4, 4, C.white);
        r(fx + 1, py - 2, 4, 4, C.white);
        r(fx + 3, py - 4, 3, 3, C.gold);
      }

      // Acabamento ciano.
      r(px + 5, py + 17, pw - 10, 2, C.cyan, 0.75);
    };

    drawPlanter(x + 27, frontY + 10, 95);
    drawPlanter(x + w - 122, frontY + 10, 95);

    // ========================================
    // 10. ACESSO E CALÇAMENTO
    // ========================================

    // Plataforma.
    r(cx - 58, frontY - 2, 116, 12, C.silver);
    r(cx - 54, frontY + 9, 108, 8, C.concrete);
    r(cx - 49, frontY + 17, 98, 6, C.pavement);

    // Linhas do piso.
    for (let px = cx - 43; px < cx + 45; px += 22) {
      r(px, frontY + 10, 2, 12, C.steel, 0.45);
    }

    // ========================================
    // 11. PLACA DE ENTRADA
    // ========================================

    r(cx - 57, frontY + 31, 114, 25, C.deepest);
    r(cx - 53, frontY + 35, 106, 17, C.dark);

    // Moldura luminosa.
    r(cx - 51, frontY + 34, 102, 2, C.cyan);
    r(cx - 51, frontY + 50, 102, 2, C.cyan, 0.7);

    this.label(
      cx,
      frontY + 43,
      "E  ENTRAR",
      10,
      "#f4ffff"
    );
  }

  // ==========================================
  // HUB DE STARTUPS
  // ==========================================

  drawStartupExterior(g, b) {
    const { x, y, w, h } = b;
    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      navy: 0x2c3055,
      purple: 0x5d659f,
      purpleLight: 0x8991c9,
      lavender: 0xc8c7e9,
      wall: 0xe3dff0,
      cream: 0xf3eef8,
      glass: 0x8ec6db,
      glassLight: 0xc7eaf1,
      mint: 0x8fe0c0,
      gold: 0xf0d194,
      stone: 0x9da9ba,
      silver: 0xd3dae0,
    };

    // Praça de acesso.
    r(x - 24, frontY + 4, w + 48, 62, T.stone);
    r(x - 18, frontY + 10, w + 36, 50, T.silver);
    r(cx - 41, frontY + 4, 82, 62, T.cream);

    // Jardins laterais.
    for (const gx of [x + 9, x + w - 110]) {
      r(gx, frontY + 15, 101, 30, T.navy);
      r(gx + 4, frontY + 19, 93, 22, 0x518b72);

      for (let i = 0; i < 5; i++) {
        const px = gx + 8 + i * 19;

        r(px, frontY + 23, 13, 13, 0x37785b);
        r(px + 3, frontY + 19, 9, 9, T.mint);
      }
    }

    // Corpo da construção.
    r(x + 13, y + 15, w, h, T.navy, 0.25);
    r(x, y + 31, w, h - 31, T.wall);
    r(x + 9, y + 40, w - 18, h - 61, T.cream);

    // Colunas.
    for (const px of [x + 8, x + w - 22]) {
      r(px, y + 47, 14, h - 68, T.purple);
      r(px + 4, y + 50, 4, h - 75, T.purpleLight);
    }

    // Friso horizontal.
    r(x + 18, y + 143, w - 36, 7, T.purple);
    r(x + 18, y + 143, w - 36, 2, T.mint);

    // Telhado.
    r(x - 14, y + 6, w + 28, 45, T.navy);
    r(x - 10, y, w + 20, 43, T.purple);
    r(x - 10, y, w + 20, 5, T.purpleLight);

    for (let px = x + 17; px < x + w - 10; px += 43) {
      r(px, y + 13, 26, 3, T.lavender, 0.5);
    }

    r(x - 15, y + 40, w + 30, 11, T.navy);

    // Janelas.
    for (const wx of [x + 27, x + w - 88]) {
      for (const wy of [y + 101, y + 166]) {
        r(wx - 5, wy - 5, 66, 51, T.navy);
        r(wx, wy, 56, 41, T.glass);

        r(wx + 5, wy + 5, 13, 30, T.glassLight, 0.7);

        r(wx + 26, wy, 4, 41, T.purple);
        r(wx, wy + 19, 56, 4, T.purple);
        r(wx - 7, wy + 41, 70, 6, T.stone);
      }
    }

    // Letreiro.
    r(cx - 122, y + 56, 244, 36, T.navy);
    r(cx - 117, y + 61, 234, 26, T.purple);
    r(cx - 110, y + 63, 220, 3, T.mint);

    this.label(cx, y + 74, "HUB DE STARTUPS", 14, "#fff8ef");

    // Entrada.
    r(cx - 59, frontY - 100, 118, 100, T.navy);
    r(cx - 52, frontY - 93, 104, 93, T.purple);
    r(cx - 44, frontY - 85, 88, 85, T.glass);

    r(cx - 3, frontY - 85, 6, 85, T.navy);
    r(cx - 36, frontY - 77, 13, 59, T.glassLight, 0.65);
    r(cx + 18, frontY - 77, 11, 59, T.glassLight, 0.4);

    r(cx - 14, frontY - 34, 4, 12, T.gold);
    r(cx + 10, frontY - 34, 4, 12, T.gold);

    // Marquise.
    r(cx - 75, frontY - 117, 150, 17, T.navy);
    r(cx - 70, frontY - 114, 140, 9, T.purpleLight);
    r(cx - 60, frontY - 103, 120, 3, T.mint);

    // Escadaria.
    r(cx - 63, frontY, 126, 10, T.stone);
    r(cx - 72, frontY + 10, 144, 9, T.silver);

    // Placa de entrada.
    r(cx - 61, frontY + 33, 122, 24, T.navy);
    r(cx - 57, frontY + 37, 114, 16, T.purple);

    this.label(cx, frontY + 45, "E  ENTRAR", 11, "#f4fff5");
  }

  // ==========================================
  // BIBLIOTECA MUNICIPAL
  // ==========================================

  drawLibraryExterior(g, b) {
    const { x, y, w, h } = b;
    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      dark: 0x453a30,
      brown: 0x77563d,
      wood: 0x99714c,
      woodLight: 0xc89d6b,
      roof: 0x94734e,
      wall: 0xe9d2af,
      cream: 0xf7e9ce,
      stone: 0xb7aa91,
      stoneLight: 0xe4dbca,
      glass: 0x84c0d3,
      glassLight: 0xbde7eb,
      green: 0x467b59,
      gold: 0xe9c787,
    };

    // ========================================
    // 1. PÁTIO EXTERNO
    // ========================================

    r(x - 23, frontY + 4, w + 46, 60, T.stone);
    r(x - 17, frontY + 10, w + 34, 48, T.stoneLight);
    r(cx - 40, frontY + 4, 80, 60, T.cream);

    // Jardins.
    for (const gx of [x + 11, x + w - 108]) {
      r(gx, frontY + 14, 97, 30, T.dark);
      r(gx + 4, frontY + 18, 89, 22, T.green);

      for (let i = 0; i < 5; i++) {
        const px = gx + 9 + i * 18;

        r(px, frontY + 23, 12, 12, 0x376c43);
        r(px + 2, frontY + 19, 9, 10, 0x79b47b);
      }
    }

    // ========================================
    // 2. FACHADA
    // ========================================

    r(x + 12, y + 14, w, h, T.dark, 0.22);
    r(x, y + 31, w, h - 31, T.wall);
    r(x + 9, y + 40, w - 18, h - 60, T.cream);

    // Pilastras.
    for (const px of [x + 10, x + w - 25]) {
      r(px, y + 46, 15, h - 66, T.stone);
      r(px + 4, y + 49, 5, h - 73, T.stoneLight);
    }

    // Acabamento horizontal.
    r(x + 17, y + 143, w - 34, 7, T.wood);
    r(x + 17, y + 143, w - 34, 2, T.gold);

    // ========================================
    // 3. TELHADO
    // ========================================

    r(x - 15, y + 6, w + 30, 45, T.dark);
    r(x - 11, y, w + 22, 43, T.roof);
    r(x - 11, y, w + 22, 5, T.woodLight);

    for (let px = x + 17; px < x + w - 10; px += 32) {
      r(px, y + 11, 19, 3, T.woodLight, 0.55);
      r(px + 7, y + 23, 18, 3, T.woodLight, 0.4);
    }

    r(x - 16, y + 40, w + 32, 11, T.dark);

    // ========================================
    // 4. JANELAS
    // ========================================

    for (const wx of [x + 24, x + w - 85]) {
      for (const wy of [y + 101, y + 163]) {
        r(wx - 6, wy - 6, 67, 52, T.dark);
        r(wx, wy, 55, 40, T.glass);

        r(wx + 5, wy + 5, 12, 29, T.glassLight, 0.7);

        r(wx + 25, wy, 5, 40, T.brown);
        r(wx, wy + 18, 55, 5, T.brown);
        r(wx - 8, wy + 40, 71, 7, T.stone);
      }
    }

    // ========================================
    // 5. LETREIRO
    // ========================================

    r(cx - 127, y + 54, 254, 38, T.dark);
    r(cx - 121, y + 60, 242, 26, T.green);
    r(cx - 115, y + 62, 230, 3, T.gold);

    this.label(cx, y + 74, "BIBLIOTECA MUNICIPAL", 13, "#fff8df");

    // ========================================
    // 6. ENTRADA DA BIBLIOTECA
    // ========================================

    r(cx - 56, frontY - 99, 112, 99, T.dark);
    r(cx - 49, frontY - 92, 98, 92, T.wood);

    // Portas.
    r(cx - 42, frontY - 84, 84, 84, T.brown);

    // Vidros superiores.
    r(cx - 35, frontY - 77, 31, 43, T.glass);
    r(cx + 4, frontY - 77, 31, 43, T.glass);

    r(cx - 30, frontY - 72, 10, 31, T.glassLight, 0.7);

    r(cx + 10, frontY - 72, 10, 31, T.glassLight, 0.6);

    // Divisor.
    r(cx - 3, frontY - 84, 6, 84, T.dark);

    // Maçanetas.
    r(cx - 14, frontY - 29, 4, 12, T.gold);
    r(cx + 10, frontY - 29, 4, 12, T.gold);

    // Marquise.
    r(cx - 71, frontY - 116, 142, 17, T.dark);
    r(cx - 65, frontY - 113, 130, 9, T.roof);
    r(cx - 56, frontY - 102, 112, 3, T.gold);

    // Degraus.
    r(cx - 62, frontY, 124, 10, T.stone);
    r(cx - 71, frontY + 10, 142, 9, T.stoneLight);

    // ========================================
    // 7. PLACA DE ENTRADA
    // ========================================

    r(cx - 61, frontY + 33, 122, 24, T.dark);
    r(cx - 57, frontY + 37, 114, 16, T.green);

    this.label(cx, frontY + 45, "E  ENTRAR", 11, "#f4fff1");
  }

  // ==========================================
  // ÁRVORES DA EXPANSÃO
  // ==========================================

  drawTree(g, tree) {
    const { x, y } = tree;
    const s = tree.scale || 1;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, x + px * s, y + py * s, pw * s, ph * s, color, alpha);

    // Sombra.
    g.fillStyle(0x183c30, 0.22);
    g.fillEllipse(x, y + 5 * s, 57 * s, 17 * s);

    // Tronco.
    r(-8, -41, 16, 49, C.bark);
    r(-3, -37, 5, 28, C.barkLight);

    const dark = tree.variant % 2 === 0 ? 0x286e48 : 0x326d46;

    const mid = tree.variant % 2 === 0 ? 0x45995c : 0x4da366;

    // Copa pixel art.
    r(-25, -77, 50, 43, dark);
    r(-35, -63, 70, 30, dark);

    r(-28, -84, 56, 39, mid);
    r(-31, -65, 62, 24, mid);

    // Reflexos.
    r(-18, -76, 17, 8, 0x79c781);
    r(8, -57, 14, 8, 0x70bf78);

    if (tree.variant === 2) {
      r(-13, -67, 12, 5, 0x9bd88c);
      r(5, -73, 10, 5, 0x9bd88c);
    }
  }

  // ==========================================
  // ARBUSTOS
  // ==========================================

  drawBush(g, bush) {
    const { x, y } = bush;

    const dark = bush.variant % 2 === 0 ? 0x31774a : 0x286d48;

    const light = bush.variant % 2 === 0 ? 0x65b577 : 0x76bd79;

    this.rect(g, x - 14, y - 4, 28, 14, dark);
    this.rect(g, x - 11, y - 11, 22, 15, dark);
    this.rect(g, x - 7, y - 15, 15, 13, light);
    this.rect(g, x + 3, y - 7, 8, 5, light);
    this.rect(g, x - 9, y - 5, 6, 4, 0x8bcc89);
  }

  // ==========================================
  // MORADORES E NPCs
  // ==========================================

  
  // ==========================================
  // NPCs PREMIUM 2.0 — NOVA AURORA
  // APARÊNCIAS PERSONALIZADAS EM PIXEL ART
  // ==========================================

  drawPerson(g, p) {
    const { x, y } = p;

    const r = (dx, dy, w, h, color, alpha = 1) => {
      this.rect(g, x + dx, y + dy, w, h, color, alpha);
    };

    const profiles = {
      mentor: {
        skin: 0xd6a17f,
        shadow: 0xa87358,
        hair: 0x49342c,
        style: "long",
        outfit: 0x9264b3,
        pants: 0x34364e,
        accessory: "necklace",
      },

      student: {
        skin: 0xbd805b,
        shadow: 0x8d563d,
        hair: 0x2d292b,
        style: "curly",
        outfit: 0x4c92be,
        pants: 0x354e73,
        accessory: "backpack",
      },

      developer: {
        skin: 0xe6b18b,
        shadow: 0xb87c61,
        hair: 0x4b3028,
        style: "medium",
        outfit: 0x53a17e,
        pants: 0x2f4354,
        accessory: "glasses",
      },

      entrepreneur: {
        skin: 0xac7656,
        shadow: 0x80513c,
        hair: 0x3e3028,
        style: "spiky",
        outfit: 0xc89953,
        pants: 0x3d4657,
        accessory: "watch",
      },

      neighbor: {
        skin: 0x8f593f,
        shadow: 0x653e2d,
        hair: 0x35282c,
        style: "afro",
        outfit: 0xc87589,
        pants: 0x454066,
        accessory: "earrings",
      },

      worker: {
        skin: 0xd3a17b,
        shadow: 0xa27055,
        hair: 0x49372c,
        style: "short",
        outfit: 0xdbae52,
        pants: 0x485160,
        accessory: "helmet",
      },
    };

    // ========================================
    // VARIAÇÕES DOS MORADORES
    // ========================================

    const skinTones = [
      [0xf0c4a0, 0xc58d70],
      [0xe1a882, 0xb47559],
      [0xc98d68, 0x995f45],
      [0xaa704f, 0x784931],
      [0x86543b, 0x593525],
      [0x5a392b, 0x38241e],
    ];

    const hairColors = [
      0x27252b,
      0x49342e,
      0x765039,
      0xc29a59,
      0x994b35,
      0xd2d4cc,
    ];

    const styles = [
      "short",
      "medium",
      "long",
      "curly",
      "afro",
      "spiky",
      "side",
      "braids",
    ];

    const residentIndex = p.id?.startsWith("resident-")
      ? Math.max(0, Number(p.id.split("-")[1]) || 0)
      : 0;

    const skinPair =
      skinTones[(residentIndex * 5 + 1) % skinTones.length];

    const profile = profiles[p.id] || {
      skin: skinPair[0],
      shadow: skinPair[1],
      hair: hairColors[(residentIndex * 3 + 1) % hairColors.length],
      style: styles[residentIndex % styles.length],
      outfit: p.shirt || 0x5c9fc0,
      pants: [
        0x343c5a,
        0x33343d,
        0x5a6170,
        0x7c6653,
      ][residentIndex % 4],
      accessory: [
        "none",
        "glasses",
        "backpack",
        "none",
        "earrings",
      ][residentIndex % 5],
    };

    const c = profile;

    // ========================================
    // 1. SOMBRA E SAPATOS
    // ========================================

    g.fillStyle(0x000000, 0.22);
    g.fillEllipse(x, y + 2, 27, 9);

    r(-10, -15, 9, 14, c.pants);
    r(2, -15, 9, 14, c.pants);

    r(-11, -4, 10, 5, 0x252b34);
    r(2, -4, 10, 5, 0x252b34);

    // ========================================
    // 2. MOCHILA
    // ========================================

    if (c.accessory === "backpack") {
      r(-15, -34, 30, 23, 0x735442);
      r(-11, -30, 22, 15, 0xa37c55);
      r(-13, -31, 4, 16, 0x433c3a);
      r(9, -31, 4, 16, 0x433c3a);
    }

    // ========================================
    // 3. BRAÇOS
    // ========================================

    r(-17, -33, 7, 17, c.skin);
    r(10, -33, 7, 17, c.skin);

    r(-17, -19, 7, 4, c.shadow);
    r(10, -19, 7, 4, c.shadow);

    // ========================================
    // 4. ROUPAS
    // ========================================

    r(-12, -36, 24, 24, c.outfit);

    // Sombreamento e textura.
    r(-12, -33, 3, 15, 0x152333, 0.22);
    r(9, -33, 3, 15, 0x152333, 0.22);

    r(-12, -16, 24, 4, 0x152333, 0.3);

    // Gola.
    r(-5, -36, 10, 4, 0xe9ece9);

    // Diferencia uniforme industrial.
    if (p.id === "worker") {
      r(-12, -28, 24, 4, 0xffe5a0);
      r(-12, -22, 24, 3, 0xffe5a0);

      // Identificação no uniforme.
      r(3, -33, 6, 5, 0xf3f0df);
    }

    // Visual profissional da Marina.
    if (p.id === "mentor") {
      r(-3, -31, 6, 18, 0x6c478e);
      r(-7, -35, 5, 12, 0xc6b0d1);
      r(2, -35, 5, 12, 0xc6b0d1);
    }

    // ========================================
    // 5. PESCOÇO E CABEÇA
    // ========================================

    r(-5, -40, 10, 8, c.shadow);

    r(-11, -54, 22, 20, c.skin);
    r(-11, -40, 22, 6, c.shadow);

    // ========================================
    // 6. CABELO
    // ========================================

    if (c.style === "short") {
      r(-12, -58, 24, 10, c.hair);
      r(-12, -52, 5, 9, c.hair);
      r(8, -52, 5, 9, c.hair);
    }

    if (c.style === "medium") {
      r(-13, -59, 26, 12, c.hair);
      r(-14, -53, 6, 18, c.hair);
      r(8, -53, 6, 18, c.hair);
      r(-7, -57, 14, 5, c.hair);
    }

    if (c.style === "long") {
      r(-14, -57, 6, 31, c.hair);
      r(8, -57, 6, 31, c.hair);
      r(-13, -60, 26, 11, c.hair);
      r(-10, -56, 20, 5, c.hair);
    }

    if (c.style === "curly") {
      const curls = [
        [-13, -59],
        [-7, -63],
        [0, -63],
        [7, -60],
        [-15, -53],
        [9, -53],
      ];

      for (const [dx, dy] of curls) {
        r(dx, dy, 9, 9, c.hair);
      }
    }

    if (c.style === "afro") {
      r(-15, -66, 30, 17, c.hair);
      r(-18, -59, 36, 12, c.hair);
      r(-13, -51, 5, 10, c.hair);
      r(8, -51, 5, 10, c.hair);

      for (let i = 0; i < 5; i++) {
        r(-13 + i * 6, -68 - (i % 2) * 2, 6, 5, c.hair);
      }
    }

    if (c.style === "spiky") {
      r(-12, -56, 24, 9, c.hair);

      for (const [dx, dy] of [
        [-11, -65],
        [-4, -69],
        [4, -66],
        [10, -62],
      ]) {
        r(dx, dy, 6, 13, c.hair);
      }
    }

    if (c.style === "side") {
      r(-12, -59, 24, 10, c.hair);
      r(-13, -53, 6, 13, c.hair);
      r(3, -55, 10, 5, c.hair);
    }

    if (c.style === "braids") {
      r(-12, -59, 24, 9, c.hair);

      for (const dx of [-13, 9]) {
        r(dx, -54, 5, 26, c.hair);
        r(dx, -47, 5, 3, 0x9e7e63);
        r(dx, -36, 5, 3, 0x9e7e63);
      }
    }

    // ========================================
    // 7. ROSTO
    // ========================================

    r(-7, -45, 3, 3, 0x252630);
    r(4, -45, 3, 3, 0x252630);

    // Sobrancelhas discretas.
    r(-8, -48, 5, 2, c.hair);
    r(3, -48, 5, 2, c.hair);

    // Boca.
    r(-2, -38, 4, 2, c.shadow);

    // ========================================
    // 8. ACESSÓRIOS
    // ========================================

    if (c.accessory === "glasses") {
      r(-10, -47, 8, 7, 0x242d39);
      r(2, -47, 8, 7, 0x242d39);

      r(-8, -45, 4, 3, 0xa7dce5);
      r(4, -45, 4, 3, 0xa7dce5);

      r(-2, -45, 4, 2, 0x242d39);
    }

    if (c.accessory === "earrings") {
      r(-12, -41, 3, 5, 0xf7d18b);
      r(9, -41, 3, 5, 0xf7d18b);
    }

    if (c.accessory === "necklace") {
      r(-3, -35, 6, 3, 0xffdf9d);
    }

    if (c.accessory === "watch") {
      r(11, -20, 6, 4, 0x263c4e);
      r(12, -19, 4, 2, 0xe6dbc0);
    }

    if (c.accessory === "helmet") {
      r(-14, -62, 28, 10, 0xe0b34d);
      r(-11, -66, 22, 7, 0xf1ce78);
      r(-16, -54, 32, 5, 0xc08b35);
      r(-2, -65, 4, 12, 0xffe5a0);
    }
  }


  // ==========================================
  // PLACAS DOS BAIRROS
  // ==========================================

  drawSigns(g) {
    const signs = [
      [1050, 1270, "UNIVERSIDADE"],
      [1840, 610, "DISTRITO TECH"],
      [1840, 1275, "PALMEIRAS"],
      [1840, 2040, "INDÚSTRIA"],
    ];

    for (const [x, y, name] of signs) {
      // Poste.
      this.rect(g, x - 4, y, 8, 62, 0x3c5a64);

      // Placa.
      this.rect(g, x - 77, y, 154, 34, 0x174f4d);
      this.rect(g, x - 72, y + 4, 144, 26, 0x28716a);

      // Reflexo superior.
      this.rect(g, x - 68, y + 6, 136, 3, 0x8ad9ba, 0.45);

      this.label(x, y + 16, name, 11, "#ffffff");
    }
  }

  // ==========================================
  // API UTILIZADA PELO BOOTSCENE
  // ==========================================

  getBuilding(id) {
    return this.buildings.find((building) => building.id === id);
  }

  getPerson(id) {
    return this.people.find((person) => person.id === id);
  }

  getDistrict(x, y) {
    if (x < WORLD.oldWidth && y < WORLD.oldHeight) {
      return "NOVA AURORA";
    }

    if (x < WORLD.oldWidth) {
      return "BAIRRO UNIVERSITÁRIO";
    }

    if (y < 720) {
      return "DISTRITO TECNOLÓGICO";
    }

    if (y < 1400) {
      return "BAIRRO DAS PALMEIRAS";
    }

    return "DISTRITO INDUSTRIAL";
  }
}
