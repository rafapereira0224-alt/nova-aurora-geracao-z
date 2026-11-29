/*
 * GERAÇÃO Z: NOVOS CAMINHOS
 * NOVA AURORA — INTERIORES 1.6.1
 *
 * Atualização:
 * - Biblioteca Municipal reorganizada
 * - Bibliotecária atrás do balcão
 * - Mesas de leitura simétricas
 * - Corredor central livre
 * - Menos textos sobrepostos
 *
 * Preservados:
 * - Sua Casa
 * - Mercado Aurora
 * - Café do Bairro
 * - Polo Tecnológico
 * - Demais interiores
 * - IDs e coordenadas das interações
 */

export default class InteriorVisuals {
  constructor(scene) {
    this.scene = scene;
  }

  // ==========================================
  // UTILITÁRIOS
  // ==========================================

  rect(g, x, y, w, h, color, alpha = 1) {
    if (w <= 0 || h <= 0) return;

    g.fillStyle(color, alpha);
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  label(x, y, value, size = 12, color = "#eafbf2") {
    const text = this.scene.add
      .text(x, y, value, {
        fontFamily: "Arial, sans-serif",
        fontSize: `${size}px`,
        fontStyle: "bold",
        color,
        resolution: 3,
        stroke: "#17333e",
        strokeThickness: 2,
      })
      .setOrigin(0.5);

    this.scene.roomLayer.add(text);
    return text;
  }

  interact(x, y, id, radius = 85, buildingId = null) {
    this.scene.roomInteractions.push({
      x,
      y,
      radius,
      id,
      buildingId,
    });
  }

  // ==========================================
  // COMPONENTES COMPARTILHADOS
  // ==========================================

  floor(g, type) {
    const palettes = {
      home: [0xc69a78, 0xd9b08a],
      jobs: [0xc9c4b2, 0xd9d5c3],
      tech: [0x8aabb4, 0x9cb9c0],
      university: [0xc6b38e, 0xd9c7a3],
      library: [0xa67b59, 0xb98b64],
      company: [0xabbcc3, 0xc5d0d5],
      industrial: [0x929ba1, 0xaab3b8],
      cafe: [0xbe9577, 0xd3aa8b],
      market: [0xc4c2ae, 0xd7d5be],
      community: [0xafbda5, 0xc7d3bb],
    };

    const colors = palettes[type] || palettes.jobs;

    for (let y = 170; y < 510; y += 30) {
      for (let x = 90; x < 710; x += 30) {
        const even = ((x + y) / 30) % 2 === 0;

        this.rect(g, x, y, 30, 30, even ? colors[0] : colors[1]);

        if ((x / 30 + y / 30) % 4 === 0) {
          this.rect(g, x + 3, y + 3, 4, 2, 0xffffff, 0.08);
        }
      }
    }
  }

  plant(g, x, y) {
    this.rect(g, x - 15, y - 21, 30, 24, 0x876a50);
    this.rect(g, x - 12, y - 18, 24, 16, 0xb78d63);
    this.rect(g, x - 3, y - 65, 6, 50, 0x396e4d);
    this.rect(g, x - 23, y - 64, 24, 18, 0x428c5a);
    this.rect(g, x + 2, y - 71, 24, 23, 0x4ca769);
    this.rect(g, x - 14, y - 86, 28, 25, 0x5db777);
    this.rect(g, x - 7, y - 78, 9, 7, 0x9ed995);
  }

  desk(g, x, y, w = 155, color = 0xa77953) {
    this.rect(g, x + 7, y + 8, w, 55, 0x524034);
    this.rect(g, x, y, w, 47, color);
    this.rect(g, x + 6, y + 5, w - 12, 7, 0xe2bc88, 0.55);
    this.rect(g, x + 12, y + 46, 10, 23, 0x634c3c);
    this.rect(g, x + w - 22, y + 46, 10, 23, 0x634c3c);
  }

  computer(g, x, y, color = 0x74d1eb) {
    this.rect(g, x - 35, y - 38, 70, 46, 0x263846);
    this.rect(g, x - 29, y - 32, 58, 33, color);
    this.rect(g, x - 20, y - 25, 37, 3, 0xc7ecf2);
    this.rect(g, x - 20, y - 17, 23, 3, 0x3b7891);
    this.rect(g, x - 20, y - 9, 43, 3, 0x3b7891);
    this.rect(g, x - 5, y + 8, 10, 9, 0x415a6b);
    this.rect(g, x - 22, y + 17, 44, 5, 0x526878);
  }

  books(g, x, y, w = 110, h = 126) {
    this.rect(g, x, y, w, h, 0x674b3b);
    this.rect(g, x + 5, y + 5, w - 10, h - 10, 0x92684b);

    for (let row = 0; row < 3; row++) {
      const py = y + 12 + row * 36;

      for (let i = 0; i < 6; i++) {
        const color = [0x679ba2, 0xc6ab6d, 0xa56b68, 0x5c8c72][(i + row) % 4];

        this.rect(g, x + 11 + i * 14, py, 10, 25, color);
      }

      this.rect(g, x + 5, py + 26, w - 10, 5, 0x543b2f);
    }
  }

  window(g, x, y) {
    this.rect(g, x, y, 126, 66, 0xe9f3e9);
    this.rect(g, x + 6, y + 6, 114, 54, 0x81bfcf);
    this.rect(g, x + 9, y + 42, 108, 15, 0x6ca783);
    this.rect(g, x + 60, y + 6, 5, 54, 0xdce9e8);
    this.rect(g, x + 6, y + 32, 114, 4, 0xdce9e8);
    this.rect(g, x - 5, y + 62, 136, 8, 0x80989b);
  }

  chair(g, x, y, color = 0x446d83) {
    this.rect(g, x - 17, y - 22, 34, 35, 0x253e4e);
    this.rect(g, x - 13, y - 19, 26, 27, color);
    this.rect(g, x - 20, y + 10, 40, 9, 0x314c5d);
  }

  npc(g, x, y, shirt, hair = 0x4b352d) {
    this.rect(g, x - 9, y - 10, 8, 22, 0x34435d);
    this.rect(g, x + 1, y - 10, 8, 22, 0x34435d);
    this.rect(g, x - 14, y - 35, 28, 26, shirt);
    this.rect(g, x - 11, y - 58, 22, 23, 0xd8a782);
    this.rect(g, x - 12, y - 61, 24, 12, hair);
    this.rect(g, x - 6, y - 47, 3, 3, 0x293544);
    this.rect(g, x + 4, y - 47, 3, 3, 0x293544);
  }

  // ==========================================
  // CONFIGURAÇÃO
  // ==========================================

  roomType(id) {
    if (id === "home") return "home";
    if (id === "jobs") return "jobs";
    if (id === "tech" || id === "startup") return "tech";
    if (id === "university") return "university";
    if (id === "library") return "library";
    if (id === "company") return "company";
    if (id === "market") return "market";
    if (id === "cafe") return "cafe";
    if (id === "community") return "community";
    if (id === "factory" || id === "logistics") return "industrial";
    return "jobs";
  }

  draw(building) {
    const g = this.scene.add.graphics();
    this.scene.roomLayer.add(g);

    const type = this.roomType(building.id);
    this.base(g, building, type);

    switch (building.id) {
      case "home":
        this.drawHome(g);
        break;
      case "jobs":
        this.drawJobs(g);
        break;
      case "tech":
        this.drawTech(g);
        break;
      case "university":
        this.drawUniversity(g);
        break;
      case "library":
        this.drawLibrary(g);
        break;
      case "company":
        this.drawCompany(g);
        break;
      case "market":
        this.drawMarket(g);
        break;
      case "cafe":
        this.drawCafe(g);
        break;
      case "startup":
        this.drawStartup(g);
        break;
      case "community":
        this.drawCommunity(g);
        break;
      case "factory":
        this.drawFactory(g);
        break;
      case "logistics":
        this.drawLogistics(g);
        break;
      default:
        this.drawJobs(g);
    }

    if (
      building.id !== "home" &&
      building.id !== "market" &&
      building.id !== "cafe" &&
      building.id !== "library" &&
      building.id !== "factory" &&
      building.id !== "logistics"
    ) {
      this.plant(g, 143, 461);
      this.plant(g, 651, 461);
    }
  }

  base(g, building, type) {
    if (type === "home") {
      this.homeBase(g, building);
      return;
    }

    if (type === "market") {
      this.marketBase(g, building);
      return;
    }

    if (type === "cafe") {
      this.cafeBase(g, building);
      return;
    }

    if (type === "library") {
      this.libraryBase(g, building);
      return;
    }

    this.rect(g, 0, 0, 800, 600, 0x1a2b3b);
    this.rect(g, 65, 72, 670, 460, 0xdccfb8);
    this.rect(g, 70, 77, 660, 83, 0xe8dfc9);

    this.floor(g, type);

    this.rect(g, 90, 154, 620, 12, 0x77594b);
    this.rect(g, 90, 166, 12, 343, 0xa07c64);
    this.rect(g, 698, 166, 12, 343, 0xa07c64);
    this.rect(g, 90, 500, 620, 10, 0x80604c);

    this.window(g, 518, 85);

    this.rect(g, 120, 102, 48, 12, 0xf5e1a8);
    this.rect(g, 120, 114, 48, 5, 0xf5e1a8, 0.25);

    this.rect(g, 351, 501, 98, 40, 0x604a3b);
    this.rect(g, 365, 503, 70, 30, 0xb89a79);
    this.rect(g, 372, 534, 56, 12, 0xd7c2a0);

    this.label(400, 38, building.name, 21, "#ffffff");
    this.label(400, 563, "E / ESC  •  SAIR", 13, "#d4e7dc");

    this.interact(400, 522, "exit", 58);
  }

  // ==========================================
  // CASA — PRESERVADA
  // ==========================================

  homeBase(g, building) {
    this.rect(g, 0, 0, 800, 600, 0x142634);
    this.rect(g, 65, 72, 670, 460, 0x56453e);
    this.rect(g, 73, 80, 654, 444, 0xeadcc4);
    this.rect(g, 81, 88, 638, 78, 0xf1e4cd);
    this.rect(g, 81, 151, 638, 11, 0x9a765f);
    this.rect(g, 81, 161, 638, 6, 0x6e5546);

    const wood = [0xcda680, 0xc6a07b, 0xd1ab86, 0xc9a17d];

    for (let row = 0, y = 167; y < 509; y += 26, row++) {
      this.rect(g, 94, y, 604, 26, wood[row % wood.length]);
      this.rect(g, 94, y + 24, 604, 2, 0x97755d, 0.28);

      const offset = (row % 3) * 53;

      for (let x = 94 + offset; x < 698; x += 170) {
        if (x > 96) {
          this.rect(g, x, y + 3, 2, 19, 0x8e705b, 0.17);
        }
      }
    }

    this.rect(g, 81, 167, 13, 342, 0xb08c70);
    this.rect(g, 698, 167, 13, 342, 0xb08c70);
    this.rect(g, 94, 499, 604, 10, 0x87664f);
    this.rect(g, 94, 497, 604, 3, 0xe6c39d);

    this.rect(g, 467, 94, 185, 69, 0x927664);
    this.rect(g, 473, 99, 173, 57, 0xf8f1de);
    this.rect(g, 480, 106, 159, 42, 0x92cfe4);
    this.rect(g, 480, 132, 159, 16, 0x8dc28b);
    this.rect(g, 486, 119, 29, 29, 0x508e60);
    this.rect(g, 492, 111, 24, 21, 0x67ab70);
    this.rect(g, 610, 119, 23, 29, 0x4b905e);
    this.rect(g, 602, 111, 24, 22, 0x68b379);
    this.rect(g, 557, 99, 5, 49, 0xf8f1de);
    this.rect(g, 480, 124, 159, 4, 0xf8f1de);
    this.rect(g, 460, 156, 199, 7, 0xb0a18b);

    g.fillStyle(0xffedc2, 0.055);
    g.fillTriangle(478, 168, 638, 168, 670, 330);
    g.fillTriangle(478, 168, 670, 330, 488, 302);

    this.rect(g, 162, 108, 120, 38, 0x7b5b48);
    this.rect(g, 167, 113, 110, 28, 0xd5be9c);
    this.rect(g, 174, 120, 95, 3, 0xf8e6c5);
    this.rect(g, 174, 131, 68, 3, 0xf8e6c5);

    this.rect(g, 351, 500, 98, 44, 0x5b4739);
    this.rect(g, 359, 503, 82, 34, 0xa17f61);
    this.rect(g, 368, 505, 64, 29, 0xcfb18d);
    this.rect(g, 371, 536, 58, 10, 0xe2c9a2);

    this.label(400, 39, building.name, 21, "#ffffff");
    this.label(400, 563, "E / ESC  •  SAIR", 13, "#d4e7dc");
    this.interact(400, 522, "exit", 58);
  }

  // ==========================================
  // CASA DO PROTAGONISTA — INTERIOR 3.0
  // QUARTO MODERNO • ACONCHEGANTE • SETUP DEV
  // ==========================================

  drawHome(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    const C = {
      darkWood: 0x574135,
      wood: 0x86644f,
      lightWood: 0xb58b6b,
      cream: 0xf2e3cf,
      beige: 0xd9bea0,
      navy: 0x203846,
      darkBlue: 0x31556a,
      blue: 0x638fa7,
      lightBlue: 0xa4cad5,
      cyan: 0x79d9ce,
      green: 0x6ca887,
      gold: 0xf1d19a,
      white: 0xfff8e9,
      shadow: 0x392f2a,
    };

    // ==========================================
    // 1. DETALHES DA PAREDE
    // ==========================================

    // Painel decorativo de madeira.
    r(108, 174, 164, 102, C.darkWood);
    r(114, 180, 152, 90, C.wood);

    // Iluminação superior.
    r(119, 181, 142, 3, C.gold, 0.55);

    // Molduras decorativas.
    r(119, 189, 68, 70, C.lightWood);
    r(193, 189, 68, 70, C.lightWood);

    // ==========================================
    // 2. GUARDA-ROUPA
    // ==========================================

    // Portas.
    r(123, 193, 61, 61, 0xb58a69);
    r(197, 193, 60, 61, 0xb58a69);

    // Painéis internos.
    r(129, 199, 49, 49, 0xc79e79);
    r(203, 199, 48, 49, 0xc79e79);

    // Divisórias.
    r(188, 191, 4, 66, C.darkWood);

    // Puxadores.
    r(176, 220, 4, 15, C.gold);
    r(201, 220, 4, 15, C.gold);

    // Base.
    r(115, 259, 152, 7, C.darkWood);

    // ==========================================
    // 3. CAMA PREMIUM
    // ==========================================

    // Sombra.
    r(126, 299, 207, 133, C.shadow, 0.16);

    // Estrutura da cama.
    r(121, 290, 207, 135, C.darkWood);
    r(127, 284, 195, 134, C.wood);

    // Cabeceira.
    r(132, 291, 185, 29, C.lightWood);
    r(138, 296, 173, 19, 0xc9a587);

    // Colchão.
    r(135, 305, 180, 105, C.cream);

    // Lençol.
    r(141, 310, 168, 94, 0x88aabd);

    // Travesseiros.
    r(147, 313, 73, 29, C.white);
    r(230, 313, 73, 29, C.white);

    // Costuras dos travesseiros.
    r(152, 317, 63, 3, 0xe1d6c6);
    r(235, 317, 63, 3, 0xe1d6c6);

    // Cobertor dobrado.
    r(141, 347, 168, 42, 0x547d99);
    r(141, 348, 168, 7, 0x759db5);

    // Faixa decorativa.
    r(141, 384, 168, 8, 0x3e657d);
    r(141, 392, 168, 3, 0xb9d6d9);

    // Base da cama.
    r(127, 413, 195, 8, C.darkWood);

    // ==========================================
    // 4. CRIADO-MUDO E LUMINÁRIA
    // ==========================================

    // Móvel.
    r(338, 290, 62, 64, C.darkWood);
    r(344, 293, 50, 51, C.lightWood);

    // Gaveta.
    r(350, 312, 38, 19, C.wood);
    r(365, 320, 8, 3, C.gold);

    // Tampo.
    r(338, 286, 62, 8, 0xc49b76);

    // Luminária.
    r(362, 269, 7, 19, C.wood);
    r(353, 258, 25, 13, C.gold);
    r(357, 261, 17, 5, 0xffedbf);

    // Brilho.
    r(351, 275, 29, 4, C.gold, 0.15);

    // ==========================================
    // 5. ESTANTE DE LIVROS
    // ==========================================

    // Estrutura.
    r(305, 185, 112, 66, C.darkWood);
    r(311, 191, 100, 54, C.wood);

    const books = [0x76a6b4, 0xd5ad77, 0xa67b89, 0x76a488, 0x8b91bb];

    for (let i = 0; i < 8; i++) {
      const bx = 316 + i * 11;

      r(bx, 198 + (i % 3), 8, 31 - (i % 3), books[i % books.length]);

      // Detalhes das lombadas.
      r(bx + 2, 205, 3, 2, C.white, 0.4);
    }

    // Prateleira inferior.
    r(307, 237, 108, 7, C.darkWood);

    // ==========================================
    // 6. PAINEL DECORATIVO DO SETUP
    // ==========================================

    // Painel principal.
    r(464, 176, 216, 76, C.navy);
    r(470, 182, 204, 64, C.darkBlue);

    // Iluminação superior.
    r(476, 187, 192, 3, C.cyan, 0.7);

    // Quadro com código.
    r(483, 198, 108, 40, C.navy);
    r(488, 203, 98, 30, 0x244d60);

    const codeLines = [
      [492, 208, 37, C.cyan],
      [499, 215, 58, C.lightBlue],
      [499, 222, 42, C.gold],
      [492, 229, 68, C.green],
    ];

    for (const [px, py, pw, color] of codeLines) {
      r(px, py, pw, 3, color);
    }

    // Quadro de anotações.
    r(607, 198, 55, 42, C.beige);
    r(613, 204, 43, 30, C.cream);

    r(618, 211, 31, 3, C.blue);
    r(618, 219, 25, 2, C.blue);
    r(618, 225, 34, 2, C.blue);

    // ==========================================
    // 7. ESCRIVANINHA DE DESENVOLVIMENTO
    // ==========================================

    // Tampo.
    r(461, 302, 225, 20, C.darkWood);
    r(466, 295, 215, 19, C.lightWood);
    r(471, 299, 205, 4, 0xe0b68b);

    // Iluminação sob a mesa.
    r(478, 317, 192, 3, C.cyan, 0.45);

    // Pernas.
    r(475, 320, 12, 57, C.darkWood);
    r(661, 320, 12, 57, C.darkWood);

    // Gaveteiro.
    r(630, 323, 32, 52, C.wood);
    r(634, 327, 24, 43, C.lightWood);

    for (let i = 0; i < 2; i++) {
      r(637, 332 + i * 20, 18, 14, C.wood);
      r(644, 338 + i * 20, 4, 3, C.gold);
    }

    // ==========================================
    // 8. MONITOR PRINCIPAL
    // ==========================================

    // Estrutura.
    r(523, 242, 104, 58, C.navy);
    r(528, 247, 94, 46, 0x174257);

    // Barra superior.
    r(533, 252, 84, 6, 0x326a7d);

    // Ícones.
    r(538, 254, 4, 3, C.cyan);
    r(546, 254, 4, 3, C.gold);
    r(554, 254, 4, 3, C.green);

    // Código.
    r(537, 263, 35, 3, C.cyan);
    r(545, 271, 52, 3, C.lightBlue);
    r(545, 279, 37, 3, C.gold);
    r(537, 287, 58, 3, C.green);

    // Suporte.
    r(570, 299, 11, 9, C.darkBlue);
    r(556, 307, 40, 4, C.navy);

    // ==========================================
    // 9. TECLADO E MOUSE
    // ==========================================

    // Teclado.
    r(526, 311, 76, 12, C.navy);
    r(530, 314, 68, 6, 0x547f90);

    for (let i = 0; i < 9; i++) {
      r(533 + i * 7, 316, 4, 2, C.cyan);
    }

    // Mouse.
    r(610, 309, 13, 15, C.navy);
    r(615, 312, 3, 5, C.lightBlue);

    // ==========================================
    // 10. GABINETE DO COMPUTADOR
    // ==========================================

    r(490, 327, 40, 55, C.navy);
    r(495, 332, 30, 44, C.darkBlue);

    // Ventoinhas iluminadas.
    r(501, 338, 18, 15, C.blue);
    r(506, 342, 8, 7, C.cyan);

    r(501, 357, 18, 12, 0x477b95);
    r(505, 360, 10, 5, C.lightBlue);

    // Indicador ligado.
    r(499, 334, 4, 3, C.green);

    // ==========================================
    // 11. CADEIRA GAMER
    // ==========================================

    // Sombra.
    r(558, 377, 68, 52, C.shadow, 0.18);

    // Encosto.
    r(562, 365, 58, 51, C.navy);
    r(568, 371, 46, 38, C.darkBlue);

    // Detalhe superior.
    r(576, 375, 30, 6, 0x81aaba);

    // Costuras laterais.
    r(572, 387, 3, 18, C.cyan, 0.4);
    r(607, 387, 3, 18, C.cyan, 0.4);

    // Braços.
    r(556, 390, 9, 24, C.navy);
    r(617, 390, 9, 24, C.navy);

    // Assento.
    r(562, 410, 58, 14, C.darkBlue);
    r(567, 412, 48, 9, C.blue);

    // Rodas.
    r(588, 424, 7, 13, C.navy);
    r(575, 435, 33, 4, C.navy);

    // ==========================================
    // 12. TAPETE CENTRAL
    // ==========================================

    // Tapete aconchegante.
    r(344, 380, 98, 67, C.shadow, 0.15);
    r(338, 375, 98, 67, 0xb18f78);
    r(344, 381, 86, 55, C.beige);

    // Detalhe central.
    r(352, 388, 70, 41, 0xc9aa8e);
    r(358, 394, 58, 29, C.cream, 0.3);

    // ==========================================
    // 13. PLANTA DECORATIVA
    // ==========================================

    // Vaso.
    r(652, 438, 29, 27, C.wood);
    r(658, 443, 17, 16, C.lightWood);

    // Caule.
    r(664, 404, 5, 35, 0x447f54);

    // Folhas.
    r(646, 404, 23, 17, 0x40885a);
    r(664, 393, 22, 20, 0x58a36c);
    r(653, 385, 21, 20, 0x76bd80);
    r(659, 390, 8, 7, 0xa3d69a);

    // ==========================================
    // 14. INTERAÇÃO DO COMPUTADOR
    // ==========================================

    this.label(566, 452, "MEU COMPUTADOR", 11, "#eafff5");

    // Mantém a interação original.
    this.interact(535, 350, "homeComputer", 75);
  }

  // ==========================================
  // MERCADO 1.5 — PRESERVADO
  // ==========================================

  marketBase(g, building) {
    this.rect(g, 0, 0, 800, 600, 0x122633);
    this.rect(g, 65, 72, 670, 460, 0x52646a);
    this.rect(g, 73, 80, 654, 446, 0xf4efe2);

    this.rect(g, 80, 86, 640, 83, 0xf1e8d7);
    this.rect(g, 80, 86, 640, 7, 0xfffcf0);
    this.rect(g, 80, 158, 640, 8, 0x8baba5);
    this.rect(g, 80, 165, 640, 6, 0x547971);

    for (let row = 0, y = 171; y < 509; y += 26, row++) {
      for (let col = 0, x = 94; x < 702; x += 26, col++) {
        this.rect(g, x, y, 26, 26, (row + col) % 2 === 0 ? 0xe3e1d3 : 0xd8dbce);

        this.rect(g, x, y + 25, 26, 1, 0x9eaba3, 0.16);
      }
    }

    this.rect(g, 80, 171, 14, 338, 0xadc1b6);
    this.rect(g, 700, 171, 14, 338, 0xadc1b6);
    this.rect(g, 94, 501, 606, 8, 0x879c90);

    this.rect(g, 255, 99, 290, 52, 0x1e6257);
    this.rect(g, 260, 104, 280, 42, 0x317b66);
    this.rect(g, 266, 109, 268, 4, 0xa0e2b3);
    this.label(400, 126, "MERCADO AURORA", 20, "#ffffff");

    for (const x of [160, 640]) {
      this.rect(g, x - 32, 149, 64, 6, 0xffffff);
      this.rect(g, x - 37, 155, 74, 5, 0xfff0bf, 0.38);
    }

    this.rect(g, 351, 500, 98, 43, 0x51675f);
    this.rect(g, 359, 503, 82, 33, 0xb3b7a6);
    this.rect(g, 370, 507, 60, 26, 0xe0d7c1);
    this.rect(g, 372, 536, 56, 10, 0xf3e4c9);

    this.label(400, 562, "E / ESC  •  SAIR", 13, "#e8f4e9");
    this.interact(400, 522, "exit", 58);
  }

  marketShelf(g, x, y, w, category = 0, rows = 2) {
    const palettes = [
      [0xd6a96a, 0x83a86f, 0xc97762, 0xe9cc7d],
      [0x80afbd, 0xe8d6b6, 0x7299ba, 0xd6a477],
      [0xc98e79, 0xd6bd74, 0x92b68c, 0xb98daa],
    ];

    const colors = palettes[category % palettes.length];
    const height = 14 + rows * 36;

    this.rect(g, x + 5, y + 7, w, height, 0x455b53, 0.2);
    this.rect(g, x, y, w, height, 0x776a56);
    this.rect(g, x + 4, y + 4, w - 8, height - 8, 0xb5a68a);

    for (let row = 0; row < rows; row++) {
      const top = y + 8 + row * 35;
      this.rect(g, x + 7, top, w - 14, 27, 0xeee2c8);

      for (let i = 0, px = x + 13; px + 12 < x + w - 8; i++, px += 19) {
        const color = colors[(i + row) % colors.length];

        this.rect(g, px, top + 4, 13, 20, color);
        this.rect(g, px + 2, top + 6, 9, 3, 0xffffff, 0.42);
        this.rect(g, px + 3, top + 13, 7, 4, 0xffffff, 0.2);
      }

      this.rect(g, x + 6, top + 27, w - 12, 5, 0x6e6251);
    }

    this.rect(g, x + 3, y + height - 6, w - 6, 6, 0x655b4c);
  }

  marketFridge(g, x, y, w = 140) {
    this.rect(g, x + 4, y + 7, w, 118, 0x375763, 0.22);
    this.rect(g, x, y, w, 117, 0x42616b);
    this.rect(g, x + 6, y + 7, w - 12, 102, 0x89c6d4);
    this.rect(g, x + 12, y + 13, w - 24, 90, 0x4a7b91);

    for (let row = 0; row < 3; row++) {
      const py = y + 22 + row * 27;

      this.rect(g, x + 17, py + 19, w - 34, 4, 0xc7e5e9);

      for (let i = 0, px = x + 23; px < x + w - 20; i++, px += 18) {
        const bottle = [0x9bd1e2, 0xf0c77d, 0x80b884, 0xdd9a97][(i + row) % 4];

        this.rect(g, px + 3, py, 7, 18, bottle);
        this.rect(g, px + 5, py - 3, 3, 4, 0xe9f4e8);
      }
    }

    this.rect(g, x + w - 23, y + 22, 5, 74, 0xcce7ea);
    this.rect(g, x + 15, y + 14, 5, 84, 0xffffff, 0.18);
    this.rect(g, x + 6, y + 107, w - 12, 8, 0x35525d);
  }

  marketBakery(g, x, y, w = 180) {
    this.rect(g, x + 4, y + 6, w, 75, 0x4e3d30, 0.19);
    this.rect(g, x, y, w, 75, 0x84644b);
    this.rect(g, x + 5, y + 5, w - 10, 65, 0xc8a173);

    for (let row = 0; row < 2; row++) {
      const py = y + 10 + row * 29;

      this.rect(g, x + 12, py, w - 24, 23, 0x876446);

      for (let px = x + 20; px < x + w - 18; px += 22) {
        this.rect(g, px, py + 5, 15, 12, 0xe5b776);
        this.rect(g, px + 3, py + 6, 9, 2, 0xf9deac);
        this.rect(g, px + 7, py + 10, 5, 2, 0xb78953);
      }
    }

    this.rect(g, x + 6, y + 69, w - 12, 6, 0x664b37);
  }

  marketProduce(g, x, y) {
    this.rect(g, x + 6, y + 8, 168, 90, 0x554333, 0.19);
    this.rect(g, x, y, 168, 87, 0x926d48);
    this.rect(g, x + 6, y + 6, 156, 72, 0xc29460);

    const colors = [0xe1b64d, 0xdd7655, 0x7bab54, 0xd9a55d];

    for (let col = 0; col < 4; col++) {
      const bx = x + 12 + col * 38;

      this.rect(g, bx, y + 11, 33, 59, 0x79593d);
      this.rect(g, bx + 3, y + 14, 27, 53, 0xad8050);

      for (let row = 0; row < 3; row++) {
        const py = y + 17 + row * 15;

        this.rect(g, bx + 6 + (row % 2) * 5, py, 11, 10, colors[col]);

        this.rect(g, bx + 17 - (row % 2) * 5, py, 10, 10, colors[col]);

        this.rect(g, bx + 11, py - 2, 5, 3, 0x568347);
      }
    }

    this.rect(g, x + 4, y + 78, 160, 7, 0x765438);
  }

  marketCheckout(g, x, y) {
    this.rect(g, x + 8, y + 9, 172, 65, 0x344a43, 0.19);
    this.rect(g, x, y, 172, 64, 0x537e72);
    this.rect(g, x + 5, y + 4, 162, 15, 0x93b8a2);
    this.rect(g, x + 8, y + 22, 156, 35, 0x6e9185);

    this.rect(g, x + 13, y + 6, 79, 14, 0x354750);
    this.rect(g, x + 23, y - 2, 16, 14, 0xd9a56d);
    this.rect(g, x + 45, y, 14, 12, 0xa6c18a);
    this.rect(g, x + 64, y + 1, 11, 10, 0xeac880);

    this.rect(g, x + 101, y - 31, 55, 41, 0x354956);
    this.rect(g, x + 107, y - 25, 43, 27, 0x8ec9cc);
    this.rect(g, x + 113, y - 18, 27, 4, 0x316b73);
    this.rect(g, x + 113, y - 10, 22, 3, 0x4a888e);
    this.rect(g, x + 120, y + 10, 15, 6, 0x304a55);

    for (let i = 0; i < 4; i++) {
      this.rect(g, x + 15 + i * 38, y + 31, 27, 13, 0x84a69a);
    }

    this.rect(g, x + 8, y + 56, 156, 6, 0x45675f);
  }

  drawMarket(g) {
    this.marketShelf(g, 114, 189, 174, 0);
    this.marketShelf(g, 114, 292, 174, 1);
    this.marketBakery(g, 314, 190, 180);
    this.marketFridge(g, 549, 188, 132);
    this.marketProduce(g, 528, 338);
    this.marketCheckout(g, 114, 425);

    for (let i = 0; i < 2; i++) {
      const y = 441 + i * 18;

      this.rect(g, 566, y, 55, 21, 0x416f63);
      this.rect(g, 571, y + 4, 45, 13, 0x70a18a);

      for (let px = 576; px < 614; px += 11) {
        this.rect(g, px, y + 7, 5, 8, 0xa9d0b6);
      }
    }

    this.rect(g, 648, 449, 28, 29, 0x476b6a);
    this.rect(g, 644, 445, 36, 6, 0x294e52);

    this.label(201, 281, "MERCEARIA", 10, "#f2fff8");
    this.label(405, 280, "PADARIA", 10, "#f2fff8");
    this.label(614, 323, "BEBIDAS", 10, "#f2fff8");
    this.label(612, 432, "HORTIFRÚTI", 10, "#f2fff8");
    this.label(195, 410, "CAIXA", 11, "#e9fff4");

    this.interact(400, 420, "marketInfo", 85);
  }

  // ==========================================
  // CAFÉ 1.5 — PRESERVADO
  // ==========================================

  cafeBase(g, building) {
    this.rect(g, 0, 0, 800, 600, 0x172734);
    this.rect(g, 65, 72, 670, 460, 0x654a40);
    this.rect(g, 74, 81, 652, 443, 0xe1c8a8);

    this.rect(g, 81, 88, 638, 79, 0xf1dfbf);
    this.rect(g, 81, 153, 638, 10, 0x996e4b);
    this.rect(g, 81, 163, 638, 7, 0x694a3b);

    const tones = [0xb98e70, 0xc49776, 0xb78a6a, 0xcaa280];

    for (let row = 0, y = 170; y < 510; y += 25, row++) {
      this.rect(g, 93, y, 610, 25, tones[row % tones.length]);
      this.rect(g, 93, y + 23, 610, 2, 0x815c47, 0.25);

      for (let x = 93 + (row % 3) * 51; x < 703; x += 151) {
        if (x > 94) {
          this.rect(g, x, y + 3, 2, 18, 0x8b674f, 0.21);
        }
      }
    }

    this.rect(g, 81, 170, 13, 340, 0x9c765c);
    this.rect(g, 702, 170, 13, 340, 0x9c765c);
    this.rect(g, 94, 499, 608, 11, 0x76523f);
    this.rect(g, 94, 495, 608, 4, 0xe2b996);

    for (const x of [111, 573]) {
      this.rect(g, x, 97, 116, 60, 0x896a52);
      this.rect(g, x + 6, 103, 104, 48, 0xf5ead5);
      this.rect(g, x + 11, 108, 94, 38, 0x91c9d4);
      this.rect(g, x + 11, 133, 94, 13, 0x85aa83);
      this.rect(g, x + 56, 108, 4, 38, 0xf6ead9);
      this.rect(g, x + 7, 125, 102, 4, 0xf6ead9);
      this.rect(g, x - 4, 151, 124, 7, 0xbba58e);
    }

    this.rect(g, 285, 103, 230, 46, 0x754b3b);
    this.rect(g, 290, 108, 220, 36, 0x93654a);
    this.rect(g, 296, 111, 208, 3, 0xd2ae78);
    this.label(400, 126, "CAFÉ DO BAIRRO", 17, "#fff0d2");

    g.fillStyle(0xffe3a7, 0.05);
    g.fillTriangle(120, 169, 222, 169, 295, 390);
    g.fillTriangle(120, 169, 295, 390, 110, 342);

    this.rect(g, 351, 501, 98, 43, 0x5f4538);
    this.rect(g, 359, 503, 82, 34, 0xb68c6b);
    this.rect(g, 368, 506, 64, 27, 0xd6b28d);
    this.rect(g, 372, 536, 56, 10, 0xebd0a8);

    this.label(400, 562, "E / ESC  •  SAIR", 13, "#f5e8d6");
    this.interact(400, 522, "exit", 58);
  }

  cafeHangingLamp(g, x, y) {
    this.rect(g, x - 2, y, 4, 39, 0x69503f);
    this.rect(g, x - 22, y + 35, 44, 10, 0x76533e);
    this.rect(g, x - 17, y + 45, 34, 7, 0xe7bc79);
    this.rect(g, x - 12, y + 52, 24, 4, 0xffe1a0);

    g.fillStyle(0xffe3a3, 0.07);
    g.fillTriangle(x - 12, y + 56, x + 12, y + 56, x + 67, y + 139);
    g.fillTriangle(x - 12, y + 56, x + 67, y + 139, x - 67, y + 139);
  }

  cafeTable(g, cx, cy) {
    g.fillStyle(0x3c2d2b, 0.13);
    g.fillEllipse(cx + 5, cy + 9, 119, 55);

    this.rect(g, cx - 19, cy - 51, 38, 25, 0x624738);
    this.rect(g, cx - 14, cy - 47, 28, 17, 0xa37855);
    this.rect(g, cx - 19, cy + 31, 38, 23, 0x624738);
    this.rect(g, cx - 14, cy + 34, 28, 16, 0xa37855);

    g.fillStyle(0x654431);
    g.fillEllipse(cx, cy, 108, 52);

    g.fillStyle(0xc39262);
    g.fillEllipse(cx, cy - 4, 101, 43);

    g.lineStyle(2, 0xe5b785, 0.6);
    g.strokeEllipse(cx, cy - 4, 89, 33);

    this.rect(g, cx - 25, cy - 14, 21, 15, 0xf4e6cd);
    this.rect(g, cx - 21, cy - 11, 13, 9, 0x76503c);
    this.rect(g, cx - 3, cy - 10, 5, 7, 0xf4e6cd);

    g.fillStyle(0xf2e9d8);
    g.fillEllipse(cx + 24, cy - 3, 27, 15);

    this.rect(g, cx + 16, cy - 11, 17, 9, 0xb97858);
    this.rect(g, cx + 19, cy - 14, 11, 5, 0xf5d8bd);
  }

  cafePastryCase(g, x, y) {
    this.rect(g, x + 5, y + 7, 124, 55, 0x48382f, 0.24);
    this.rect(g, x, y, 124, 54, 0x79523d);
    this.rect(g, x + 5, y + 5, 114, 35, 0xbcd4cf);
    this.rect(g, x + 9, y + 9, 106, 27, 0x6d9290);

    for (let i = 0; i < 4; i++) {
      const px = x + 16 + i * 25;

      this.rect(g, px, y + 24, 18, 8, i % 2 ? 0xd3a46e : 0xaa6958);

      this.rect(g, px + 2, y + 19, 14, 6, 0xf2d6ac);
      this.rect(g, px + 5, y + 16, 8, 4, 0xffede0);
    }

    this.rect(g, x + 6, y + 38, 112, 5, 0xdac39f);
    this.rect(g, x + 4, y + 44, 116, 7, 0x8a6044);
  }

  cafeEspressoMachine(g, x, y) {
    this.rect(g, x + 5, y + 5, 83, 54, 0x3e302b, 0.22);
    this.rect(g, x, y, 83, 53, 0x394c52);
    this.rect(g, x + 6, y + 6, 71, 28, 0x6c8790);
    this.rect(g, x + 12, y + 11, 18, 12, 0x243a44);
    this.rect(g, x + 17, y + 14, 8, 5, 0x79d1c7);

    for (const dx of [39, 60]) {
      this.rect(g, x + dx, y + 16, 9, 6, 0xc1d0ca);
      this.rect(g, x + dx + 3, y + 22, 3, 10, 0x253c44);
    }

    for (const dx of [35, 57]) {
      this.rect(g, x + dx, y + 36, 16, 10, 0xf2e9dc);
      this.rect(g, x + dx + 4, y + 38, 8, 4, 0x78513b);
    }

    this.rect(g, x + 5, y + 46, 73, 5, 0x293d44);
  }

  cafeWallShelf(g, x, y) {
    this.rect(g, x, y, 185, 8, 0x6e4c38);
    this.rect(g, x + 4, y + 8, 177, 5, 0x9a6b4c);

    for (let i = 0; i < 7; i++) {
      const px = x + 12 + i * 24;

      this.rect(g, px, y - 20, 13, 20, i % 3 === 0 ? 0xc6a276 : 0xf0e2cb);

      this.rect(g, px + 3, y - 17, 7, 6, 0x8caa9c);
    }
  }

  drawCafe(g) {
    this.cafeWallShelf(g, 305, 192);

    this.rect(g, 272, 286, 266, 65, 0x533c30, 0.25);
    this.rect(g, 265, 276, 270, 62, 0x895d43);
    this.rect(g, 258, 267, 284, 22, 0xb9865d);
    this.rect(g, 265, 270, 270, 5, 0xe0b487);

    for (let i = 0; i < 4; i++) {
      this.rect(g, 277 + i * 62, 298, 49, 25, 0x9e704f);
      this.rect(g, 282 + i * 62, 303, 39, 15, 0xb98961);
    }

    this.cafeEspressoMachine(g, 286, 214);
    this.cafePastryCase(g, 400, 221);

    this.rect(g, 370, 255, 29, 10, 0x76513a);
    this.rect(g, 374, 252, 9, 8, 0xdab17a);
    this.rect(g, 386, 252, 9, 8, 0xe9c68a);

    this.cafeHangingLamp(g, 189, 171);
    this.cafeHangingLamp(g, 612, 171);

    this.cafeTable(g, 193, 360);
    this.cafeTable(g, 610, 360);

    this.rect(g, 113, 446, 33, 29, 0x936e50);
    this.rect(g, 118, 450, 23, 19, 0xba8b64);
    this.rect(g, 127, 408, 5, 40, 0x4c7953);
    this.rect(g, 113, 409, 20, 17, 0x4d9060);
    this.rect(g, 129, 397, 24, 22, 0x5ba66d);
    this.rect(g, 118, 388, 22, 20, 0x76bd78);

    this.rect(g, 658, 447, 31, 28, 0x926b4d);
    this.rect(g, 665, 451, 17, 19, 0xb78860);
    this.rect(g, 672, 414, 5, 34, 0x4e8657);
    this.rect(g, 653, 411, 23, 19, 0x4b9361);
    this.rect(g, 671, 404, 23, 18, 0x5baa6c);
    this.rect(g, 659, 394, 22, 20, 0x77ba79);

    this.rect(g, 345, 387, 110, 54, 0x846451, 0.15);
    this.rect(g, 340, 383, 110, 54, 0x95735c);
    this.rect(g, 345, 388, 100, 44, 0xd0b18c);
    this.rect(g, 351, 394, 88, 32, 0xb18b70);

    this.label(400, 364, "BALCÃO DO CAFÉ", 12, "#fff0d5");

    this.interact(400, 315, "cafeInfo", 90);
  }

  // ==========================================
  // BIBLIOTECA 1.6.1 — BASE
  // ==========================================

  libraryBase(g, building) {
    this.rect(g, 0, 0, 800, 600, 0x142631);
    this.rect(g, 64, 71, 672, 462, 0x58483b);
    this.rect(g, 72, 79, 656, 446, 0xe6d5b8);

    // Parede superior.
    this.rect(g, 80, 87, 640, 80, 0xf2e8d1);
    this.rect(g, 80, 150, 640, 10, 0x547467);
    this.rect(g, 80, 160, 640, 8, 0x354e45);

    // Piso original aprovado.
    const wood = [0xb5906c, 0xbd9873, 0xc5a07a, 0xb99471];

    for (let row = 0, y = 168; y < 510; y += 24, row++) {
      this.rect(g, 92, y, 616, 24, wood[row % wood.length]);
      this.rect(g, 92, y + 22, 616, 2, 0x8c694e, 0.27);

      const shift = (row % 3) * 51;

      for (let x = 92 + shift; x < 708; x += 156) {
        if (x > 93) {
          this.rect(g, x, y + 2, 2, 18, 0x73543f, 0.16);
        }
      }
    }

    // Acabamentos.
    this.rect(g, 80, 168, 12, 342, 0x806a50);
    this.rect(g, 708, 168, 12, 342, 0x806a50);
    this.rect(g, 92, 501, 616, 9, 0x634b3b);

    // Janela.
    this.rect(g, 111, 98, 141, 60, 0x755c49);
    this.rect(g, 117, 103, 129, 49, 0xf1ede0);
    this.rect(g, 123, 109, 117, 36, 0x8dc6d2);
    this.rect(g, 123, 132, 117, 13, 0x82b68b);
    this.rect(g, 178, 109, 5, 36, 0xf1ede0);
    this.rect(g, 123, 125, 117, 4, 0xf1ede0);
    this.rect(g, 106, 153, 151, 7, 0xb39c81);

    // Iluminação.
    g.fillStyle(0xffefd0, 0.055);
    g.fillTriangle(122, 169, 238, 169, 295, 315);
    g.fillTriangle(122, 169, 295, 315, 143, 309);

    // Letreiro principal.
    this.rect(g, 277, 103, 246, 45, 0x244d42);
    this.rect(g, 283, 108, 234, 35, 0x376e59);
    this.rect(g, 289, 111, 222, 3, 0xa9d1a6);

    this.label(400, 126, "BIBLIOTECA MUNICIPAL", 16, "#f8f2df");

    // Quadro de avisos.
    this.rect(g, 559, 107, 122, 43, 0x846a52);
    this.rect(g, 565, 113, 110, 31, 0xece3cc);
    this.rect(g, 575, 121, 90, 4, 0x87a79d);
    this.rect(g, 575, 131, 70, 3, 0x87a79d);
    this.rect(g, 575, 138, 83, 2, 0x87a79d);

    /*
     * NOVO TAPETE
     *
     * Agora o tapete é mais discreto e ocupa
     * somente parte do corredor, sem parecer
     * uma segunda mesa no meio do ambiente.
     */

    this.rect(g, 368, 381, 64, 111, 0x5c493b, 0.14);
    this.rect(g, 363, 376, 74, 111, 0x496755);
    this.rect(g, 369, 382, 62, 99, 0x8ca692);
    this.rect(g, 375, 388, 50, 87, 0xa8b7a1, 0.65);

    // Linhas suaves do tapete.
    for (let y = 398; y < 469; y += 18) {
      this.rect(g, 381, y, 38, 3, 0xe1d3b4, 0.26);
    }

    // Porta de saída.
    this.rect(g, 351, 501, 98, 43, 0x584235);
    this.rect(g, 359, 503, 82, 34, 0x9a7859);
    this.rect(g, 369, 507, 62, 26, 0xd4b994);
    this.rect(g, 372, 536, 56, 10, 0xe6d0ac);

    this.label(400, 562, "E / ESC  •  SAIR", 13, "#f5ebd9");

    this.interact(400, 522, "exit", 58);
  }

  // ==========================================
  // ESTANTES — PRESERVADAS
  // ==========================================

  libraryShelf(g, x, y, w = 118, h = 148) {
    const colors = [
      0x6d91a2, 0xc29a67, 0x9e7374, 0x6c9878, 0xa18bb3, 0xd0b377, 0x5d7f9e,
      0x8e6953,
    ];

    this.rect(g, x + 5, y + 8, w, h, 0x342920, 0.22);
    this.rect(g, x, y, w, h, 0x574034);
    this.rect(g, x + 6, y + 6, w - 12, h - 12, 0x926a49);

    for (let row = 0; row < 3; row++) {
      const sy = y + 9 + row * 36;

      this.rect(g, x + 10, sy, w - 20, 34, 0x644936);

      for (let px = x + 14, i = 0; px + 9 < x + w - 13; i++) {
        const bw = [8, 10, 7, 11][(i + row) % 4];
        const bh = [27, 30, 24, 28][(i + row * 2) % 4];
        const by = sy + 31 - bh;
        const color = colors[(i + row * 3) % colors.length];

        this.rect(g, px, by, bw, bh, color);
        this.rect(g, px + 2, by + 4, 2, bh - 9, 0xffffff, 0.14);
        this.rect(g, px, by + 5, bw, 2, 0xffffff, 0.13);

        px += bw + 3;
      }

      this.rect(g, x + 8, sy + 33, w - 16, 6, 0x4a3529);
    }

    this.rect(g, x + 4, y + h - 8, w - 8, 8, 0x483328);
    this.rect(g, x + 7, y + 4, w - 14, 3, 0xc39a6b, 0.6);
  }

  // ==========================================
  // MESAS DE LEITURA — REFINADAS
  // ==========================================

  libraryReadingDesk(g, x, y) {
    // Sombra.
    this.rect(g, x + 5, y + 9, 126, 55, 0x403128, 0.17);

    // Cadeira.
    this.rect(g, x + 44, y + 49, 40, 29, 0x513c30);
    this.rect(g, x + 49, y + 53, 30, 21, 0x7e614a);

    // Mesa.
    this.rect(g, x, y, 126, 48, 0x845b40);
    this.rect(g, x + 5, y + 4, 116, 38, 0xb6895e);
    this.rect(g, x + 9, y + 6, 108, 4, 0xd7aa7c);

    this.rect(g, x + 9, y + 44, 10, 20, 0x634a38);
    this.rect(g, x + 108, y + 44, 10, 20, 0x634a38);

    // Livro aberto.
    this.rect(g, x + 22, y + 18, 42, 20, 0x765d4b);
    this.rect(g, x + 25, y + 19, 17, 17, 0xf3e8ce);
    this.rect(g, x + 44, y + 19, 17, 17, 0xece0c3);
    this.rect(g, x + 42, y + 19, 2, 17, 0x9c8572);
    this.rect(g, x + 28, y + 25, 11, 2, 0xa6a39b);
    this.rect(g, x + 47, y + 25, 11, 2, 0xa6a39b);

    // Luminária.
    this.rect(g, x + 90, y + 28, 6, 9, 0x705a42);
    this.rect(g, x + 92, y + 14, 3, 16, 0x796447);
    this.rect(g, x + 79, y + 12, 26, 11, 0x386b53);
    this.rect(g, x + 84, y + 21, 17, 4, 0xf5dda2);
  }

  // ==========================================
  // BALCÃO — REFINADO
  // ==========================================

  libraryReception(g, x, y) {
    this.rect(g, x + 8, y + 11, 228, 66, 0x30251d, 0.19);
    this.rect(g, x, y, 228, 65, 0x68503d);
    this.rect(g, x - 5, y - 6, 238, 22, 0xa47c58);
    this.rect(g, x + 3, y - 3, 222, 5, 0xe0b68a);

    // Molduras frontais.
    for (let i = 0; i < 3; i++) {
      this.rect(g, x + 13 + i * 73, y + 24, 60, 29, 0x815f48);

      this.rect(g, x + 18 + i * 73, y + 29, 50, 19, 0x997151);
    }

    // Computador.
    this.rect(g, x + 137, y - 47, 65, 44, 0x243f48);
    this.rect(g, x + 142, y - 42, 55, 31, 0x74b3b7);
    this.rect(g, x + 149, y - 36, 31, 3, 0xd9efdb);
    this.rect(g, x + 149, y - 28, 39, 3, 0x427e85);
    this.rect(g, x + 160, y - 3, 14, 9, 0x405a61);

    // Pilha de livros.
    for (let i = 0; i < 3; i++) {
      this.rect(
        g,
        x + 24 + i * 3,
        y - 11 - i * 6,
        47 - i * 5,
        6,
        [0x6d93a4, 0xc5a16e, 0x9a776e][i],
      );
    }

    // Pequena placa de atendimento no balcão.
    this.rect(g, x + 76, y + 27, 76, 24, 0x304f44);
    this.rect(g, x + 81, y + 31, 66, 16, 0x4e7964);
  }

  // ==========================================
  // BIBLIOTECA 1.6.1 — ORGANIZAÇÃO FINAL
  // ==========================================

  drawLibrary(g) {
    /*
     * ALTERAÇÕES
     *
     * - Estantes continuam nos cantos.
     * - Bibliotecária desenhada antes do balcão.
     * - Balcão cobre corretamente o corpo dela.
     * - Mesas ficam simétricas nas laterais.
     * - Sem texto "ATENDIMENTO" no meio da sala.
     * - Centro livre para personagem e HUD.
     */

    // Estantes.
    this.libraryShelf(g, 112, 185, 114, 139);
    this.libraryShelf(g, 114, 347, 112, 121);

    this.libraryShelf(g, 574, 185, 112, 139);
    this.libraryShelf(g, 575, 347, 110, 121);

    // Placas discretas das seções.
    this.rect(g, 128, 331, 84, 13, 0x335c50);
    this.rect(g, 584, 331, 90, 13, 0x335c50);

    // Painel do setor de empréstimos.
    this.rect(g, 307, 183, 186, 37, 0x426858);
    this.rect(g, 312, 188, 176, 27, 0x719884);

    this.label(400, 201, "EMPRÉSTIMOS E DEVOLUÇÕES", 10, "#fff7e6");

    // Bibliotecária primeiro.
    // O balcão será desenhado depois,
    // cobrindo naturalmente sua parte inferior.
    this.npc(g, 402, 274, 0x659780, 0x543b32);

    // Balcão à frente da bibliotecária.
    this.libraryReception(g, 288, 270);

    // Placa na frente do balcão.
    this.label(402, 312, "INFORMAÇÕES", 9, "#f7f0dc");

    // Mesas afastadas do corredor central.
    this.libraryReadingDesk(g, 238, 392);
    this.libraryReadingDesk(g, 436, 392);

    // Plantas decorativas.
    this.rect(g, 241, 302, 23, 19, 0x96714e);
    this.rect(g, 246, 307, 13, 11, 0xc09267);
    this.rect(g, 250, 280, 4, 25, 0x43764e);
    this.rect(g, 240, 279, 20, 15, 0x4b955e);
    this.rect(g, 254, 272, 18, 18, 0x65ac70);

    this.rect(g, 543, 301, 23, 19, 0x96714e);
    this.rect(g, 548, 306, 13, 11, 0xc09267);
    this.rect(g, 552, 280, 4, 25, 0x43764e);
    this.rect(g, 540, 279, 20, 15, 0x4b955e);
    this.rect(g, 554, 272, 18, 18, 0x65ac70);

    // Pequenos detalhes no piso, fora do corredor.
    this.rect(g, 251, 483, 85, 3, 0x704d3d, 0.1);
    this.rect(g, 462, 483, 85, 3, 0x704d3d, 0.1);

    /*
     * Mantemos esta interação exatamente como
     * no arquivo anterior.
     *
     * Não muda a missão nem os diálogos.
     */
    this.interact(440, 326, "expansionInfo", 104, "library");
  }

  // ==========================================
  // CENTRO DE OPORTUNIDADES — INTERIOR 2.0
  // RECEPÇÃO, EMPREGABILIDADE E CARREIRAS
  // ==========================================

  drawJobs(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    const C = {
      navy: 0x263e4a,
      dark: 0x345563,
      blue: 0x527d91,
      lightBlue: 0x85b5c2,
      teal: 0x528c81,
      green: 0x79b39a,
      cream: 0xe9e4d5,
      white: 0xf5f5e9,
      wood: 0x96765a,
      woodLight: 0xbc9470,
      gold: 0xe9c987,
    };

    // ==========================================
    // 1. LETREIRO INSTITUCIONAL
    // ==========================================

    // Placa principal.
    r(276, 151, 248, 28, C.navy);
    r(281, 155, 238, 20, C.blue);

    // Acabamento.
    r(286, 156, 228, 2, C.lightBlue);
    r(289, 162, 5, 6, C.gold);
    r(506, 162, 5, 6, C.gold);

    this.label(400, 165, "CENTRO DE OPORTUNIDADES", 10, "#f5fff8");

    // ==========================================
    // 2. MURAL DE VAGAS E CURSOS
    // ==========================================

    // Estrutura do mural.
    r(122, 187, 158, 151, 0x7a674f);
    r(128, 193, 146, 139, 0xc6ad83);
    r(134, 199, 134, 127, 0xe0ccaa);

    // Cabeçalho.
    r(142, 205, 118, 21, C.navy);
    r(146, 209, 110, 13, C.blue);

    this.label(201, 216, "VAGAS E CURSOS", 8, "#ffffff");

    // Avisos.
    const notes = [
      { x: 142, y: 236, color: 0xd8ecdf },
      { x: 205, y: 236, color: 0xf4dfb1 },
      { x: 142, y: 279, color: 0xe0d8ed },
      { x: 205, y: 279, color: 0xf0cfbc },
    ];

    for (const note of notes) {
      r(note.x, note.y, 54, 35, note.color);

      // Linhas de texto simuladas.
      r(note.x + 6, note.y + 8, 37, 3, C.blue, 0.75);
      r(note.x + 6, note.y + 15, 31, 2, C.dark, 0.55);
      r(note.x + 6, note.y + 21, 39, 2, C.dark, 0.55);

      // Fixação.
      r(note.x + 25, note.y + 3, 4, 4, C.gold);
    }

    // ==========================================
    // 3. PAINEL DE ORIENTAÇÃO
    // ==========================================

    // Painel de informações acima da recepção.
    r(314, 191, 172, 64, C.navy);
    r(320, 197, 160, 52, 0x315e68);

    // Marcadores.
    for (let i = 0; i < 3; i++) {
      const py = 205 + i * 13;

      r(328, py, 8, 8, i === 0 ? C.green : C.gold);

      r(344, py + 2, 111 - i * 18, 3, C.white, 0.75);
    }

    // ==========================================
    // 4. RECEPÇÃO PRINCIPAL
    // ==========================================

    // Atendente atrás do balcão.
    this.npc(g, 400, 286, 0x628db4);

    // Mesa principal.
    r(303, 309, 194, 76, 0x715440);
    r(297, 299, 206, 20, C.woodLight);
    r(302, 303, 196, 5, 0xd6b18a);

    // Painéis frontais.
    for (let i = 0; i < 3; i++) {
      const px = 315 + i * 57;

      r(px, 327, 48, 43, 0x805f47);
      r(px + 5, 332, 38, 33, 0x9c7859);
    }

    // Placa frontal de atendimento.
    r(355, 343, 90, 23, C.navy);
    r(359, 347, 82, 15, C.blue);

    this.label(400, 354, "ATENDIMENTO", 8, "#f7fff8");

    // ==========================================
    // 5. COMPUTADOR DA RECEPÇÃO
    // ==========================================

    // Monitor.
    r(440, 263, 54, 40, C.navy);
    r(445, 268, 44, 30, 0x79c3d2);

    // Interface.
    r(450, 274, 29, 3, C.white);
    r(450, 282, 22, 2, C.blue);
    r(450, 289, 33, 2, C.teal);

    // Suporte.
    r(463, 301, 8, 9, C.dark);

    // Papéis sobre a mesa.
    r(319, 294, 43, 6, 0xf0e8d6);
    r(324, 288, 35, 6, C.lightBlue);

    // Identificação da atendente.
    this.label(398, 270, "ATENDENTE", 10, "#fff9e9");

    // ==========================================
    // 6. TERMINAL DE CONSULTA
    // ==========================================

    // Base.
    r(563, 297, 91, 64, C.navy);
    r(569, 303, 79, 51, C.blue);

    // Tela do terminal.
    r(578, 310, 62, 32, 0x25495a);
    r(582, 314, 54, 24, 0x80c6d3);

    // Opções.
    for (let i = 0; i < 3; i++) {
      r(588, 319 + i * 6, 35 - i * 5, 2, C.dark);
    }

    // Suporte.
    r(600, 361, 15, 28, C.dark);
    r(586, 388, 43, 7, C.navy);

    this.label(608, 409, "CONSULTA", 9, "#f7fff8");

    // ==========================================
    // 7. ÁREA DE ESPERA
    // ==========================================

    const waitingChair = (x, y) => {
      // Encosto.
      r(x, y, 54, 30, C.dark);
      r(x + 5, y + 4, 44, 22, C.blue);

      // Assento.
      r(x - 4, y + 25, 62, 15, C.navy);
      r(x + 2, y + 28, 50, 8, C.lightBlue);

      // Pernas.
      r(x + 3, y + 40, 6, 12, C.navy);
      r(x + 45, y + 40, 6, 12, C.navy);
    };

    waitingChair(168, 375);
    waitingChair(239, 375);

    // Plaquinha da área de espera.
    r(169, 442, 128, 20, C.navy);
    r(173, 446, 120, 12, C.blue);

    this.label(233, 452, "ÁREA DE ESPERA", 9, "#f8fff9");

    // ==========================================
    // 8. CORREDOR CENTRAL
    // ==========================================

    // Tapete discreto.
    r(369, 393, 62, 96, 0x729f97, 0.18);
    r(375, 398, 50, 84, 0xa6c7b3, 0.36);

    // Acabamento.
    for (let py = 410; py < 474; py += 17) {
      r(389, py, 22, 2, C.white, 0.18);
    }

    // ==========================================
    // 9. PLANTAS DECORATIVAS
    // ==========================================

    this.plant(g, 132, 464);
    this.plant(g, 665, 464);

    // ==========================================
    // 10. INTERAÇÃO ORIGINAL
    // ==========================================

    this.interact(400, 325, "attendant", 98);
  }

  // ==========================================
  // POLO TECNOLÓGICO — INTERIOR 4.0
  // MAIS LIMPO, ORGANIZADO E PREMIUM
  // ==========================================

  drawTech(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    const C = {
      navy: 0x173241,
      dark: 0x1f3f4e,
      panel: 0x2d5b6c,
      steel: 0x6e95a4,
      light: 0xa9c8d0,
      cyan: 0x79ddd3,
      blue: 0x76b8d7,
      green: 0x8fd7aa,
      amber: 0xf1c77f,
      white: 0xecfbf7,
      shadow: 0x102733,
    };

    // ==========================================
    // 1. LETREIRO SUPERIOR
    // ==========================================

    r(283, 148, 234, 27, C.navy);
    r(288, 152, 224, 18, C.panel);
    r(293, 154, 214, 2, C.cyan, 0.8);

    r(297, 159, 5, 5, C.cyan);
    r(498, 159, 5, 5, C.cyan);

    this.label(400, 161, "CENTRO DE INOVAÇÃO", 11, "#effffb");

    // ==========================================
    // 2. PAINEL PRINCIPAL DE MONITORAMENTO
    // ==========================================

    // Sombra
    r(232, 190, 336, 81, C.shadow, 0.22);

    // Moldura
    r(228, 185, 336, 81, C.navy);
    r(234, 191, 324, 69, C.dark);
    r(240, 197, 312, 57, 0x16384a);

    // Divisão central
    r(397, 198, 3, 55, C.steel);

    // Lado esquerdo: código / dados
    r(249, 205, 131, 4, C.cyan);
    r(249, 215, 90, 2, C.light);
    r(249, 223, 118, 2, C.green);
    r(249, 231, 146, 2, C.blue);
    r(249, 239, 102, 2, C.amber);

    for (let i = 0; i < 5; i++) {
      r(245, 206 + i * 8, 2, 2, 0x5e8593);
    }

    // Lado direito: gráfico
    r(423, 236, 112, 2, C.light);

    const bars = [
      { x: 430, h: 20, c: C.cyan },
      { x: 451, h: 31, c: C.blue },
      { x: 472, h: 25, c: C.green },
      { x: 493, h: 38, c: C.cyan },
      { x: 514, h: 29, c: C.blue },
    ];

    for (const bar of bars) {
      r(bar.x, 236 - bar.h, 14, bar.h, bar.c);
      r(bar.x + 2, 238 - bar.h, 3, bar.h - 4, 0xffffff, 0.14);
    }

    // Detalhes luminosos do painel
    for (let i = 0; i < 4; i++) {
      r(520 + i * 8, 202, 4, 4, i % 2 === 0 ? C.cyan : C.green);
    }

    // ==========================================
    // 3. PAINÉIS LATERAIS DE CIRCUITO
    // ==========================================

    const sidePanel = (x, y) => {
      r(x, y, 56, 92, C.navy);
      r(x + 5, y + 5, 46, 82, C.panel);

      for (let i = 0; i < 3; i++) {
        const py = y + 18 + i * 21;

        r(x + 10, py, 18, 2, C.green);
        r(x + 28, py, 2, 10, C.green);
        r(x + 28, py + 8, 14, 2, C.green);

        r(x + 9, py - 2, 5, 5, C.cyan);
        r(x + 38, py + 6, 4, 4, C.amber);
      }

      r(x + 17, y + 38, 18, 18, C.dark);
      r(x + 21, y + 42, 10, 10, C.blue);
    };

    sidePanel(108, 208);
    sidePanel(636, 208);

    // ==========================================
    // 4. RACKS DE SERVIDOR
    // ==========================================

    const serverRack = (x, y) => {
      r(x, y, 46, 103, C.navy);
      r(x + 5, y + 5, 36, 93, C.dark);

      for (let i = 0; i < 5; i++) {
        const sy = y + 11 + i * 16;

        r(x + 9, sy, 28, 11, 0x18303d);

        for (let j = 0; j < 4; j++) {
          r(x + 12 + j * 4, sy + 4, 2, 2, 0x6f98a7);
        }

        r(x + 31, sy + 3, 4, 4, i === 2 ? C.amber : C.green);
      }
    };

    serverRack(108, 343);
    serverRack(636, 343);

    // ==========================================
    // 5. ESTAÇÕES DE DESENVOLVIMENTO
    // ==========================================

    const devStation = (x, title) => {
      // mesa
      r(x - 2, 300, 164, 17, C.dark);
      r(x + 2, 293, 156, 14, C.steel);
      r(x + 7, 295, 146, 3, C.light);
      r(x + 8, 314, 144, 2, C.cyan, 0.8);

      // pernas
      r(x + 7, 317, 10, 39, C.navy);
      r(x + 143, 317, 10, 39, C.navy);

      // monitor principal
      r(x + 43, 247, 68, 46, C.navy);
      r(x + 47, 251, 60, 36, 0x25536a);

      r(x + 50, 255, 22, 3, C.cyan);
      r(x + 50, 262, 33, 2, C.light);
      r(x + 57, 269, 25, 2, C.amber);
      r(x + 54, 276, 36, 2, C.green);

      // suporte
      r(x + 73, 292, 7, 7, C.navy);
      r(x + 64, 297, 25, 4, C.shadow);

      // monitor secundário
      r(x + 117, 257, 32, 34, C.navy);
      r(x + 121, 261, 24, 25, 0x356f86);

      r(x + 125, 266, 14, 2, C.cyan);
      r(x + 125, 272, 10, 2, C.amber);
      r(x + 125, 278, 16, 2, C.green);

      // teclado
      r(x + 43, 321, 70, 12, C.navy);
      r(x + 47, 324, 62, 6, C.steel);

      for (let i = 0; i < 8; i++) {
        r(x + 50 + i * 7, 326, 4, 2, C.light);
      }

      // mouse
      r(x + 123, 321, 18, 12, C.shadow);
      r(x + 129, 323, 6, 7, C.light);

      // gabinete
      r(x + 13, 321, 28, 48, C.navy);
      r(x + 17, 325, 20, 40, C.panel);

      r(x + 22, 334, 10, 10, C.cyan);
      r(x + 25, 337, 4, 4, C.navy);

      r(x + 22, 350, 10, 10, C.green);
      r(x + 25, 353, 4, 4, C.navy);

      // cadeira
      r(x + 61, 365, 34, 25, C.navy);
      r(x + 66, 369, 24, 17, 0x507c8d);

      r(x + 57, 389, 42, 10, C.dark);
      r(x + 62, 391, 32, 6, C.steel);

      r(x + 76, 399, 5, 10, C.navy);
      r(x + 61, 407, 35, 4, C.shadow);

      // plaquinha
      r(x + 32, 422, 96, 19, C.navy);
      r(x + 36, 426, 88, 11, C.panel);
      this.label(x + 80, 432, title, 9, "#eafef9");
    };

    devStation(184, "DEV 01");
    devStation(454, "DEV 02");

    // ==========================================
    // 6. ELEMENTO CENTRAL LIMPO
    // ==========================================

    // base
    r(365, 327, 70, 122, C.steel, 0.18);

    // colunas luminosas
    r(372, 321, 4, 112, C.cyan, 0.35);
    r(424, 321, 4, 112, C.cyan, 0.35);

    // núcleo central
    r(383, 381, 34, 34, C.panel);
    r(389, 387, 22, 22, C.blue, 0.35);
    r(395, 393, 10, 10, C.cyan, 0.45);

    // linhas suaves
    r(389, 366, 22, 2, C.light, 0.25);
    r(389, 428, 22, 2, C.light, 0.25);

    // ==========================================
    // 7. PLANTAS DECORATIVAS
    // ==========================================

    this.plant(g, 145, 459);
    this.plant(g, 655, 459);

    // ==========================================
    // 8. RODAPÉ / IDENTIDADE
    // ==========================================

    r(305, 456, 190, 25, C.navy);
    r(311, 461, 178, 15, C.panel);
    r(317, 462, 166, 2, C.cyan, 0.7);

    this.label(400, 468, "LABORATÓRIO DIGITAL", 11, "#ecfffa");

    // ==========================================
    // 9. INTERAÇÕES ORIGINAIS
    // ==========================================

    this.interact(264, 320, "computer", 82);
    this.interact(535, 320, "computer", 82);
  }

  // ==========================================
  // UNIVERSIDADE AURORA — INTERIOR 2.0
  // ==========================================

  drawUniversity(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    // ------------------------------------------
    // 1. PAINEL ACADÊMICO NA PAREDE
    // ------------------------------------------

    // Moldura do quadro.
    r(218, 174, 364, 83, 0x49695d);
    r(225, 181, 350, 69, 0x285648);
    r(232, 188, 336, 55, 0x316c56);

    // Cabeçalho.
    r(244, 196, 120, 5, 0xcce9c6);
    r(244, 207, 210, 4, 0x9dcab3);
    r(244, 217, 172, 4, 0x9dcab3);
    r(244, 227, 198, 4, 0x9dcab3);

    // ==========================================
    // PAINEL DE OPORTUNIDADES — PREMIUM
    // ==========================================

    // Área de fundo do gráfico.
    r(466, 184, 101, 57, 0x214d44);
    r(470, 188, 93, 49, 0x2d6456);

    // Linhas de referência do gráfico.
    for (let i = 0; i < 3; i++) {
      r(476, 199 + i * 13, 81, 1, 0x9fd4ba, 0.22);
    }

    // Barras com sombra e iluminação.
    const bars = [
      { x: 480, y: 210, h: 23, color: 0x72bfa5 },
      { x: 500, y: 201, h: 32, color: 0x8dd4ae },
      { x: 520, y: 216, h: 17, color: 0xd5e6a0 },
      { x: 540, y: 193, h: 40, color: 0x64c5a4 },
    ];

    for (const bar of bars) {
      // Sombra.
      r(bar.x + 3, bar.y + 3, 13, bar.h, 0x173f37, 0.45);

      // Barra principal.
      r(bar.x, bar.y, 13, bar.h, bar.color);

      // Reflexo.
      r(bar.x + 2, bar.y + 3, 3, bar.h - 6, 0xffffff, 0.16);
    }

    // Linha inferior do gráfico.
    r(476, 234, 81, 2, 0xb7dfc3);

    // ==========================================
    // PLACA DE ORIENTAÇÃO ACADÊMICA
    // ==========================================

    // Sombra da placa.
    r(302, 153, 200, 27, 0x1b4037, 0.28);

    // Moldura externa.
    r(298, 147, 204, 26, 0x24483d);

    // Fundo principal.
    r(302, 151, 196, 18, 0x477b67);

    // Faixa de iluminação superior.
    r(306, 153, 188, 2, 0xa8dbb1);

    // Detalhes laterais.
    r(305, 157, 3, 9, 0xd8c28a);
    r(492, 157, 3, 9, 0xd8c28a);

    this.label(400, 162, "ORIENTAÇÃO ACADÊMICA", 10, "#f7f3df");

    // ------------------------------------------
    // 2. ESTANTE DE CURSOS — LADO ESQUERDO
    // ------------------------------------------

    r(116, 194, 82, 146, 0x5d493c);
    r(122, 200, 70, 133, 0x947255);

    const books = [0x729eaf, 0xc8a46f, 0x9e7d9c, 0x78a987, 0xd4b883];

    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 5; i++) {
        const bx = 128 + i * 12;
        const by = 207 + row * 38;

        r(bx, by, 9, 25, books[(i + row) % books.length]);

        r(bx + 2, by + 4, 4, 2, 0xffffff, 0.3);
      }

      r(123, 234 + row * 38, 68, 5, 0x574032);
    }

    // ------------------------------------------
    // 3. MURAL DE VAGAS E CURSOS — DIREITA
    // ------------------------------------------

    r(601, 187, 91, 129, 0x8a7155);
    r(607, 193, 79, 117, 0xc7a981);

    const notes = [
      [613, 202, 0xf3dfaa],
      [650, 202, 0xb4d8c6],
      [615, 247, 0xd9c7e9],
      [650, 248, 0xf0c2a4],
    ];

    for (const [x, y, color] of notes) {
      r(x, y, 30, 34, color);
      r(x + 5, y + 8, 19, 2, 0x718a86);
      r(x + 5, y + 15, 16, 2, 0x718a86);
      r(x + 5, y + 22, 21, 2, 0x718a86);
    }

    // ------------------------------------------
    // 4. ORIENTADORA ATRÁS DO BALCÃO
    // ------------------------------------------

    // Personagem primeiro, balcão na frente.
    this.npc(g, 403, 301, 0x976aba);

    // Mesa de atendimento.
    r(296, 302, 214, 78, 0x694e3e);
    r(290, 294, 226, 20, 0xa47c5c);
    r(302, 299, 202, 5, 0xd0a17a);

    for (let i = 0; i < 3; i++) {
      r(315 + i * 62, 322, 48, 39, 0x835f49);
      r(321 + i * 62, 328, 36, 27, 0x9a7355);
    }

    r(360, 334, 88, 18, 0x355a4c);
    r(365, 338, 78, 10, 0x4f7f69);

    this.label(404, 347, "ATENDIMENTO", 8, "#f7f3df");

    // Monitor e suporte do atendimento.
    r(444, 258, 49, 38, 0x2b4049);
    r(449, 263, 39, 25, 0x80c5cc);
    r(454, 269, 23, 3, 0xd9f3e7);
    r(454, 278, 28, 3, 0x478b90);
    r(465, 294, 7, 9, 0x45616a);

    // Livros e documentos da orientadora.
    r(320, 291, 46, 5, 0x638da0);
    r(325, 285, 39, 6, 0xd8b67d);
    r(328, 279, 33, 6, 0x926d82);

    // Texto acima da orientadora,
    // afastado do balcão.
    this.label(402, 268, "ORIENTADORA", 11, "#fff7e8");

    // ------------------------------------------
    // 5. ESTAÇÕES DE ESTUDO NAS LATERAIS
    // ------------------------------------------

    const studyDesk = (x, y) => {
      // Sombra.
      r(x + 6, y + 8, 127, 57, 0x45382f, 0.17);

      // Cadeira atrás da mesa.
      r(x + 48, y + 50, 39, 23, 0x3d5b69);
      r(x + 53, y + 54, 29, 16, 0x6e98aa);

      // Mesa.
      r(x, y, 127, 48, 0x805f48);
      r(x + 5, y + 4, 117, 38, 0xb48a65);
      r(x + 10, y + 6, 107, 4, 0xe0b48b);

      // Caderno.
      r(x + 21, y + 18, 42, 20, 0x6e7883);
      r(x + 24, y + 20, 36, 16, 0xf4ead5);
      r(x + 41, y + 20, 2, 16, 0x9ca9aa);

      // Luminária.
      r(x + 90, y + 24, 5, 13, 0x656457);
      r(x + 80, y + 16, 25, 12, 0x517d69);
      r(x + 84, y + 25, 17, 3, 0xf7dca5);
    };

    studyDesk(168, 397);
    studyDesk(505, 397);

    this.label(232, 386, "PLANO DE ESTUDOS", 8, "#f3f1e4");
    this.label(568, 386, "MATERIAIS", 8, "#f3f1e4");

    r(190, 360, 84, 18, 0x6b8b86);
    r(194, 364, 76, 10, 0xc9ddd7);

    r(527, 360, 84, 18, 0x6b8b86);
    r(531, 364, 76, 10, 0xc9ddd7);

    // ------------------------------------------
    // 6. TAPETE CENTRAL
    // ------------------------------------------

    // Corredor até a orientadora.
    r(356, 384, 88, 112, 0x6f8678, 0.18);
    r(364, 390, 72, 100, 0x97ad9b, 0.48);
    r(372, 397, 56, 86, 0xc7d4c1, 0.38);

    for (let y = 405; y < 474; y += 16) {
      r(384, y, 32, 2, 0xffffff, 0.12);
    }

    // ------------------------------------------
    // 7. PLANTAS DECORATIVAS
    // ------------------------------------------

    this.plant(g, 135, 459);
    this.plant(g, 665, 459);

    // ------------------------------------------
    // 8. INTERAÇÃO ORIGINAL
    // ------------------------------------------

    this.interact(400, 326, "expansionInfo", 105, "university");
  }

 
  // ==========================================
  // TECHNOVA — INTERIOR 4.0
  // ESCRITÓRIO CORPORATIVO DE SOFTWARE
  // ==========================================

  drawCompany(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    const C = {
      navy: 0x203744,
      dark: 0x304d5c,
      panel: 0x456c7c,
      steel: 0x7194a2,
      silver: 0xb8cdd0,
      cyan: 0x83d7d2,
      blue: 0x8ac6db,
      green: 0x86c8a8,
      gold: 0xe5c58c,
      white: 0xf3faf4,
      wood: 0x917d6a,
      woodLight: 0xc9b49b
    };

    // ==========================================
    // 1. IDENTIDADE CORPORATIVA
    // ==========================================

    r(317, 174, 166, 28, C.navy);
    r(322, 179, 156, 18, C.panel);

    r(327, 181, 146, 2, C.cyan, 0.65);

    this.label(
      400,
      190,
      "TECHNOVA",
      12,
      "#f5fffb"
    );

    // ==========================================
    // 2. PAINEL DE GESTÃO DE PROJETOS
    // ==========================================

    // Painel mais compacto.
    r(312, 211, 176, 44, C.navy);
    r(318, 217, 164, 32, 0x345d6b);

    // Três projetos em andamento.
    const projects = [
      { y: 222, w: 67, c: C.green },
      { y: 231, w: 48, c: C.cyan },
      { y: 240, w: 31, c: C.gold }
    ];

    for (const p of projects) {
      r(328, p.y, 8, 5, p.c);
      r(343, p.y + 1, p.w, 3, C.white, 0.7);
    }

    // Indicadores do projeto.
    for (let i = 0; i < 3; i++) {
      r(
        440 + i * 11,
        225,
        7,
        15,
        i === 2 ? C.gold : C.green
      );
    }

    // ==========================================
    // 3. QUADROS CORPORATIVOS LATERAIS
    // ==========================================

    const wallBoard = (x, y, accent) => {
      // Moldura.
      r(x, y, 95, 50, C.navy);
      r(x + 5, y + 5, 85, 40, 0xe3eae4);

      // Cabeçalho.
      r(x + 10, y + 10, 50, 5, accent);

      // Informações.
      r(x + 10, y + 21, 65, 3, C.steel);
      r(x + 10, y + 29, 49, 3, C.steel);
      r(x + 10, y + 37, 57, 3, C.steel);

      // Status.
      r(x + 74, y + 11, 7, 7, C.green);
    };

    wallBoard(124, 209, C.cyan);
    wallBoard(581, 209, C.green);

    // ==========================================
    // 4. ESTAÇÕES DE DESENVOLVIMENTO
    // ==========================================

    const workstation = (x, name) => {
      const center = x + 74;

      // ----------------------------------------
      // MONITOR PRINCIPAL
      // ----------------------------------------

      r(x + 37, 287, 73, 47, C.navy);
      r(x + 42, 292, 63, 37, 0x28576b);

      // Interface do editor.
      r(x + 46, 296, 55, 5, 0x36778a);

      r(x + 49, 306, 23, 3, C.cyan);
      r(x + 56, 313, 34, 2, C.blue);
      r(x + 52, 320, 26, 2, C.gold);
      r(x + 49, 326, 41, 2, C.green);

      // Suporte.
      r(x + 70, 334, 7, 8, C.dark);
      r(x + 60, 340, 27, 4, C.navy);

      // ----------------------------------------
      // SEGUNDO MONITOR COMPACTO
      // ----------------------------------------

      r(x + 116, 300, 27, 31, C.navy);
      r(x + 120, 304, 19, 23, 0x40798c);

      r(x + 123, 309, 13, 2, C.cyan);
      r(x + 123, 316, 10, 2, C.green);
      r(x + 123, 322, 12, 2, C.gold);

      // ----------------------------------------
      // BANCADA CORPORATIVA
      // ----------------------------------------

      r(x - 4, 351, 162, 15, C.navy);
      r(x, 345, 154, 12, C.steel);
      r(x + 5, 348, 144, 3, C.silver);

      // Pés.
      r(x + 8, 366, 9, 32, C.dark);
      r(x + 137, 366, 9, 32, C.dark);

      // ----------------------------------------
      // TECLADO E MOUSE
      // ----------------------------------------

      r(x + 41, 369, 68, 12, C.navy);
      r(x + 45, 372, 60, 6, C.steel);

      for (let i = 0; i < 8; i++) {
        r(x + 48 + i * 7, 374, 4, 2, C.white);
      }

      r(x + 119, 369, 15, 12, C.dark);
      r(x + 124, 372, 4, 6, C.cyan);

      // ----------------------------------------
      // GABINETE DISCRETO
      // ----------------------------------------

      r(x + 12, 383, 25, 42, C.navy);
      r(x + 16, 387, 17, 34, C.panel);

      r(x + 21, 393, 7, 7, C.cyan);
      r(x + 23, 395, 3, 3, C.dark);

      r(x + 21, 409, 7, 5, C.green);

      // ----------------------------------------
      // CADEIRA ERGONÔMICA
      // ----------------------------------------

      r(center - 18, 396, 36, 30, C.navy);
      r(center - 13, 400, 26, 22, C.panel);

      r(center - 21, 424, 42, 11, C.dark);
      r(center - 16, 426, 32, 6, C.steel);

      // Base.
      r(center - 3, 435, 6, 10, C.navy);
      r(center - 17, 443, 34, 4, C.navy);

      // ----------------------------------------
      // IDENTIFICAÇÃO DA ESTAÇÃO
      // ----------------------------------------

      r(center - 42, 462, 84, 19, C.navy);
      r(center - 38, 466, 76, 11, C.panel);

      this.label(
        center,
        471,
        name,
        9,
        "#f3fff9"
      );
    };

    workstation(143, "DESENV. 01");
    workstation(503, "DESENV. 02");

    // ==========================================
    // 5. RECEPÇÃO CORPORATIVA
    // ==========================================

    // Recrutador atrás do balcão.
    this.npc(g, 400, 326, 0x4f9b90);

    this.label(
      400,
      259,
      "RECRUTADOR",
      10,
      "#f4fff9"
    );

    // ----------------------------------------
    // BALCÃO PRINCIPAL
    // ----------------------------------------

    // Estrutura.
    r(326, 340, 148, 43, C.navy);

    // Tampo.
    r(321, 331, 158, 15, C.woodLight);
    r(326, 334, 148, 4, 0xe6d5bd);

    // Frente do balcão.
    r(336, 353, 128, 23, C.dark);
    r(341, 358, 118, 13, C.panel);

    // Identidade frontal.
    r(369, 359, 62, 11, C.navy);

    this.label(
      400,
      365,
      "TECHNOVA",
      8,
      "#effff9"
    );

    // ----------------------------------------
    // OBJETOS SOBRE O BALCÃO
    // ----------------------------------------

    // Documentos.
    r(334, 326, 31, 5, C.white);
    r(339, 322, 24, 4, C.blue);

    // Tablet.
    r(441, 321, 27, 10, C.dark);
    r(445, 324, 19, 4, C.cyan);

    // ==========================================
    // 6. ÁREA DE ESPERA
    // ==========================================

    // Assentos de espera compactos,
    // posicionados nas laterais inferiores.

    const waitingSeat = (x, y) => {
      r(x, y, 53, 29, C.navy);
      r(x + 5, y + 4, 43, 21, C.panel);

      r(x - 3, y + 25, 59, 12, C.dark);
      r(x + 3, y + 28, 47, 6, C.steel);

      r(x + 5, y + 37, 6, 10, C.navy);
      r(x + 42, y + 37, 6, 10, C.navy);
    };

    // Mantém os assentos fora do corredor.
    waitingSeat(292, 420);
    waitingSeat(455, 420);

    // ==========================================
    // 7. ILUMINAÇÃO E ACABAMENTOS
    // ==========================================

    // Luminárias discretas.
    for (const lx of [273, 527]) {
      r(lx - 8, 183, 16, 6, C.navy);
      r(lx - 5, 189, 10, 3, C.cyan, 0.55);
    }

    // Pequenos detalhes no piso.
    r(185, 487, 82, 2, C.cyan, 0.25);
    r(533, 487, 82, 2, C.cyan, 0.25);

    // ==========================================
    // 8. CORREDOR CENTRAL LIVRE
    // ==========================================

    // Tapete discreto, sem letreiros.
    r(374, 401, 52, 89, C.panel, 0.09);

    // ==========================================
    // 9. INTERAÇÃO ORIGINAL
    // ==========================================

    this.interact(
      400,
      331,
      "expansionInfo",
      106,
      "company"
    );
  }



  // ==========================================
  // HUB DE STARTUPS — INTERIOR 2.0
  // EMPREENDEDORISMO • INOVAÇÃO • COWORKING
  // ==========================================

  drawStartup(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    const C = {
      navy: 0x25394d,
      dark: 0x344c65,
      purple: 0x675f96,
      purpleLight: 0x938bc4,
      blue: 0x75aec9,
      cyan: 0x85d9d4,
      green: 0x83caa9,
      gold: 0xecc987,
      white: 0xf4f8f2,
      steel: 0x849ba9,
      wood: 0x856d5c,
      woodLight: 0xc5ab8e,
      shadow: 0x243444
    };

    // ==========================================
    // 1. IDENTIDADE DO HUB
    // ==========================================

    // Placa institucional.
    r(292, 174, 216, 30, C.navy);
    r(297, 179, 206, 20, C.purple);

    // Acabamentos.
    r(302, 181, 196, 3, C.purpleLight);
    r(306, 187, 5, 6, C.cyan);
    r(489, 187, 5, 6, C.cyan);

    this.label(
      400,
      191,
      "HUB DE STARTUPS",
      12,
      "#f7f5ff"
    );

    // ==========================================
    // 2. PAINEL CENTRAL DE PROJETOS
    // ==========================================

    // Moldura.
    r(305, 213, 190, 65, C.navy);
    r(311, 219, 178, 53, C.dark);

    // Quadro de tarefas.
    r(320, 226, 109, 39, 0x345d73);

    // Três etapas dos projetos.
    const projectRows = [
      [233, C.cyan, 49],
      [244, C.green, 66],
      [255, C.gold, 36]
    ];

    for (const [py, color, width] of projectRows) {
      r(327, py, 7, 6, color);
      r(342, py + 1, width, 3, C.white, 0.7);
    }

    // Indicadores de crescimento.
    const bars = [12, 19, 16, 29];

    for (let i = 0; i < bars.length; i++) {
      r(
        442 + i * 11,
        262 - bars[i],
        7,
        bars[i],
        i % 2 === 0 ? C.cyan : C.purpleLight
      );
    }

    r(438, 263, 48, 2, C.steel);

    // ==========================================
    // 3. MURAL DE IDEIAS — ESQUERDA
    // ==========================================

    r(119, 205, 142, 119, C.navy);
    r(125, 211, 130, 107, C.woodLight);

    // Cabeçalho.
    r(133, 218, 114, 20, C.purple);

    this.label(
      190,
      228,
      "IDEIAS",
      10,
      "#ffffff"
    );

    // Notas de projetos.
    const notes = [
      { x: 134, y: 247, c: C.gold },
      { x: 194, y: 247, c: C.cyan },
      { x: 134, y: 280, c: C.green },
      { x: 194, y: 280, c: C.purpleLight }
    ];

    for (const n of notes) {
      r(n.x, n.y, 51, 26, n.c);

      r(n.x + 6, n.y + 7, 34, 3, C.dark, 0.65);
      r(n.x + 6, n.y + 14, 25, 2, C.dark, 0.5);
      r(n.x + 6, n.y + 19, 36, 2, C.dark, 0.4);

      // Fixação.
      r(n.x + 23, n.y + 2, 4, 4, C.wood);
    }

    // ==========================================
    // 4. QUADRO DE PLANEJAMENTO — DIREITA
    // ==========================================

    r(539, 205, 142, 119, C.navy);
    r(545, 211, 130, 107, C.white);

    // Cabeçalho.
    r(553, 218, 114, 20, C.purple);

    this.label(
      610,
      228,
      "PLANEJAMENTO",
      9,
      "#ffffff"
    );

    // Colunas de planejamento.
    const columns = [
      { x: 554, c: C.blue },
      { x: 595, c: C.gold },
      { x: 636, c: C.green }
    ];

    for (const column of columns) {
      r(column.x, 246, 34, 61, 0xdce8e9);

      r(column.x + 4, 250, 26, 5, column.c);

      for (let i = 0; i < 3; i++) {
        r(
          column.x + 5,
          263 + i * 12,
          24,
          8,
          i === 1 ? C.purpleLight : C.white
        );
      }
    }

    // ==========================================
    // 5. RECEPÇÃO DO MENTOR
    // ==========================================

    // Mentor atrás do balcão.
    this.npc(g, 403, 325, 0x7d8fc5);

    // Identificação acima do personagem.
    this.label(
      403,
      262,
      "MENTOR",
      10,
      "#f7f5ff"
    );

    // Balcão de atendimento.
    r(325, 349, 156, 48, C.navy);

    // Tampo superior.
    r(319, 340, 168, 17, C.woodLight);
    r(325, 344, 156, 4, 0xe3d0b8);

    // Painel frontal.
    r(335, 363, 136, 25, C.dark);
    r(340, 368, 126, 15, C.purple);

    // Identidade da recepção.
    r(358, 369, 90, 13, C.navy);

    this.label(
      403,
      376,
      "INOVAÇÃO",
      8,
      "#f7fff8"
    );

    // ==========================================
    // 6. NOTEBOOK E DOCUMENTOS DO MENTOR
    // ==========================================

    // Notebook compacto.
    r(437, 313, 37, 28, C.navy);
    r(442, 318, 27, 18, C.blue);

    // Interface de trabalho.
    r(447, 322, 16, 3, C.white);
    r(447, 329, 11, 2, C.cyan);

    // Base do notebook.
    r(434, 339, 43, 5, C.steel);

    // Documentos.
    r(332, 335, 38, 5, C.white);
    r(338, 330, 29, 5, C.cyan);

    // ==========================================
    // 7. ESTAÇÃO DE COWORKING
    // ==========================================

    const coworkingDesk = (x, y) => {
      // Monitor.
      r(x + 34, y - 42, 55, 40, C.navy);
      r(x + 39, y - 37, 45, 30, 0x315f77);

      // Código.
      r(x + 44, y - 31, 24, 3, C.cyan);
      r(x + 48, y - 24, 29, 2, C.green);
      r(x + 44, y - 18, 35, 2, C.gold);

      // Suporte.
      r(x + 59, y - 3, 7, 7, C.dark);

      // Mesa.
      r(x, y + 5, 122, 45, C.navy);
      r(x + 5, y, 112, 39, C.woodLight);

      // Teclado.
      r(x + 35, y + 13, 57, 9, C.dark);
      r(x + 40, y + 16, 47, 3, C.steel);

      // Mouse.
      r(x + 99, y + 13, 11, 12, C.dark);
      r(x + 103, y + 16, 3, 5, C.cyan);

      // Acabamento.
      r(x + 6, y + 35, 110, 4, C.wood);

      // Cadeira.
      r(x + 43, y + 52, 37, 23, C.navy);
      r(x + 48, y + 56, 27, 15, C.purple);

      r(x + 38, y + 73, 47, 10, C.dark);
      r(x + 58, y + 83, 6, 10, C.navy);
    };

    coworkingDesk(139, 403);

    // Identificação da área.
    r(152, 486, 96, 19, C.navy);
    r(156, 490, 88, 11, C.purple);

    this.label(
      200,
      496,
      "COWORKING",
      9,
      "#f8f7ff"
    );

    // ==========================================
    // 8. ÁREA DE REUNIÕES
    // ==========================================

    const meetingTable = (x, y) => {
      // Cadeiras.
      r(x + 14, y + 13, 24, 32, C.dark);
      r(x + 19, y + 17, 14, 24, C.purpleLight);

      r(x + 114, y + 13, 24, 32, C.dark);
      r(x + 119, y + 17, 14, 24, C.purpleLight);

      // Mesa.
      r(x + 7, y + 6, 139, 50, C.wood);
      r(x + 12, y + 10, 129, 42, C.woodLight);

      // Notebook.
      r(x + 35, y + 16, 35, 23, C.navy);
      r(x + 39, y + 20, 27, 15, C.blue);

      r(x + 33, y + 39, 39, 4, C.steel);

      // Documentos.
      r(x + 86, y + 20, 34, 24, C.white);
      r(x + 91, y + 25, 24, 3, C.steel);
      r(x + 91, y + 32, 20, 2, C.steel);

      // Caneta.
      r(x + 125, y + 23, 3, 20, C.purple);

      // Estrutura inferior.
      r(x + 68, y + 56, 15, 17, C.dark);
    };

    meetingTable(510, 411);

    // Identificação da área.
    r(537, 486, 96, 19, C.navy);
    r(541, 490, 88, 11, C.purple);

    this.label(
      585,
      496,
      "REUNIÕES",
      9,
      "#f8f7ff"
    );

    // ==========================================
    // 9. ILUMINAÇÃO AMBIENTE
    // ==========================================

    // Luzes discretas.
    for (const lx of [280, 520]) {
      r(lx - 8, 184, 16, 6, C.navy);
      r(lx - 5, 190, 10, 3, C.cyan, 0.6);
    }

    // ==========================================
    // 10. CORREDOR CENTRAL
    // ==========================================

    // Piso decorativo leve.
    r(371, 405, 62, 93, C.purple, 0.09);

    // Linhas discretas no piso.
    for (let py = 418; py < 483; py += 18) {
      r(393, py, 18, 2, C.white, 0.12);
    }

    // Mantemos a região inferior central
    // livre para circulação do protagonista.

    // ==========================================
    // 11. INTERAÇÃO ORIGINAL
    // ==========================================

    this.interact(
      403,
      336,
      "expansionInfo",
      105,
      "startup"
    );
  }


  // ==========================================
  // CENTRO COMUNITÁRIO — INTERIOR 3.0
  // CONVIVÊNCIA • EDUCAÇÃO • CULTURA
  // ==========================================

  drawCommunity(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    const C = {
      dark: 0x304c45,
      forest: 0x426c5f,
      green: 0x679b83,
      mint: 0xaed6c3,
      cream: 0xf2e7d1,
      white: 0xfff8e8,
      wood: 0x8b6a50,
      woodLight: 0xc5a17b,
      blue: 0x83b6c5,
      yellow: 0xe9c77c,
      coral: 0xdb9b86,
      lavender: 0xb5a0c8,
      shadow: 0x34473e,
    };

    // ==========================================
    // 1. IDENTIDADE INSTITUCIONAL
    // ==========================================

    // Placa superior.
    r(265, 172, 270, 31, C.dark);
    r(270, 177, 260, 21, C.forest);

    // Acabamentos.
    r(275, 179, 250, 3, C.mint);
    r(280, 185, 5, 7, C.yellow);
    r(515, 185, 5, 7, C.yellow);

    this.label(400, 189, "CENTRO DE CONVIVÊNCIA", 11, "#fffbed");

    // ==========================================
    // 2. MURAL DE ATIVIDADES
    // ==========================================

    // Estrutura.
    r(120, 206, 151, 142, C.wood);
    r(126, 212, 139, 130, C.woodLight);
    r(132, 218, 127, 118, 0xe7d6bb);

    // Cabeçalho.
    r(140, 224, 111, 20, C.dark);
    r(144, 228, 103, 12, C.forest);

    this.label(195, 234, "PROJETOS SOCIAIS", 8, "#fffbed");

    // Cartazes organizados.
    const posters = [
      { x: 140, y: 252, c: C.mint },
      { x: 201, y: 252, c: C.yellow },
      { x: 140, y: 292, c: C.coral },
      { x: 201, y: 292, c: C.lavender },
    ];

    for (const p of posters) {
      // Sombra.
      r(p.x + 2, p.y + 2, 50, 33, C.shadow, 0.12);

      // Cartaz.
      r(p.x, p.y, 50, 32, p.c);

      // Título e informações.
      r(p.x + 6, p.y + 7, 34, 3, C.dark, 0.7);
      r(p.x + 6, p.y + 15, 27, 2, C.forest, 0.6);
      r(p.x + 6, p.y + 21, 36, 2, C.forest, 0.5);

      // Fixação.
      r(p.x + 23, p.y + 2, 4, 4, C.wood);
    }

    // ==========================================
    // 3. BIBLIOTECA COMUNITÁRIA
    // ==========================================

    // Estante na parede direita.
    r(552, 205, 133, 144, C.dark);
    r(558, 211, 121, 132, C.wood);

    const bookColors = [C.blue, C.mint, C.yellow, C.coral, C.lavender];

    for (let row = 0; row < 3; row++) {
      const sy = 221 + row * 39;

      // Fundo da prateleira.
      r(565, sy, 107, 31, 0x604b3d);

      // Livros.
      for (let i = 0; i < 8; i++) {
        const bx = 571 + i * 12;
        const bh = 20 + ((i + row) % 3) * 3;

        r(bx, sy + 27 - bh, 9, bh, bookColors[(i + row) % bookColors.length]);

        // Detalhe da lombada.
        r(bx + 2, sy + 29 - bh, 3, 2, C.white, 0.45);
      }

      // Prateleira.
      r(561, sy + 28, 115, 6, C.woodLight);
    }

    // Base do armário.
    r(558, 337, 121, 7, C.dark);

    // ==========================================
    // 4. PAINEL DE INFORMAÇÕES
    // ==========================================

    // Pequeno painel acima da recepção.
    r(331, 215, 138, 44, C.dark);
    r(337, 221, 126, 32, 0x548d7d);

    // Linhas de informações.
    for (let i = 0; i < 3; i++) {
      const py = 228 + i * 8;

      r(344, py, 7, 5, i === 0 ? C.yellow : C.mint);
      r(357, py + 1, 75 - i * 12, 3, C.white, 0.7);
    }

    // ==========================================
    // 5. RECEPÇÃO PRINCIPAL
    // ==========================================

    // Coordenadora atrás do balcão.
    this.npc(g, 400, 323, 0x73a78a);

    // Identificação acima do personagem.
    this.label(400, 255, "COORDENADORA", 10, "#fffbed");

    // Balcão principal.
    r(314, 344, 172, 53, C.wood);
    r(308, 337, 184, 17, C.woodLight);
    r(314, 341, 172, 4, 0xe5c7a2);

    // Painéis decorativos frontais.
    for (let i = 0; i < 3; i++) {
      const px = 324 + i * 54;

      r(px, 358, 46, 28, 0x7e614b);
      r(px + 5, 363, 36, 18, 0xa88667);
    }

    // Placa da recepção.
    r(358, 367, 84, 21, C.dark);
    r(363, 371, 74, 13, C.forest);

    this.label(400, 378, "RECEPÇÃO", 9, "#fff9e9");

    // ==========================================
    // 6. COMPUTADOR DA RECEPÇÃO
    // ==========================================

    // Monitor.
    r(440, 304, 43, 32, C.dark);
    r(445, 309, 33, 22, C.blue);

    // Interface.
    r(449, 314, 24, 3, C.white);
    r(449, 321, 19, 2, C.forest);
    r(449, 327, 25, 2, C.forest);

    // Suporte.
    r(458, 335, 7, 7, C.dark);

    // Documentos.
    r(323, 332, 39, 5, C.white);
    r(328, 328, 31, 4, C.mint);

    // ==========================================
    // 7. ESPAÇOS DE ATIVIDADES
    // ==========================================

    const activityTable = (x, y, title, accent) => {
      // Placa superior.
      r(x + 20, y - 26, 87, 19, C.dark);
      r(x + 24, y - 22, 79, 11, accent);

      this.label(x + 63, y - 17, title, 9, "#fffbed");

      // Sombra.
      r(x + 5, y + 8, 127, 54, C.shadow, 0.15);

      // Cadeira.
      r(x + 45, y + 47, 37, 23, C.dark);
      r(x + 50, y + 51, 27, 15, C.green);

      // Mesa.
      r(x, y, 127, 47, C.wood);
      r(x + 5, y + 5, 117, 37, C.woodLight);

      // Caderno.
      r(x + 15, y + 16, 42, 22, C.white);
      r(x + 19, y + 19, 34, 16, C.cream);
      r(x + 35, y + 19, 2, 16, C.wood);

      // Canetas.
      r(x + 68, y + 19, 3, 20, C.yellow);
      r(x + 75, y + 22, 3, 17, C.coral);

      // Caixa de materiais.
      r(x + 91, y + 20, 23, 18, C.forest);
      r(x + 95, y + 24, 15, 10, accent);
    };

    // Mesas simétricas, com passagem central.
    activityTable(163, 419, "OFICINAS", C.green);
    activityTable(510, 419, "LEITURA", C.blue);

    // ==========================================
    // 8. CORREDOR CENTRAL
    // ==========================================

    // Caminho suave.
    r(362, 404, 76, 94, C.forest, 0.11);
    r(369, 409, 62, 84, C.mint, 0.22);

    // Linhas decorativas.
    for (let py = 425; py < 482; py += 18) {
      r(390, py, 20, 2, C.white, 0.15);
    }

    // ==========================================
    // 9. DETALHES FINAIS
    // ==========================================

    // Pequenos detalhes de madeira abaixo dos murais.
    r(137, 354, 116, 5, C.woodLight, 0.55);
    r(568, 354, 101, 5, C.woodLight, 0.55);

    // Iluminação decorativa.
    r(285, 182, 23, 4, C.yellow, 0.6);
    r(492, 182, 23, 4, C.yellow, 0.6);

    // Mantemos o centro inferior sem textos,
    // para não sobrepor o protagonista.

    // ==========================================
    // 10. INTERAÇÃO ORIGINAL
    // ==========================================

    this.interact(400, 329, "expansionInfo", 100, "community");
  }


  // ==========================================
  // INDÚSTRIA AURORA — INTERIOR 3.0
  // PRODUÇÃO INDUSTRIAL • CONTROLE • SEGURANÇA
  // ==========================================

  machine(g, x, y, color = 0x607d8e) {
    const r = (px, py, w, h, c, alpha = 1) => {
      this.rect(g, px, py, w, h, c, alpha);
    };

    const C = {
      dark: 0x263945,
      frame: 0x354c58,
      steel: 0x718c99,
      light: 0xb5c9cd,
      glass: 0x77b8c8,
      cyan: 0x8bd8df,
      green: 0x83d3a0,
      amber: 0xe6be6f,
    };

    // Sombra no piso.
    r(x + 6, y + 8, 122, 117, 0x172b34, 0.2);

    // Corpo principal.
    r(x, y, 122, 116, C.dark);
    r(x + 5, y + 5, 112, 104, color);

    // Bordas estruturais.
    r(x + 5, y + 5, 5, 104, C.frame);
    r(x + 112, y + 5, 5, 104, C.frame);

    // Painel superior metálico.
    r(x + 11, y + 10, 100, 12, C.frame);
    r(x + 16, y + 14, 43, 3, C.light);

    // Compartimento de trabalho.
    r(x + 12, y + 28, 68, 49, C.dark);
    r(x + 17, y + 33, 58, 39, 0x437384);

    // Janela de inspeção.
    r(x + 22, y + 38, 48, 29, C.glass);
    r(x + 26, y + 41, 15, 22, C.cyan, 0.55);

    // Peça no interior.
    r(x + 45, y + 44, 15, 17, 0x527f8e);
    r(x + 49, y + 48, 7, 9, C.light);

    // Painel de operação.
    r(x + 84, y + 29, 25, 47, C.frame);

    // Visor numérico.
    r(x + 89, y + 34, 15, 10, 0x21494b);
    r(x + 92, y + 38, 9, 2, C.green);

    // Indicadores pequenos.
    for (let i = 0; i < 3; i++) {
      r(x + 89, y + 51 + i * 7, 5, 4, [C.green, C.amber, C.cyan][i]);

      r(x + 98, y + 52 + i * 7, 7, 2, C.light);
    }

    // Ventilação inferior.
    r(x + 12, y + 84, 98, 18, C.frame);

    for (let i = 0; i < 8; i++) {
      r(x + 19 + i * 11, y + 90, 6, 3, 0x1c333f);
    }

    // Base.
    r(x + 9, y + 105, 104, 6, C.dark);
    r(x + 13, y + 111, 18, 8, C.frame);
    r(x + 91, y + 111, 18, 8, C.frame);

    // Sinalizador no topo.
    r(x + 49, y - 6, 24, 7, C.dark);
    r(x + 57, y - 12, 8, 7, C.green);
  }

  drawFactory(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    const C = {
      navy: 0x263b48,
      dark: 0x344d5a,
      panel: 0x476776,
      steel: 0x688592,
      silver: 0xa9c0c5,
      cyan: 0x80d0d9,
      green: 0x81cda2,
      yellow: 0xe7bd64,
      orange: 0xd99a59,
      white: 0xeff2e5,
      concrete: 0x8d9da3,
      wood: 0xa1805c,
      woodLight: 0xc6a078,
    };

    // ==========================================
    // 1. ESTRUTURA INDUSTRIAL DA SALA
    // ==========================================

    // Faixa metálica na parede.
    r(104, 174, 592, 8, C.dark);
    r(104, 174, 592, 2, C.silver);

    // Vigas laterais.
    for (const px of [108, 682]) {
      r(px, 183, 12, 282, C.steel);
      r(px + 3, 186, 3, 276, C.silver, 0.6);
    }

    // Suportes técnicos.
    for (const px of [156, 644]) {
      r(px, 185, 7, 35, C.dark);
      r(px - 4, 216, 15, 6, C.steel);
    }

    // ==========================================
    // 2. PLACA DO SETOR
    // ==========================================

    r(290, 174, 220, 28, C.navy);
    r(295, 178, 210, 20, C.dark);
    r(300, 180, 200, 3, C.yellow);

    this.label(400, 191, "SETOR DE PRODUÇÃO", 11, "#fff7e5");

    // ==========================================
    // 3. PAINÉIS INFORMATIVOS
    // ==========================================

    const statusPanel = (x, y) => {
      // Moldura.
      r(x, y, 89, 38, C.navy);
      r(x + 5, y + 5, 79, 28, C.panel);

      // Barras do sistema.
      r(x + 11, y + 11, 34, 3, C.cyan);
      r(x + 11, y + 19, 48, 3, C.silver);

      // Indicadores.
      r(x + 65, y + 11, 7, 7, C.green);
      r(x + 76, y + 12, 4, 5, C.yellow);
    };

    statusPanel(123, 185);
    statusPanel(588, 185);

    // ==========================================
    // 4. MÁQUINAS INDUSTRIAIS
    // ==========================================

    this.machine(g, 137, 255, 0x658493);
    this.machine(g, 541, 255, 0x738b95);

    // Identificação.
    const machineSign = (x, title) => {
      r(x, 230, 119, 20, C.navy);
      r(x + 5, 234, 109, 12, C.dark);
      this.label(x + 59, 240, title, 9, "#edf9f5");
    };

    machineSign(139, "UNIDADE 01");
    machineSign(543, "UNIDADE 02");

    // ==========================================
    // 5. POSTO CENTRAL DE SUPERVISÃO
    // ==========================================

    // Painel de fundo.
    r(312, 218, 176, 70, C.navy);
    r(318, 224, 164, 58, C.panel);

    // Tela operacional.
    r(330, 234, 83, 36, C.dark);
    r(335, 239, 73, 26, 0x3e8291);

    // Dados operacionais.
    r(341, 245, 36, 3, C.cyan);
    r(341, 252, 51, 3, C.green);
    r(341, 259, 25, 2, C.yellow);

    // Indicadores do setor.
    for (let i = 0; i < 4; i++) {
      const height = [11, 18, 15, 23][i];

      r(431 + i * 11, 265 - height, 7, height, i % 2 === 0 ? C.green : C.cyan);
    }

    // Supervisor, atrás do posto.
    this.npc(g, 400, 319, 0xc6a34e);

    // Balcão de operações.
    r(325, 329, 150, 46, C.navy);
    r(319, 321, 162, 15, C.steel);
    r(324, 324, 152, 4, C.silver);

    // Painel frontal.
    r(340, 343, 120, 22, C.dark);
    r(345, 348, 110, 12, C.panel);

    // LEDs de funcionamento.
    for (let i = 0; i < 4; i++) {
      r(352 + i * 26, 351, 13, 3, i === 2 ? C.yellow : C.green);
    }

    this.label(400, 279, "SUPERVISOR", 10, "#fff8e5");

    // ==========================================
    // 6. ESTEIRA DE PRODUÇÃO REFINADA
    // ==========================================

    const beltX = 272;
    const beltY = 403;
    const beltW = 256;

    // Estrutura inferior.
    r(beltX - 6, beltY + 8, beltW + 12, 43, C.navy);

    // Moldura da esteira.
    r(beltX, beltY, beltW, 35, C.steel);

    // Correia.
    r(beltX + 7, beltY + 6, beltW - 14, 23, C.dark);

    // Roletes.
    for (let i = 0; i < 10; i++) {
      r(beltX + 13 + i * 24, beltY + 9, 5, 17, 0x77929d);
    }

    // Guias metálicas.
    r(beltX + 5, beltY + 3, beltW - 10, 4, C.silver);
    r(beltX + 5, beltY + 29, beltW - 10, 4, C.navy);

    // Suportes.
    r(beltX + 18, beltY + 43, 11, 13, C.dark);
    r(beltX + beltW - 29, beltY + 43, 11, 13, C.dark);

    // Duas caixas padronizadas.
    const packageBox = (bx) => {
      r(bx + 3, beltY - 17, 39, 30, C.navy, 0.18);
      r(bx, beltY - 22, 39, 31, C.wood);
      r(bx + 4, beltY - 18, 31, 23, C.woodLight);

      // Fita.
      r(bx + 17, beltY - 18, 5, 23, 0xe7d0a6);
      r(bx + 4, beltY - 9, 31, 4, 0xe7d0a6);
    };

    packageBox(311);
    packageBox(450);

    // ==========================================
    // 7. SINALIZAÇÃO DE SEGURANÇA
    // ==========================================

    // Faixa dianteira da linha.
    r(265, 469, 270, 10, C.yellow);

    for (let i = 0; i < 14; i++) {
      r(269 + i * 19, 470, 8, 8, C.navy);
    }

    // Marcações individuais das máquinas.
    r(135, 387, 126, 5, C.yellow);
    r(539, 387, 126, 5, C.yellow);

    // Pequenas linhas de circulação.
    r(281, 486, 65, 3, C.silver, 0.45);
    r(454, 486, 65, 3, C.silver, 0.45);

    // ==========================================
    // 8. ARMÁRIOS TÉCNICOS
    // ==========================================

    const toolCabinet = (x, y) => {
      // Armário.
      r(x + 4, y + 6, 55, 72, C.navy, 0.2);
      r(x, y, 55, 72, C.dark);

      // Portas.
      r(x + 5, y + 5, 21, 58, C.steel);
      r(x + 29, y + 5, 21, 58, C.steel);

      // Puxadores.
      r(x + 21, y + 28, 3, 11, C.silver);
      r(x + 31, y + 28, 3, 11, C.silver);

      // Ventilação.
      for (let i = 0; i < 3; i++) {
        r(x + 9, y + 12 + i * 7, 12, 2, C.navy);
        r(x + 34, y + 12 + i * 7, 12, 2, C.navy);
      }

      // Base.
      r(x + 4, y + 65, 47, 5, C.navy);
    };

    toolCabinet(125, 405);
    toolCabinet(620, 405);

    // ==========================================
    // 9. EQUIPAMENTOS DE SEGURANÇA
    // ==========================================

    // Extintor — setor direito.
    r(590, 431, 17, 35, 0xb94e42);
    r(594, 436, 9, 13, 0xe0a49a);
    r(596, 424, 5, 8, C.navy);
    r(591, 423, 15, 4, C.dark);

    // Símbolo de atenção.
    r(580, 394, 34, 27, C.yellow);
    r(584, 398, 26, 19, C.navy);
    r(596, 402, 3, 9, C.yellow);
    r(596, 413, 3, 3, C.yellow);

    // ==========================================
    // 10. IDENTIDADE DO PISO INDUSTRIAL
    // ==========================================

    // Nome discreto, no rodapé.
    r(317, 482, 166, 22, C.navy);
    r(322, 486, 156, 14, C.dark);

    this.label(400, 493, "ÁREA OPERACIONAL", 10, "#f8f5e7");

    // ==========================================
    // 11. INTERAÇÃO ORIGINAL
    // ==========================================

    this.interact(400, 340, "expansionInfo", 100, "factory");
  }

  // ==========================================
  // CENTRO LOGÍSTICO — INTERIOR 3.0
  // ARMAZENAMENTO • CONTROLE • EXPEDIÇÃO
  // ==========================================

  drawLogistics(g) {
    const r = (x, y, w, h, color, alpha = 1) => {
      this.rect(g, x, y, w, h, color, alpha);
    };

    const C = {
      navy: 0x253947,
      dark: 0x344d5b,
      steel: 0x5d7b8b,
      metal: 0x8fa8b3,
      silver: 0xc0cdd0,
      blue: 0x79b8c9,
      cyan: 0x8bd6d8,
      orange: 0xd99b55,
      yellow: 0xeac46d,
      green: 0x7fc69b,
      wood: 0xa17b55,
      cardboard: 0xcda674,
      white: 0xf4f2e6,
      shadow: 0x24343c,
    };

    // ==========================================
    // 1. ESTRUTURA DO ARMAZÉM
    // ==========================================

    // Faixa estrutural na parede.
    r(105, 174, 590, 7, C.dark);
    r(105, 174, 590, 2, C.silver);

    // Colunas metálicas laterais.
    for (const px of [108, 681]) {
      r(px, 186, 12, 278, C.steel);
      r(px + 3, 190, 3, 270, C.silver, 0.5);
    }

    // Canaletas técnicas na parede.
    r(125, 189, 105, 5, C.steel);
    r(570, 189, 105, 5, C.steel);

    // ==========================================
    // 2. PLACA PRINCIPAL
    // ==========================================

    r(279, 173, 242, 30, C.navy);
    r(284, 178, 232, 20, C.dark);
    r(290, 180, 220, 3, C.orange);

    this.label(400, 190, "CENTRAL DE DISTRIBUIÇÃO", 10, "#f8f5e9");

    // ==========================================
    // 3. PORTA-PALETES INDUSTRIAIS
    // ==========================================

    const rack = (x, y, code) => {
      const rackW = 128;
      const rackH = 190;

      // Sombra.
      r(x + 5, y + 6, rackW, rackH, C.shadow, 0.18);

      // Estrutura externa.
      r(x, y, rackW, rackH, C.navy);
      r(x + 5, y + 5, rackW - 10, rackH - 10, C.dark);

      // Três níveis de armazenamento.
      for (let row = 0; row < 3; row++) {
        const sy = y + 12 + row * 54;

        // Fundo do nível.
        r(x + 11, sy, 106, 41, 0x405b69);

        for (let col = 0; col < 2; col++) {
          const bx = x + 17 + col * 48;

          // Caixa de papelão.
          r(bx, sy + 3, 42, 34, C.wood);
          r(bx + 4, sy + 6, 34, 27, C.cardboard);

          // Dobras superiores.
          r(bx + 4, sy + 6, 34, 3, 0xe2bf91);

          // Fita de embalagem.
          r(bx + 19, sy + 6, 4, 27, 0xe9d5ad);

          // Etiqueta de identificação.
          r(bx + 7, sy + 21, 13, 8, C.white);
          r(bx + 9, sy + 24, 9, 2, C.steel);
        }

        // Travessa reforçada.
        r(x + 6, sy + 40, 116, 8, C.orange);
        r(x + 9, sy + 40, 110, 2, C.yellow, 0.4);
      }

      // Colunas estruturais na frente.
      r(x + 3, y + 4, 7, rackH - 8, C.steel);
      r(x + rackW - 10, y + 4, 7, rackH - 8, C.steel);

      // Base.
      r(x + 1, y + rackH - 5, rackW - 2, 7, C.navy);

      // Plaqueta superior.
      r(x + 15, y - 23, rackW - 30, 19, C.navy);
      r(x + 19, y - 19, rackW - 38, 11, C.steel);

      this.label(x + rackW / 2, y - 13, code, 9, "#f5fff8");
    };

    rack(123, 242, "ESTOQUE A");
    rack(549, 242, "ESTOQUE B");

    // ==========================================
    // 4. POSTO CENTRAL DE GERENCIAMENTO
    // ==========================================

    // Painel de monitoramento.
    r(304, 212, 192, 65, C.navy);
    r(310, 218, 180, 53, C.dark);

    // Tela principal.
    r(320, 224, 103, 41, 0x213e4d);
    r(325, 229, 93, 31, 0x407a8b);

    // Informações de estoque.
    r(332, 235, 45, 3, C.cyan);
    r(332, 243, 70, 3, C.green);
    r(332, 251, 35, 3, C.yellow);

    // Indicadores de entregas.
    const bars = [13, 20, 16, 25];

    for (let i = 0; i < bars.length; i++) {
      const bx = 437 + i * 11;

      r(bx, 261 - bars[i], 7, bars[i], i % 2 === 0 ? C.green : C.cyan);
    }

    // Identificação dentro do painel.
    r(352, 205, 96, 12, C.navy);

    this.label(400, 211, "GERÊNCIA", 8, "#eefbf5");

    // ==========================================
    // 5. GERENTE E ESTAÇÃO DE TRABALHO
    // ==========================================

    // Funcionário atrás do balcão.
    this.npc(g, 400, 332, 0xc99757);

    // Estrutura do balcão.
    r(320, 331, 160, 47, C.navy);

    // Tampo.
    r(313, 323, 174, 15, C.wood);
    r(319, 326, 162, 4, 0xe0bb8f);

    // Painéis frontais.
    r(333, 344, 134, 25, C.dark);
    r(338, 349, 124, 15, C.steel);

    // Placa frontal.
    r(360, 347, 80, 17, C.navy);
    r(364, 351, 72, 9, C.blue);

    this.label(400, 355, "CONTROLE", 8, "#f6fff5");

    // Documentos e equipamentos sobre a mesa.
    r(329, 320, 29, 4, C.white);
    r(335, 316, 23, 4, C.silver);

    r(448, 317, 24, 7, C.navy);
    r(452, 319, 16, 3, C.green);

    // ==========================================
    // 6. ESTEIRA DE EXPEDIÇÃO COMPACTA
    // ==========================================

    const beltX = 294;
    const beltY = 404;
    const beltW = 212;

    // Base e sombra.
    r(beltX + 5, beltY + 9, beltW, 45, C.shadow, 0.18);

    // Estrutura metálica.
    r(beltX - 3, beltY + 5, beltW + 6, 39, C.navy);
    r(beltX, beltY, beltW, 33, C.steel);

    // Correia.
    r(beltX + 7, beltY + 6, beltW - 14, 21, C.dark);

    // Roletes.
    for (let i = 0; i < 8; i++) {
      r(beltX + 14 + i * 25, beltY + 9, 5, 15, C.metal);
    }

    // Trilhos.
    r(beltX + 5, beltY + 3, beltW - 10, 4, C.silver);
    r(beltX + 5, beltY + 28, beltW - 10, 4, C.navy);

    // Caixas da expedição.
    const parcel = (bx) => {
      r(bx, beltY - 19, 35, 28, C.wood);
      r(bx + 3, beltY - 16, 29, 22, C.cardboard);

      // Fita.
      r(bx + 16, beltY - 16, 4, 22, 0xe7d3a8);
      r(bx + 3, beltY - 7, 29, 3, 0xe7d3a8);

      // Etiqueta.
      r(bx + 6, beltY - 13, 10, 6, C.white);
      r(bx + 8, beltY - 10, 6, 2, C.steel);
    };

    parcel(325);
    parcel(440);

    // Suportes inferiores.
    r(beltX + 17, beltY + 40, 10, 14, C.dark);
    r(beltX + beltW - 27, beltY + 40, 10, 14, C.dark);

    // ==========================================
    // 7. ÁREA DE SEPARAÇÃO DE PEDIDOS
    // ==========================================

    const sortingArea = (x, y, title) => {
      // Piso demarcado.
      r(x - 4, y - 5, 123, 5, C.yellow);
      r(x - 4, y - 5, 5, 72, C.yellow);
      r(x + 114, y - 5, 5, 72, C.yellow);

      // Pallet.
      r(x + 11, y + 49, 94, 11, C.wood);
      r(x + 16, y + 53, 84, 3, C.cardboard);

      // Volumes.
      for (let i = 0; i < 3; i++) {
        const bx = x + 16 + i * 29;

        r(bx, y + 20, 26, 30, C.wood);
        r(bx + 3, y + 23, 20, 24, C.cardboard);

        // Etiqueta.
        r(bx + 5, y + 28, 11, 6, C.white);
        r(bx + 7, y + 31, 7, 2, C.steel);
      }

      // Identificação do setor.
      r(x + 3, y - 22, 108, 18, C.navy);
      r(x + 7, y - 18, 100, 10, C.dark);

      this.label(x + 57, y - 13, title, 8, "#f5f7ec");
    };

    sortingArea(125, 441, "RECEBIMENTO");
    sortingArea(556, 441, "SEPARAÇÃO");

    // ==========================================
    // 8. IDENTIFICAÇÃO DA EXPEDIÇÃO
    // ==========================================

    // Placa pequena, acima da esteira.
    r(337, 383, 126, 17, C.navy);
    r(341, 387, 118, 9, C.dark);

    this.label(400, 391, "EXPEDIÇÃO", 9, "#f7f8ea");

    // ==========================================
    // 9. SINALIZAÇÃO INDUSTRIAL
    // ==========================================

    // Demarcação apenas nas laterais.
    r(120, 427, 133, 5, C.orange);
    r(547, 427, 133, 5, C.orange);

    // Avisos de circulação.
    r(272, 460, 55, 3, C.yellow, 0.7);
    r(473, 460, 55, 3, C.yellow, 0.7);

    // Sem letreiro no centro inferior:
    // essa região fica livre para o jogador.

    // ==========================================
    // 10. INTERAÇÃO ORIGINAL
    // ==========================================

    this.interact(400, 334, "expansionInfo", 100, "logistics");
  }
}
