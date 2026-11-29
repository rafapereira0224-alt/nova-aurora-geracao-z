/*
 * GERAÇÃO Z: NOVOS CAMINHOS
 * NOVA AURORA — CITY VISUALS 2.2
 *
 * Sistema visual da cidade original.
 *
 * MELHORIAS:
 * - Gramado uniforme e natural
 * - Sem efeito de tabuleiro
 * - Vegetação pixel art preservada
 * - Pavimentação padronizada
 * - Junção das avenidas sem cortes
 * - Cinco fachadas exclusivas preservadas
 *
 * Compatível com Phaser 3.
 */

const CITY = {
  width: 1600,
  height: 1120,
};

const C = {
  grass: 0x79b775,
  grassLight: 0x86c180,
  grassDark: 0x6ba969,
  grassDetail: 0x50965b,

  asphalt: 0x4c5963,
  asphaltLight: 0x5e6972,
  asphaltDark: 0x404c57,

  sidewalk: 0xd6cbb6,
  sidewalkLight: 0xe5dac5,
  curb: 0xf1e5cf,

  yellow: 0xf1d48b,
  white: 0xf0efe6,

  shadow: 0x254934,
};

export default class CityVisuals {
  constructor(scene) {
    this.scene = scene;
    this.layer = scene.worldLayer;
  }

  // ==========================================
  // UTILITÁRIOS
  // ==========================================

  rect(g, x, y, w, h, color, alpha = 1) {
    if (w <= 0 || h <= 0) return;

    g.fillStyle(color, alpha);
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  graphics() {
    const g = this.scene.add.graphics();
    this.layer.add(g);
    return g;
  }

  label(x, y, value, size = 12, color = "#ffffff") {
    const text = this.scene.add
      .text(x, y, value, {
        fontFamily: "Arial, sans-serif",
        fontSize: `${size}px`,
        fontStyle: "bold",
        color,
        resolution: 2,
        stroke: "#152e35",
        strokeThickness: 3,
        align: "center",
      })
      .setOrigin(0.5);

    this.layer.add(text);
    return text;
  }

  flower(g, x, y, color) {
    this.rect(g, x + 3, y + 5, 2, 7, 0x3f904e);
    this.rect(g, x, y + 1, 8, 8, color);
    this.rect(g, x + 2, y + 3, 4, 4, 0xfff4c9);
  }

  // ==========================================
  // TERRENO ORIGINAL — GRAMADO 3.0
  // ==========================================

  grass() {
    const g = this.graphics();

    const width = Math.min(CITY.width, this.scene.worldWidth || CITY.width);

    const height = Math.min(CITY.height, this.scene.worldHeight || CITY.height);

    // Base uniforme.
    this.rect(g, 0, 0, width, height, C.grass);

    // Gerador de detalhes determinístico.
    let seed = 20261126;

    const random = () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;

      return seed / 4294967296;
    };

    // ========================================
    // VARIAÇÕES LEVES DO TERRENO
    // ========================================

    for (let i = 0; i < 1000; i++) {
      const x = Math.floor(random() * width);
      const y = Math.floor(random() * height);

      const size = 3 + Math.floor(random() * 6);

      const color = random() < 0.5 ? C.grassLight : C.grassDark;

      this.rect(g, x, y, size, Math.max(2, size - 2), color, 0.12);
    }

    // ========================================
    // TUFOS DE GRAMA PIXEL ART
    // ========================================

    for (let i = 0; i < 700; i++) {
      const x = Math.floor(random() * (width - 10));
      const y = Math.floor(random() * (height - 10));

      const variant = Math.floor(random() * 3);

      if (variant === 0) {
        this.rect(g, x, y + 4, 2, 5, C.grassDetail, 0.68);
        this.rect(g, x + 4, y, 2, 8, C.grassDark, 0.65);
        this.rect(g, x + 8, y + 3, 2, 6, C.grassDetail, 0.68);
      } else if (variant === 1) {
        this.rect(g, x + 2, y, 2, 5, C.grassDark, 0.5);
        this.rect(g, x + 6, y + 2, 2, 4, C.grassDetail, 0.6);
      } else {
        this.rect(g, x, y + 2, 3, 3, C.grassLight, 0.55);
        this.rect(g, x + 5, y, 4, 3, C.grassDark, 0.3);
      }
    }

    // ========================================
    // FLORES ESPALHADAS
    // ========================================

    const flowerColors = [0xf6c5a0, 0xf5b8c3, 0xf5dca0, 0xe2c8ee];

    for (let i = 0; i < 85; i++) {
      const x = Math.floor(random() * (width - 12));
      const y = Math.floor(random() * (height - 12));

      const color = flowerColors[Math.floor(random() * flowerColors.length)];

      this.flower(g, x, y, color);
    }
  }

  // ==========================================
  // RUAS E CALÇADAS
  // ==========================================

  roads() {
    const g = this.graphics();

    const r = (x, y, w, h, color, alpha = 1) =>
      this.rect(g, x, y, w, h, color, alpha);

    /*
     * Avenida vertical:
     * x = 704 até 896
     *
     * Avenida horizontal:
     * y = 480 até 608
     */

    // Base das calçadas.
    r(672, 0, 256, 1120, C.sidewalk);
    r(0, 448, 1600, 192, C.sidewalk);

    // Pistas.
    r(704, 0, 192, 1120, C.asphalt);
    r(0, 480, 1600, 128, C.asphalt);

    // Meios-fios.
    const curbs = [
      [672, 0, 8, 448],
      [920, 0, 8, 448],
      [672, 640, 8, 480],
      [920, 640, 8, 480],
      [0, 448, 672, 8],
      [928, 448, 672, 8],
      [0, 632, 672, 8],
      [928, 632, 672, 8],
    ];

    for (const [x, y, w, h] of curbs) {
      r(x, y, w, h, C.curb);
    }

    // Piso das calçadas.
    for (let y = 0; y < 1120; y += 32) {
      if (y >= 448 && y < 640) continue;

      r(680, y, 22, 2, 0xb7ae9c, 0.6);
      r(898, y, 22, 2, 0xb7ae9c, 0.6);
    }

    for (let x = 0; x < 1600; x += 32) {
      if (x >= 672 && x < 928) continue;

      r(x, 455, 2, 23, 0xb7ae9c, 0.6);
      r(x, 609, 2, 22, 0xb7ae9c, 0.6);
    }

    // Textura do asfalto.
    for (let y = 10; y < 1120; y += 35) {
      if (y >= 480 && y < 608) continue;

      for (let x = 713; x < 886; x += 39) {
        r(x, y, 9, 2, C.asphaltLight, 0.23);
      }
    }

    for (let y = 490; y < 603; y += 24) {
      for (let x = 10; x < 1590; x += 47) {
        if (x >= 704 && x < 896) continue;

        r(x, y, 11, 2, C.asphaltLight, 0.23);
      }
    }

    // Divisórias das avenidas.
    for (let y = 10; y < 1120; y += 74) {
      if (y + 37 > 448 && y < 640) continue;

      r(798, y, 5, 37, C.yellow);
    }

    for (let x = 12; x < 1600; x += 80) {
      if (x + 39 > 672 && x < 928) continue;

      r(x, 543, 39, 5, C.yellow);
    }

    // Faixas de pedestres.
    const crossings = [
      { x: 712, y: 402 },
      { x: 712, y: 612 },
    ];

    for (const crossing of crossings) {
      for (let i = 0; i < 6; i++) {
        r(crossing.x + i * 30, crossing.y, 18, 32, C.white);
      }
    }

    // Tampas de bueiro.
    const drains = [
      [735, 110],
      [863, 740],
      [260, 572],
      [1250, 505],
    ];

    for (const [x, y] of drains) {
      r(x, y, 26, 19, 0x3c4851);
      r(x + 4, y + 4, 18, 11, 0x64717b);

      for (let i = 0; i < 3; i++) {
        r(x + 7 + i * 5, y + 5, 2, 9, 0x36434d);
      }
    }
  }

  // ==========================================
  // DESENHO DOS PRÉDIOS
  // ==========================================

  building(b) {
    const g = this.graphics();

    switch (b.id) {
      case "tech":
        this.techExterior(g, b);
        return;

      case "jobs":
        this.jobsExterior(g, b);
        return;

      case "cafe":
        this.cafeExterior(g, b);
        return;

      case "market":
        this.marketExterior(g, b);
        return;

      case "home":
        this.homeExterior(g, b);
        return;

      default:
        this.mainBuilding(g, b);
    }
  }

  // ==========================================
  // FACHADA GENÉRICA
  // ==========================================

  mainBuilding(g, b) {
    const { x, y, w, h } = b;
    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    r(x + 12, y + 14, w, h, C.shadow, 0.25);
    r(x, y + 30, w, h - 30, b.wall || 0xe3d7c4);

    r(x + 8, y + 37, w - 16, h - 53, 0xffffff, 0.1);

    r(x - 11, y, w + 22, 46, b.roof || 0x65778b);
    r(x - 12, y + 42, w + 24, 9, 0x34434a);

    for (let px = x + 14; px < x + w - 10; px += 30) {
      r(px, y + 12, 19, 3, 0xffffff, 0.16);
    }

    this.window(g, x + 23, y + 85);
    this.window(g, x + w - 66, y + 85);

    r(cx - 31, frontY - 83, 62, 83, 0x493e37);
    r(cx - 25, frontY - 77, 50, 77, 0x99734e);
    r(cx - 16, frontY - 70, 32, 34, 0xb38b62);
    r(cx + 14, frontY - 32, 5, 5, 0xffe7a0);

    r(cx - 30, frontY, 60, 10, 0xbab09c);
    r(cx - 35, frontY + 10, 70, 9, 0xd2c7b1);

    this.planter(g, x + 15, frontY - 24);
    this.planter(g, x + w - 36, frontY - 24);

    const signW = Math.min(w - 28, 240);

    r(cx - signW / 2, y + 58, signW, 30, 0x244d50);
    r(cx - signW / 2, y + 58, signW, 3, 0x75bfa5);

    this.label(cx, y + 74, b.name || "EDIFÍCIO", 12);

    this.label(cx, frontY + 37, "E  ENTRAR", 11);
  }

  // ==========================================
  // FERRAMENTAS PARA FACHADAS
  // ==========================================

  facadeRect(g, x, y, w, h, color, alpha = 1) {
    this.rect(g, x, y, w, h, color, alpha);
  }

  facadeWindow(g, x, y, w, h, frame, glass, highlight) {
    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    r(x - 5, y - 5, w + 10, h + 10, frame);
    r(x, y, w, h, glass);

    r(x + 4, y + 4, Math.max(7, w * 0.3), h - 8, highlight, 0.7);

    r(x + w / 2 - 2, y, 4, h, frame);
    r(x, y + h / 2 - 2, w, 4, frame);

    r(x - 7, y + h, w + 14, 6, frame);
    r(x - 5, y + h, w + 10, 2, 0xffffff, 0.3);
  }

  facadeDoor(g, cx, frontY, width, height, frame, door, glass, accent) {
    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const dx = cx - width / 2;
    const dy = frontY - height;

    r(dx - 8, dy - 9, width + 16, height + 9, frame);
    r(dx - 3, dy - 4, width + 6, height + 4, accent);
    r(dx, dy, width, height, door);

    const pane = (width - 12) / 2;

    r(dx + 4, dy + 5, pane, height - 10, glass);
    r(cx + 2, dy + 5, pane, height - 10, glass);

    r(dx + 8, dy + 9, 9, height * 0.6, 0xffffff, 0.2);

    r(cx - 2, dy + 4, 4, height - 8, frame);
    r(cx - 10, dy + height * 0.55, 4, 11, accent);
    r(cx + 6, dy + height * 0.55, 4, 11, accent);
  }

  facadeSteps(g, cx, frontY, colors) {
    const r = (x, y, w, h, color) => this.rect(g, x, y, w, h, color);

    r(cx - 48, frontY - 2, 96, 10, colors[0]);
    r(cx - 44, frontY + 7, 88, 9, colors[1]);
    r(cx - 39, frontY + 16, 78, 8, colors[2]);
  }

  facadeSign(g, cx, y, width, title, dark, light, size = 12) {
    const r = (x, y, w, h, color) => this.rect(g, x, y, w, h, color);

    r(cx - width / 2, y, width, 37, dark);
    r(cx - width / 2 + 5, y + 5, width - 10, 27, light);
    r(cx - width / 2 + 10, y + 6, width - 20, 3, 0xffffff);

    this.label(cx, y + 19, title, size);
  }

  facadeEntry(g, cx, frontY, dark, light) {
    const r = (x, y, w, h, color) => this.rect(g, x, y, w, h, color);

    r(cx - 53, frontY + 29, 106, 23, dark);
    r(cx - 49, frontY + 33, 98, 15, light);

    this.label(cx, frontY + 40, "E  ENTRAR", 10, "#f5fff4");
  }

  facadeRoof(g, x, y, w, dark, mid, light) {
    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    r(x - 12, y + 8, w + 24, 47, dark, 0.35);
    r(x - 12, y - 3, w + 24, 45, dark);
    r(x - 8, y + 2, w + 16, 34, mid);
    r(x - 8, y + 3, w + 16, 4, light);

    for (let row = 0; row < 3; row++) {
      for (let px = x + 10 + (row % 2) * 13; px < x + w - 10; px += 29) {
        r(px, y + 11 + row * 9, 18, 3, light, 0.45);
      }
    }

    r(x - 15, y + 39, w + 30, 10, dark);
    r(x - 12, y + 39, w + 24, 3, light);
  }

  facadePlant(g, x, y, pot, leaf, light) {
    const r = (px, py, pw, ph, color) => this.rect(g, px, py, pw, ph, color);

    r(x - 12, y - 15, 24, 20, pot);
    r(x - 15, y - 19, 30, 6, pot);

    r(x - 4, y - 38, 8, 21, leaf);
    r(x - 13, y - 32, 14, 13, leaf);
    r(x + 2, y - 35, 13, 15, light);
    r(x - 7, y - 43, 13, 12, light);
  }

  // ==========================================
  // POLO TECNOLÓGICO
  // ==========================================

  techExterior(g, b) {
    const { x, y, w, h } = b;

    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      navy: 0x172f43,
      dark: 0x263f54,
      steel: 0x537e90,
      light: 0x83c4ce,
      wall: 0x466b7e,
      glass: 0x70bfd6,
      cyan: 0x9fe4ea,
    };

    // Área externa.
    r(x - 14, frontY + 3, w + 28, 56, 0x80999b);
    r(x - 8, frontY + 8, w + 16, 45, 0xc8d6d0);
    r(cx - 27, frontY + 5, 54, 55, 0xe0e9e2);

    // Jardins.
    for (const fx of [x + 9, x + w - 91]) {
      r(fx, frontY + 13, 82, 28, 0x456d68);
      r(fx + 4, frontY + 17, 74, 20, 0x498867);

      for (let i = 0; i < 4; i++) {
        r(fx + 9 + i * 18, frontY + 22, 11, 11, 0x307755);
        r(fx + 11 + i * 18, frontY + 18, 8, 11, 0x63b18a);
      }
    }

    // Paredes.
    r(x + 12, y + 14, w, h, T.navy, 0.27);
    r(x, y + 32, w, h - 32, T.dark);
    r(x + 7, y + 39, w - 14, h - 51, T.wall);
    r(x + 12, y + 44, w - 24, h - 65, T.steel);

    for (const px of [x + 5, x + w - 17]) {
      r(px, y + 46, 12, h - 63, T.navy);
      r(px + 3, y + 50, 3, h - 70, T.light);
    }

    r(x + 13, y + 139, w - 26, 8, T.navy);
    r(x + 13, y + 139, w - 26, 2, T.light);

    // Cobertura.
    this.facadeRoof(g, x, y, w, T.navy, T.dark, T.light);

    // Painéis solares.
    for (let i = 0; i < 4; i++) {
      const px = x + 17 + i * 56;

      r(px, y + 9, 44, 23, T.navy);
      r(px + 3, y + 12, 38, 17, 0x316d8d);

      for (let j = 1; j < 4; j++) {
        r(px + 3 + j * 9, y + 12, 1, 17, 0x81b8d1);
      }

      r(px + 3, y + 20, 38, 1, 0x81b8d1);
    }

    // Janelas.
    this.facadeWindow(g, x + 22, y + 96, 62, 39, T.navy, T.glass, T.cyan);

    this.facadeWindow(g, x + w - 84, y + 96, 62, 39, T.navy, T.glass, T.cyan);

    this.facadeSign(
      g,
      cx,
      y + 51,
      198,
      "POLO TECNOLÓGICO",
      T.navy,
      0x24526b,
      12,
    );

    // Entrada automática.
    this.facadeDoor(g, cx, frontY, 78, 75, T.navy, 0x315a72, 0x81c9da, T.light);

    // Marquise.
    r(cx - 59, frontY - 96, 118, 16, T.navy);
    r(cx - 55, frontY - 93, 110, 8, 0x376980);
    r(cx - 49, frontY - 84, 98, 3, 0x69e2d1);

    // Sensor.
    r(cx - 14, frontY - 85, 28, 7, T.navy);
    r(cx - 4, frontY - 83, 8, 3, 0x79e3d4);

    // Iluminação externa.
    for (const lx of [x + 22, x + w - 30]) {
      r(lx, frontY - 62, 8, 21, T.navy);
      r(lx + 2, frontY - 58, 4, 13, T.cyan);
    }

    this.facadeSteps(g, cx, frontY, [0x607e88, 0xa5bdc1, 0xd8e3dd]);

    this.facadeEntry(g, cx, frontY, T.navy, 0x245e68);
  }

  // ==========================================
  // CENTRO DE OPORTUNIDADES
  // ==========================================

  jobsExterior(g, b) {
    const { x, y, w, h } = b;

    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      navy: 0x244453,
      dark: 0x365e6d,
      blue: 0x54869b,
      glass: 0x85c8d7,
      cyan: 0xb0e4e8,
      teal: 0x4c9189,
      cream: 0xe4e7dc,
      white: 0xf4f4e9,
      gold: 0xe4c48b,
    };

    // Estrutura.
    r(x + 12, y + 13, w, h, 0x203e42, 0.25);

    r(x, y + 31, w, h - 31, 0x9cb7ba);
    r(x + 8, y + 38, w - 16, h - 53, T.cream);
    r(x + 8, y + 45, w - 16, 38, 0xd2dfdc);

    for (const px of [x + 9, x + w - 19]) {
      r(px, y + 44, 10, h - 60, 0x88abae);
      r(px + 3, y + 47, 3, h - 66, T.white);
    }

    r(x + 10, y + 125, w - 20, 7, T.blue);
    r(x + 10, y + 125, w - 20, 2, T.cyan);

    // Telhado.
    this.facadeRoof(g, x, y, w, T.navy, T.dark, 0x93bdc2);

    // Letreiro.
    this.facadeSign(
      g,
      cx,
      y + 50,
      Math.min(w - 24, 246),
      "CENTRO DE OPORTUNIDADES",
      T.navy,
      T.teal,
      10,
    );

    // Janelas.
    this.facadeWindow(g, x + 25, y + 103, 55, 49, 0xa3bec2, T.glass, T.cyan);

    this.facadeWindow(
      g,
      x + w - 83,
      y + 103,
      55,
      49,
      0xa3bec2,
      T.glass,
      T.cyan,
    );

    // Painéis informativos.
    const noticeBoard = (bx, by) => {
      r(bx, by, 72, 56, T.navy);
      r(bx + 5, by + 5, 62, 46, 0xd7e4d9);

      r(bx + 10, by + 10, 23, 28, 0xb5d8c4);
      r(bx + 38, by + 10, 23, 28, 0xf0d7a7);

      for (const px of [bx + 14, bx + 42]) {
        r(px, by + 17, 15, 2, T.blue);
        r(px, by + 23, 12, 2, T.blue);
        r(px, by + 29, 16, 2, T.blue);
      }
    };

    noticeBoard(x + 16, frontY - 72);
    noticeBoard(x + w - 88, frontY - 72);

    // Entrada.
    this.facadeDoor(g, cx, frontY, 82, 81, T.navy, T.dark, T.glass, 0xa6c0c5);

    r(cx - 59, frontY - 102, 118, 18, T.navy);
    r(cx - 55, frontY - 99, 110, 9, T.blue);
    r(cx - 43, frontY - 88, 86, 3, T.gold);

    // Colunas.
    for (const px of [cx - 58, cx + 46]) {
      r(px, frontY - 86, 12, 86, 0x8fadb1);
      r(px + 3, frontY - 81, 4, 77, T.white);
    }

    // Vasos.
    this.facadePlant(g, cx - 77, frontY, 0x96775d, 0x4f946b, 0x80c28d);

    this.facadePlant(g, cx + 77, frontY, 0x96775d, 0x4f946b, 0x80c28d);

    this.facadeSteps(g, cx, frontY, [0x718f94, 0xb1c7c5, 0xe2e9df]);

    this.facadeEntry(g, cx, frontY, T.navy, T.teal);
  }

  // ==========================================
  // CAFÉ DO BAIRRO
  // ==========================================

  cafeExterior(g, b) {
    const { x, y, w, h } = b;

    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      darkWood: 0x4c352b,
      wood: 0x79513e,
      warmWood: 0xa66d4e,
      lightWood: 0xc9956d,
      cream: 0xf4dfbf,
      wall: 0xe8bc98,
      brick: 0xcf9677,
      gold: 0xf2cf87,
      glass: 0x81bfd0,
      cyan: 0xbce3e5,
      green: 0x3f765d,
      leaf: 0x6aab78,
    };

    // ========================================
    // 1. ESTRUTURA DO CAFÉ
    // ========================================

    r(x + 11, y + 13, w, h, T.darkWood, 0.23);

    r(x, y + 29, w, h - 29, T.wall);
    r(x + 8, y + 35, w - 16, h - 48, T.cream);

    r(x + 5, y + 49, 10, h - 65, 0xd9a989);
    r(x + w - 15, y + 49, 10, h - 65, 0xd9a989);

    // Textura de tijolinhos nas laterais.
    for (let row = 0; row < 5; row++) {
      const py = y + 104 + row * 25;

      for (const px of [x + 19, x + w - 43]) {
        r(px, py, 24, 3, T.brick, 0.25);
        r(px + 6, py + 8, 15, 2, T.brick, 0.18);
      }
    }

    // ========================================
    // 2. TELHADO
    // ========================================

    this.facadeRoof(g, x, y, w, T.darkWood, T.warmWood, T.lightWood);

    // ========================================
    // 3. LETREIRO
    // ========================================

    this.facadeSign(
      g,
      cx,
      y + 52,
      Math.min(w - 30, 238),
      "CAFÉ DO BAIRRO",
      T.darkWood,
      T.green,
      12,
    );

    // ========================================
    // 4. JANELAS COM FLOREIRAS
    // ========================================

    const cafeWindow = (wx) => {
      const wy = y + 111;

      this.facadeWindow(g, wx, wy, 58, 59, T.wood, T.glass, T.cyan);

      // Floreira.
      r(wx - 3, wy + 62, 63, 10, T.darkWood);
      r(wx, wy + 62, 57, 6, T.warmWood);

      for (let i = 0; i < 4; i++) {
        const fx = wx + 4 + i * 13;

        r(fx, wy + 57, 10, 7, T.green);
        r(fx + 2, wy + 54, 7, 7, T.leaf);

        if (i % 2 === 0) {
          r(fx + 5, wy + 55, 3, 3, T.gold);
        }
      }
    };

    cafeWindow(x + 27);
    cafeWindow(x + w - 85);

    // ========================================
    // 5. PORTA DE MADEIRA
    // ========================================

    const doorW = 54;
    const doorH = 68;

    const doorX = cx - doorW / 2;
    const doorY = frontY - doorH;

    r(doorX - 6, doorY - 8, doorW + 12, doorH + 8, T.darkWood);

    r(doorX - 3, doorY - 5, doorW + 6, doorH + 5, T.lightWood);

    r(doorX, doorY, doorW, doorH, T.wood);

    r(doorX + 7, doorY + 8, doorW - 14, 35, T.darkWood);

    r(doorX + 10, doorY + 11, doorW - 20, 29, T.glass);

    r(doorX + 13, doorY + 14, 9, 22, T.cyan, 0.7);

    r(doorX + 7, doorY + 48, doorW - 14, 15, T.darkWood);

    r(doorX + 10, doorY + 51, doorW - 20, 9, T.warmWood);

    r(doorX + doorW - 11, doorY + 42, 4, 6, T.gold);

    // ========================================
    // 6. TOLDO LISTRADO
    // ========================================

    const awningW = 96;
    const awningX = cx - awningW / 2;
    const awningY = doorY - 37;

    r(awningX - 4, awningY - 4, awningW + 8, 24, T.darkWood);

    r(awningX, awningY, awningW, 17, T.cream);

    for (let i = 0; i < 8; i++) {
      r(awningX + i * 12, awningY, 6, 17, T.warmWood);
    }

    r(awningX - 5, awningY + 15, awningW + 10, 5, T.darkWood);

    // ========================================
    // 7. LUMINÁRIAS
    // ========================================

    for (const lx of [x + 21, x + w - 21]) {
      r(lx - 7, frontY - 104, 14, 7, T.darkWood);
      r(lx - 3, frontY - 97, 6, 9, T.wood);
      r(lx - 6, frontY - 88, 12, 8, T.gold);
      r(lx - 3, frontY - 86, 6, 4, 0xfff4c8);
    }

    // ========================================
    // 8. PLANTAS E ACESSO
    // ========================================

    this.facadePlant(g, cx - 66, frontY, T.wood, T.green, T.leaf);

    this.facadePlant(g, cx + 66, frontY, T.wood, T.green, T.leaf);

    this.facadeSteps(g, cx, frontY, [0x9f8b77, 0xd7c3a4, 0xead9bd]);

    this.facadeEntry(g, cx, frontY, T.darkWood, T.green);
  }

  // ==========================================
  // MERCADO AURORA
  // ==========================================

  marketExterior(g, b) {
    const { x, y, w, h } = b;

    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      dark: 0x35554b,
      green: 0x43846a,
      greenLight: 0x68a887,
      cream: 0xf5dfb6,
      wall: 0xe5bd8d,
      wood: 0x956e4c,
      woodLight: 0xc29663,
      roof: 0x855d43,
      roofDark: 0x503d32,
      glass: 0x80c0d0,
      glassLight: 0xb4e5e5,
      white: 0xf8f5e7,
      gold: 0xf1d18c,
    };

    // ========================================
    // 1. ESTRUTURA DO MERCADO
    // ========================================

    r(x + 12, y + 14, w, h, T.dark, 0.24);
    r(x, y + 30, w, h - 30, T.wall);
    r(x + 8, y + 38, w - 16, h - 54, T.cream);

    for (const px of [x + 5, x + w - 17]) {
      r(px, y + 48, 12, h - 68, 0xd2ac81);
      r(px + 3, y + 52, 4, h - 76, 0xffedce, 0.6);
    }

    r(x + 15, y + 134, w - 30, 5, 0xd7b58d);

    // ========================================
    // 2. TELHADO
    // ========================================

    this.facadeRoof(g, x, y, w, T.roofDark, T.roof, T.woodLight);

    // ========================================
    // 3. LETREIRO
    // ========================================

    this.facadeSign(
      g,
      cx,
      y + 53,
      Math.min(w - 30, 270),
      "MERCADO AURORA",
      T.dark,
      T.green,
      13,
    );

    // ========================================
    // 4. VITRINES
    // ========================================

    const shopWindow = (wx) => {
      const wy = y + 121;

      this.facadeWindow(g, wx, wy, 71, 69, T.wood, T.glass, T.glassLight);

      // Produtos nas vitrines.
      r(wx + 6, wy + 53, 59, 5, T.wood);

      const productColors = [0xe6bb6e, 0x86b28a, 0xc28f73, 0xe9d39e];

      for (let i = 0; i < 4; i++) {
        const px = wx + 10 + i * 13;

        r(px, wy + 44, 9, 9, productColors[i]);
      }
    };

    shopWindow(x + 26);
    shopWindow(x + w - 103);

    // ========================================
    // 5. TOLDOS
    // ========================================

    const awning = (wx) => {
      const aw = 90;
      const ay = y + 110;

      r(wx - 3, ay - 3, aw + 6, 22, T.dark);
      r(wx, ay, aw, 16, T.white);

      for (let i = 0; i < 6; i++) {
        r(wx + i * 15, ay, 8, 16, T.green);
      }

      r(wx - 4, ay + 15, aw + 8, 5, T.dark);
    };

    awning(x + 16);
    awning(x + w - 106);

    // ========================================
    // 6. PORTA DE VIDRO
    // ========================================

    this.facadeDoor(
      g,
      cx,
      frontY,
      70,
      85,
      T.dark,
      T.wood,
      T.glass,
      T.woodLight,
    );

    // Marquise.
    r(cx - 53, frontY - 106, 106, 17, T.dark);
    r(cx - 49, frontY - 103, 98, 10, T.green);
    r(cx - 38, frontY - 93, 76, 3, T.gold);

    // ========================================
    // 7. BANCAS DE FRUTAS
    // ========================================

    const produceStand = (sx) => {
      const sy = frontY - 55;

      r(sx, sy + 14, 72, 29, T.wood);
      r(sx + 4, sy + 18, 64, 19, T.woodLight);

      for (let i = 0; i < 3; i++) {
        const bx = sx + 5 + i * 21;

        r(bx, sy + 17, 18, 17, T.wood);
        r(bx + 2, sy + 19, 14, 12, T.woodLight);
      }

      for (let i = 0; i < 5; i++) {
        const fx = sx + 8 + i * 12;

        r(fx, sy + 6, 9, 10, i % 2 === 0 ? 0xe5ae55 : 0x78a56a);

        r(fx + 3, sy + 3, 4, 5, T.green);
      }
    };

    produceStand(x + 18);
    produceStand(x + w - 90);

    // ========================================
    // 8. ILUMINAÇÃO
    // ========================================

    for (const lx of [x + 16, x + w - 16]) {
      r(lx - 6, frontY - 108, 12, 7, T.dark);
      r(lx - 3, frontY - 101, 6, 9, T.wood);
      r(lx - 6, frontY - 92, 12, 8, T.gold);
    }

    // ========================================
    // 9. ESCADARIA
    // ========================================

    this.facadeSteps(g, cx, frontY, [0x939b89, 0xc5cbb8, 0xe1e0cc]);

    this.facadeEntry(g, cx, frontY, T.dark, T.green);
  }

  // ==========================================
  // CASA DO PROTAGONISTA
  // ==========================================

  homeExterior(g, b) {
    const { x, y, w, h } = b;

    const cx = x + w / 2;
    const frontY = y + h;

    const r = (px, py, pw, ph, color, alpha = 1) =>
      this.rect(g, px, py, pw, ph, color, alpha);

    const T = {
      roof: 0xb76459,
      roofLight: 0xce8070,
      roofDark: 0x78463f,
      wall: 0xf0d4ad,
      cream: 0xffe7c5,
      wood: 0x8c6549,
      darkWood: 0x604638,
      lightWood: 0xb58a68,
      glass: 0x8bc6d4,
      glassLight: 0xbce6e8,
      green: 0x589967,
      leaf: 0x7fba7d,
      stone: 0xc8bea6,
      gold: 0xf2d7a0,
    };

    // ========================================
    // 1. PAREDES
    // ========================================

    r(x + 10, y + 12, w, h, 0x354c35, 0.19);

    r(x, y + 28, w, h - 28, T.wall);
    r(x + 7, y + 34, w - 14, h - 49, T.cream);

    for (const px of [x + 6, x + w - 14]) {
      r(px, y + 49, 8, h - 68, 0xe4c39c);
    }

    // ========================================
    // 2. TELHADO VERMELHO
    // ========================================

    this.facadeRoof(g, x, y, w, T.roofDark, T.roof, T.roofLight);

    // ========================================
    // 3. JANELAS COM PLANTAS
    // ========================================

    const homeWindow = (wx) => {
      const wy = y + 97;

      this.facadeWindow(g, wx, wy, 55, 54, T.wood, T.glass, T.glassLight);

      r(wx - 2, wy + 58, 59, 10, T.wood);

      for (let i = 0; i < 4; i++) {
        const fx = wx + 4 + i * 13;

        r(fx, wy + 54, 10, 6, T.green);
        r(fx + 2, wy + 51, 7, 6, T.leaf);
      }
    };

    homeWindow(x + 28);
    homeWindow(x + w - 83);

    // ========================================
    // 4. PORTA DE MADEIRA
    // ========================================

    const doorW = 49;
    const doorH = 68;

    const doorX = cx - doorW / 2;
    const doorY = frontY - doorH;

    r(doorX - 5, doorY - 6, doorW + 10, doorH + 6, T.darkWood);

    r(doorX - 2, doorY - 3, doorW + 4, doorH + 3, T.lightWood);

    r(doorX, doorY, doorW, doorH, T.wood);

    r(doorX + 7, doorY + 8, doorW - 14, 33, T.lightWood);

    r(doorX + 10, doorY + 11, doorW - 20, 27, 0xbf9773);

    r(doorX + 7, doorY + 48, doorW - 14, 13, T.darkWood, 0.25);

    r(doorX + doorW - 10, doorY + 39, 4, 5, T.gold);

    // ========================================
    // 5. ARANDELA
    // ========================================

    const lampX = cx + 43;
    const lampY = frontY - 115;

    r(lampX - 8, lampY - 7, 16, 20, 0x9c7657);
    r(lampX - 5, lampY - 4, 10, 14, T.darkWood);
    r(lampX - 2, lampY + 4, 4, 10, T.wood);
    r(lampX - 8, lampY + 11, 16, 12, T.darkWood);
    r(lampX - 5, lampY + 13, 10, 8, T.gold);
    r(lampX - 3, lampY + 15, 6, 4, 0xfff3ca);
    r(lampX - 10, lampY + 9, 20, 4, T.lightWood);

    // ========================================
    // 6. VASOS
    // ========================================

    this.facadePlant(g, cx - 108, frontY, T.wood, T.green, T.leaf);

    this.facadePlant(g, cx + 108, frontY, T.wood, T.green, T.leaf);

    // ========================================
    // 7. ENTRADA
    // ========================================

    this.facadeSteps(g, cx, frontY, [0xa59a83, T.stone, 0xe4d8bb]);

    this.facadeEntry(g, cx, frontY, T.darkWood, T.green);
  }

  // ==========================================
  // JANELA PADRÃO
  // ==========================================

  window(g, x, y) {
    const r = (px, py, w, h, color, alpha = 1) =>
      this.rect(g, px, py, w, h, color, alpha);

    r(x - 5, y - 5, 48, 51, 0xf6eee0);
    r(x, y, 38, 39, 0x6ab7d0);

    r(x + 3, y + 3, 9, 12, 0xb9eaf3);
    r(x + 25, y + 5, 6, 16, 0x92d8e8);

    r(x + 17, y, 4, 39, 0x3e687f);
    r(x, y + 18, 38, 4, 0x3e687f);

    r(x - 7, y + 39, 52, 8, 0xb6b5aa);

    r(x - 3, y + 47, 44, 9, 0x986a4d);
    r(x + 2, y + 42, 9, 7, 0x53a56a);
    r(x + 16, y + 40, 10, 9, 0x3f985f);
    r(x + 30, y + 42, 8, 7, 0x69b879);
  }

  // ==========================================
  // VASOS DECORATIVOS
  // ==========================================

  planter(g, x, y) {
    this.rect(g, x, y + 8, 20, 16, 0xa77350);
    this.rect(g, x - 2, y + 6, 24, 6, 0xc79164);

    this.rect(g, x + 4, y - 4, 5, 12, 0x377f4e);
    this.rect(g, x + 10, y - 8, 6, 16, 0x53a968);
    this.rect(g, x + 15, y - 1, 4, 10, 0x418a56);
    this.rect(g, x + 11, y - 9, 5, 5, 0xf5bdbe);
  }

  // ==========================================
  // ÁRVORES DA CIDADE
  // ==========================================

  tree(x, y, variant = 0) {
    const g = this.graphics();

    const r = (px, py, w, h, color) => this.rect(g, px, py, w, h, color);

    g.fillStyle(0x183c30, 0.23);
    g.fillEllipse(x, y + 5, 58, 17);

    // Tronco.
    r(x - 8, y - 39, 16, 47, 0x74513b);
    r(x - 3, y - 35, 5, 28, 0xa67851);

    const dark = variant % 2 ? 0x286946 : 0x306c46;
    const mid = variant % 2 ? 0x439758 : 0x4c9f60;

    // Copa.
    r(x - 24, y - 72, 48, 39, dark);
    r(x - 34, y - 59, 68, 27, dark);

    r(x - 27, y - 78, 54, 37, mid);
    r(x - 29, y - 60, 58, 21, mid);

    // Reflexos da folhagem.
    r(x - 17, y - 71, 17, 9, 0x72bc78);
    r(x + 8, y - 53, 14, 8, 0x69b977);

    // Colisão.
    this.scene.addObstacle(x - 12, y - 13, 24, 24);
  }

  // ==========================================
  // PRAÇA CENTRAL — VERSÃO 4.0
  // ==========================================

  plaza() {
    const g = this.graphics();

    const r = (x, y, w, h, color, alpha = 1) =>
      this.rect(g, x, y, w, h, color, alpha);

    const P = {
      shadow: 0x64775a,
      stoneDark: 0x9d927c,
      stone: 0xc4b69a,
      stoneLight: 0xe6dac0,
      stoneHighlight: 0xf5ead5,
      grassDark: 0x5d9c65,
      grass: 0x83bf78,
      grassLight: 0x9bd18b,
      fountainDark: 0x445d71,
      fountainStone: 0x819aa5,
      waterDark: 0x338da9,
      water: 0x68cde8,
      waterLight: 0xa6edfa,
    };

    // ========================================
    // 1. BASE EXTERNA
    // ========================================

    r(75, 960, 490, 152, P.shadow, 0.42);

    r(70, 953, 490, 155, P.stoneDark);
    r(76, 959, 478, 143, P.stone);
    r(82, 965, 466, 131, P.stoneLight);

    // Contorno de pedra.
    r(76, 959, 478, 4, P.stoneHighlight);
    r(76, 1098, 478, 4, 0x958873);

    // ========================================
    // 2. JARDINS SIMÉTRICOS
    // ========================================

    const gardens = [
      [95, 975, 143, 47],
      [372, 975, 161, 47],
      [95, 1041, 143, 42],
      [372, 1041, 161, 42],
    ];

    for (const [x, y, w, h] of gardens) {
      r(x - 3, y - 3, w + 6, h + 6, P.stoneDark);
      r(x, y, w, h, P.grassDark);
      r(x + 4, y + 4, w - 8, h - 8, P.grass);
      r(x + 9, y + 7, w - 18, 4, P.grassLight, 0.6);
    }

    // ========================================
    // 3. CAMINHOS DE PEDRA
    // ========================================

    // Caminho horizontal.
    r(84, 1022, 462, 19, P.stoneDark);
    r(84, 1025, 462, 13, P.stoneLight);

    // Caminho vertical.
    r(292, 966, 26, 128, P.stoneDark);
    r(295, 966, 20, 128, P.stoneLight);

    // Divisões do pavimento.
    for (let x = 90; x < 540; x += 23) {
      if (x > 238 && x < 373) continue;

      r(x, 1026, 2, 11, 0xb4a68b, 0.55);
    }

    for (let y = 970; y < 1090; y += 19) {
      if (y > 985 && y < 1065) continue;

      r(296, y, 18, 2, 0xb4a68b, 0.5);
    }

    // ========================================
    // 4. CHAFARIZ OCTOGONAL
    // ========================================

    const cx = 305;
    const cy = 1026;

    // Sombra.
    r(cx - 66, cy - 30, 132, 73, P.shadow, 0.4);

    // Estrutura octogonal.
    r(cx - 49, cy - 42, 98, 96, P.fountainDark);
    r(cx - 61, cy - 30, 122, 72, P.fountainDark);

    // Bordas de pedra.
    r(cx - 49, cy - 42, 98, 10, P.fountainStone);
    r(cx - 61, cy - 30, 12, 72, P.fountainStone);
    r(cx + 49, cy - 30, 12, 72, P.fountainStone);
    r(cx - 49, cy + 42, 98, 12, P.fountainStone);

    // Água escura.
    r(cx - 45, cy - 33, 90, 78, P.waterDark);
    r(cx - 55, cy - 25, 110, 62, P.waterDark);

    // Água clara.
    r(cx - 41, cy - 29, 82, 70, P.water);
    r(cx - 51, cy - 21, 102, 54, P.water);

    // Reflexos da água.
    r(cx - 43, cy - 17, 22, 4, P.waterLight, 0.8);
    r(cx + 18, cy - 21, 24, 4, P.waterLight, 0.7);
    r(cx - 30, cy + 23, 19, 4, P.waterLight, 0.7);
    r(cx + 19, cy + 17, 17, 4, P.waterLight, 0.6);

    // ========================================
    // 5. PEDESTAL CENTRAL
    // ========================================

    r(cx - 20, cy + 10, 40, 16, 0x6d8997);
    r(cx - 17, cy + 7, 34, 13, 0xc2d7da);

    r(cx - 8, cy - 14, 16, 25, 0xb4cbd2);
    r(cx - 5, cy - 17, 10, 29, 0xe5f2ed);

    // Taça superior.
    r(cx - 22, cy - 20, 44, 7, 0x7897a8);
    r(cx - 18, cy - 24, 36, 7, 0xe4e9de);
    r(cx - 12, cy - 28, 24, 5, 0xc6dcd9);

    // Jato central.
    r(cx - 3, cy - 47, 6, 20, P.waterLight);
    r(cx - 7, cy - 45, 3, 9, 0xc6f6ff);
    r(cx + 5, cy - 43, 3, 9, 0xc6f6ff);

    // Água escorrendo.
    r(cx - 24, cy - 13, 4, 15, P.waterLight);
    r(cx + 20, cy - 13, 4, 15, P.waterLight);

    // Pequenos respingos.
    for (const [sx, sy] of [
      [-34, -12],
      [33, -9],
      [-28, 21],
      [29, 19],
      [-8, 31],
      [11, -31],
    ]) {
      r(cx + sx, cy + sy, 5, 3, 0xd7faff, 0.85);
    }

    // ========================================
    // 6. BANCOS DE MADEIRA
    // ========================================

    this.bench(g, 160, 1010);
    this.bench(g, 450, 1010);
    this.bench(g, 160, 1050);
    this.bench(g, 450, 1050);

    // ========================================
    // 7. CANTEIROS FLORIDOS
    // ========================================

    this.plazaFlowerBed(g, 114, 979, 112, 17);
    this.plazaFlowerBed(g, 393, 979, 124, 17);

    this.plazaFlowerBed(g, 114, 1062, 112, 17);
    this.plazaFlowerBed(g, 393, 1062, 124, 17);

    // ========================================
    // 8. ARBUSTOS ORNAMENTAIS
    // ========================================

    this.plazaBush(g, 102, 1004);
    this.plazaBush(g, 216, 1004);
    this.plazaBush(g, 379, 1004);
    this.plazaBush(g, 506, 1004);

    // ========================================
    // 9. POSTES DECORATIVOS
    // ========================================

    this.plazaLamp(g, 89, 1003);
    this.plazaLamp(g, 529, 1003);

    this.plazaLamp(g, 89, 1061);
    this.plazaLamp(g, 529, 1061);

    // ========================================
    // 10. IDENTIFICAÇÃO DA PRAÇA
    // ========================================

    r(233, 1074, 144, 24, 0x6e665a);
    r(237, 1077, 136, 17, 0x356354);
    r(241, 1078, 128, 2, 0x8cc9a2);

    this.label(305, 1085, "PRAÇA CENTRAL", 11, "#fff7df");
  }

  // ==========================================
  // BANCO DE PRAÇA
  // ==========================================

  bench(g, x, y) {
    const r = (px, py, w, h, color) => this.rect(g, px, py, w, h, color);

    // Sombra.
    r(x - 29, y + 4, 58, 20, 0x536b4e);

    // Estrutura metálica.
    r(x - 26, y - 12, 52, 28, 0x4a5053);

    // Encosto.
    r(x - 25, y - 15, 50, 12, 0x6a4935);

    for (let i = 0; i < 3; i++) {
      r(x - 22, y - 12 + i * 4, 44, 2, 0xb88253);
    }

    // Assento.
    r(x - 28, y, 56, 13, 0x62442f);
    r(x - 25, y + 2, 50, 4, 0xc38d5b);
    r(x - 25, y + 8, 50, 3, 0xa57449);

    // Pés.
    r(x - 21, y + 13, 6, 10, 0x4d5558);
    r(x + 15, y + 13, 6, 10, 0x4d5558);
  }

  // ==========================================
  // CANTEIRO FLORIDO
  // ==========================================

  plazaFlowerBed(g, x, y, w, h) {
    const r = (px, py, pw, ph, color) => this.rect(g, px, py, pw, ph, color);

    r(x, y, w, h, 0x94775a);
    r(x + 3, y + 3, w - 6, h - 6, 0x477d4e);
    r(x + 5, y + 4, w - 10, h - 8, 0x67a768);

    const colors = [0xffd58e, 0xf2a6bd, 0xcda5f0, 0xffedb3];

    const count = Math.floor((w - 18) / 15);

    for (let i = 0; i < count; i++) {
      const fx = x + 10 + i * 15;
      const fy = y + 8;

      // Folhagem.
      r(fx - 3, fy + 1, 10, 6, 0x39834f);

      // Flor.
      r(fx, fy - 4, 7, 7, colors[i % colors.length]);
      r(fx + 2, fy - 2, 3, 3, 0xfff8d3);
    }
  }

  // ==========================================
  // POSTE ORNAMENTAL
  // ==========================================

  plazaLamp(g, x, y) {
    const r = (px, py, w, h, color, alpha = 1) =>
      this.rect(g, px, py, w, h, color, alpha);

    // Base.
    r(x - 7, y + 12, 14, 5, 0x4c5558);

    // Haste.
    r(x - 3, y - 23, 6, 36, 0x435762);
    r(x - 1, y - 20, 2, 30, 0x879a9b);

    // Lanterna.
    r(x - 11, y - 40, 22, 20, 0x2e444d);
    r(x - 8, y - 37, 16, 14, 0xffdf98);
    r(x - 5, y - 34, 10, 8, 0xfff2c5);

    // Tampa.
    r(x - 13, y - 43, 26, 5, 0x34484d);
    r(x - 8, y - 47, 16, 4, 0x52636a);

    // Luz ambiente.
    r(x - 17, y - 24, 34, 5, 0xffdf98, 0.17);
  }

  // ==========================================
  // ARBUSTO ORNAMENTAL
  // ==========================================

  plazaBush(g, x, y) {
    const r = (px, py, w, h, color) => this.rect(g, px, py, w, h, color);

    r(x - 12, y - 4, 24, 14, 0x397749);
    r(x - 9, y - 9, 18, 14, 0x4c9958);
    r(x - 5, y - 12, 13, 10, 0x78c27b);
    r(x - 5, y - 8, 5, 3, 0xa9de95);
  }

  // ==========================================
  // MOBILIÁRIO URBANO
  // ==========================================

  details() {
    const g = this.graphics();

    const r = (x, y, w, h, color) => this.rect(g, x, y, w, h, color);

    // Jardins.
    const gardens = [
      [130, 396],
      [455, 409],
      [1410, 440],
      [1110, 996],
    ];

    for (const [x, y] of gardens) {
      r(x, y, 95, 30, 0xb6a07d);
      r(x + 4, y + 4, 87, 22, 0x579e59);

      for (let i = 0; i < 5; i++) {
        this.flower(g, x + 11 + i * 17, y + 7, i % 2 ? 0xf4aeb9 : 0xffd791);
      }
    }

    // Postes.
    const lamps = [
      [660, 130],
      [940, 365],
      [660, 710],
      [940, 950],
    ];

    for (const [x, y] of lamps) {
      r(x - 3, y - 48, 6, 58, 0x53616a);
      r(x - 15, y - 55, 30, 12, 0x3e515d);
      r(x - 10, y - 51, 20, 6, 0xffe5aa);

      this.scene.addObstacle(x - 6, y - 5, 12, 12);
    }

    // Ponto de ônibus.
    const bx = 960;
    const by = 470;

    r(bx, by - 57, 125, 11, 0x386a75);
    r(bx + 5, by - 46, 6, 53, 0x728b93);
    r(bx + 114, by - 46, 6, 53, 0x728b93);

    r(bx + 13, by - 40, 100, 32, 0xb1e1ea);
    r(bx + 16, by - 36, 94, 24, 0x8bcbd9);

    // Banco.
    r(bx + 22, by - 6, 80, 8, 0x8a6248);
    r(bx + 28, by + 2, 5, 12, 0x4e5c63);
    r(bx + 91, by + 2, 5, 12, 0x4e5c63);

    this.label(bx + 64, by - 69, "PONTO DE ÔNIBUS", 11);

    // Placas.
    this.sign(g, 650, 400, "CENTRO");
    this.sign(g, 945, 780, "TECNOLOGIA");

    // Lixeiras.
    const trashBins = [
      [980, 940],
      [1430, 690],
    ];

    for (const [x, y] of trashBins) {
      r(x, y, 18, 25, 0x346d66);
      r(x - 2, y - 4, 22, 6, 0x214f50);
      r(x + 4, y + 7, 10, 3, 0x8fc2a1);
    }
  }

  sign(g, x, y, value) {
    this.rect(g, x - 3, y, 6, 45, 0x596873);
    this.rect(g, x - 47, y - 25, 94, 28, 0x285f59);
    this.rect(g, x - 47, y - 25, 94, 3, 0x7ac6a7);

    this.label(x, y - 10, value, 11);
  }

  // ==========================================
  // MONTAGEM DA CIDADE ORIGINAL
  // ==========================================

  render() {
    // 1. Terreno natural.
    this.grass();

    // 2. Ruas.
    this.roads();

    // 3. Construções.
    for (const building of this.scene.buildings) {
      this.building(building);
    }

    // 4. Praça central.
    this.plaza();

    // 5. Árvores.
    const trees = [
      [100, 180],
      [475, 190],
      [535, 365],
      [90, 680],
      [480, 730],
      [540, 900],
      [110, 920],
      [590, 1050],
      [965, 130],
      [1340, 120],
      [1480, 670],
      [1370, 910],
      [990, 980],
      [1490, 1020],
      [580, 130],
      [70, 370],
      [1540, 410],
      [1350, 1040],
    ];

    trees.forEach(([x, y], index) => {
      this.tree(x, y, index);
    });

    // 6. Detalhes urbanos.
    this.details();

    // 7. Identificação da cidade.
    this.label(800, 689, "NOVA AURORA • BRASIL", 15, "#fff6d7");
  }
}
