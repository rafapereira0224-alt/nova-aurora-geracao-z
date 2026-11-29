
import Phaser from "phaser";

/*
 * GERAÇÃO Z: NOVOS CAMINHOS
 * MENU PRINCIPAL — EDIÇÃO POLIDA
 *
 * Resolução lógica: 800 × 600
 * Compatível com PhaserGame.jsx atual.
 *
 * Melhorias:
 * - Interface mais limpa e profissional
 * - Título com acabamento refinado
 * - Etiqueta Nova Aurora redesenhada
 * - Botão JOGAR animado
 * - Controles organizados no rodapé
 * - Cenário urbano detalhado
 * - Nuvens e pequenos efeitos ambientais
 * - Transição suave para BootScene
 */

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    this.W = 800;
    this.H = 600;

    this.starting = false;
    this.clouds = [];
    this.ambientLights = [];

    this.cameras.main.setBackgroundColor("#8acbe5");
    this.cameras.main.setRoundPixels(true);

    // Ordem dos elementos do cenário
    this.drawSky();
    this.drawMountains();
    this.drawSkyline();
    this.drawNeighborhood();
    this.drawStreetDetails();
    this.drawRoad();

    // Ambiente animado
    this.createAmbientEffects();

    // Interface principal
    this.createLocationBadge();
    this.createHeader();
    this.createPlayButton();
    this.createFooter();

    // Teclas
    this.enterKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ENTER
    );

    this.spaceKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    // Entrada suave
    this.cameras.main.fadeIn(450, 7, 18, 28);
  }

  // ======================================
  // FUNÇÕES AUXILIARES
  // ======================================

  rect(g, x, y, w, h, color, alpha = 1) {
    g.fillStyle(color, alpha);
    g.fillRect(
      Math.round(x),
      Math.round(y),
      Math.round(w),
      Math.round(h)
    );
  }

  text(
    x,
    y,
    content,
    size = 14,
    color = "#ffffff",
    options = {}
  ) {
    return this.add.text(x, y, content, {
      fontFamily: "Arial, sans-serif",
      fontSize: `${size}px`,
      fontStyle: "bold",
      color,
      resolution: 3,
      ...options,
    });
  }

  centeredText(x, y, content, size, color, options = {}) {
    return this.text(
      x,
      y,
      content,
      size,
      color,
      options
    ).setOrigin(0.5);
  }

  // ======================================
  // CÉU
  // ======================================

  drawSky() {
    const g = this.add.graphics();

    const colors = [
      0x69b5d7,
      0x75bfdd,
      0x83c8e2,
      0x92d0e5,
      0xa7d8e8,
      0xb8dfe9,
    ];

    for (let i = 0; i < colors.length; i++) {
      this.rect(
        g,
        0,
        i * 73,
        800,
        75,
        colors[i]
      );
    }

    // Sol e brilho
    g.fillStyle(0xffe7a1, 0.12);
    g.fillCircle(677, 112, 72);

    g.fillStyle(0xffe7a1, 0.22);
    g.fillCircle(677, 112, 51);

    g.fillStyle(0xffe6aa);
    g.fillCircle(677, 112, 27);

    g.fillStyle(0xfff7dc);
    g.fillCircle(671, 106, 9);

    // Nuvens
    this.createCloud(70, 85, 1);
    this.createCloud(410, 73, 0.72);
    this.createCloud(722, 180, 0.9);
    this.createCloud(260, 165, 0.55);

    // Pássaros ao fundo
    g.lineStyle(2, 0x527c8d, 0.7);

    for (const [x, y] of [
      [575, 120],
      [604, 144],
      [540, 168],
    ]) {
      g.lineBetween(x - 8, y - 3, x, y + 3);
      g.lineBetween(x, y + 3, x + 8, y - 3);
    }
  }

  createCloud(x, y, scale = 1) {
    const cloud = this.add.container(x, y);

    const shadow = this.add.graphics();
    const white = this.add.graphics();

    const r = (target, px, py, w, h, color) => {
      this.rect(
        target,
        px * scale,
        py * scale,
        w * scale,
        h * scale,
        color
      );
    };

    r(shadow, 0, 16, 90, 23, 0x73a9bc);
    r(shadow, 17, 5, 48, 30, 0x73a9bc);

    r(white, 0, 10, 90, 22, 0xf6fbf9);
    r(white, 15, 0, 50, 28, 0xf6fbf9);
    r(white, 60, 7, 27, 17, 0xf6fbf9);
    r(white, 7, 26, 74, 5, 0xe0eff1);

    cloud.add([shadow, white]);
    cloud.setAlpha(0.85);

    this.clouds.push({
      container: cloud,
      speed: Phaser.Math.FloatBetween(2, 5),
    });
  }

  // ======================================
  // MONTANHAS
  // ======================================

  drawMountains() {
    const g = this.add.graphics();

    const mountain = (points, color) => {
      g.fillStyle(color);
      g.beginPath();

      g.moveTo(
        points[0][0],
        points[0][1]
      );

      for (let i = 1; i < points.length; i++) {
        g.lineTo(points[i][0], points[i][1]);
      }

      g.closePath();
      g.fillPath();
    };

    mountain(
      [
        [0, 328],
        [0, 260],
        [115, 155],
        [245, 306],
        [330, 355],
        [0, 355],
      ],
      0x7da9a4
    );

    mountain(
      [
        [150, 355],
        [355, 134],
        [575, 355],
      ],
      0x709a9c
    );

    mountain(
      [
        [418, 355],
        [630, 167],
        [800, 322],
        [800, 355],
      ],
      0x83aaa0
    );

    // Sombras das montanhas
    mountain(
      [
        [355, 134],
        [575, 355],
        [355, 355],
      ],
      0x658e93
    );

    mountain(
      [
        [630, 167],
        [800, 322],
        [800, 355],
        [650, 355],
      ],
      0x72999a
    );

    // Linha da vegetação distante
    this.rect(
      g,
      0,
      340,
      800,
      90,
      0x82b997
    );

    for (let x = 0; x < 800; x += 17) {
      const height = 10 + ((x * 7) % 19);

      this.rect(
        g,
        x,
        335 - height,
        14,
        height + 25,
        x % 3 ? 0x609482 : 0x709f87
      );
    }
  }

  // ======================================
  // CIDADE AO FUNDO
  // ======================================

  drawSkyline() {
    const g = this.add.graphics();

    const buildings = [
      [0, 277, 43, 115],
      [47, 249, 51, 143],
      [101, 289, 37, 103],
      [143, 258, 55, 134],
      [202, 298, 43, 94],
      [248, 235, 56, 157],
      [308, 264, 44, 128],
      [358, 244, 60, 148],
      [424, 274, 48, 118],
      [478, 222, 62, 170],
      [547, 265, 51, 127],
      [605, 238, 48, 154],
      [658, 277, 52, 115],
      [716, 244, 41, 148],
      [764, 276, 36, 116],
    ];

    const colors = [
      0x547d8a,
      0x5b8794,
      0x648e99,
      0x4f7786,
    ];

    buildings.forEach(([x, y, w, h], index) => {
      this.rect(
        g, x, y, w, h,
        colors[index % colors.length]
      );

      this.rect(
        g,
        x + w - 5,
        y,
        5,
        h,
        0x426676
      );

      // Acabamento superior
      this.rect(
        g,
        x + 3,
        y - 4,
        w - 6,
        4,
        0x527584
      );

      // Janelas
      for (let wy = y + 12; wy < y + h - 9; wy += 16) {
        for (let wx = x + 8; wx < x + w - 6; wx += 12) {
          const lit =
            (wx + wy + index * 5) % 6 === 0;

          this.rect(
            g,
            wx,
            wy,
            6,
            8,
            lit ? 0xf8d68c : 0x9acbd9
          );

          this.rect(
            g,
            wx + 4,
            wy,
            2,
            8,
            0x527e93
          );
        }
      }

      // Antenas
      if (index % 4 === 1) {
        this.rect(
          g,
          x + w / 2,
          y - 17,
          3,
          17,
          0x486879
        );

        this.rect(
          g,
          x + w / 2 - 4,
          y - 17,
          11,
          3,
          0x587989
        );
      }
    });
  }

  // ======================================
  // BAIRRO PRINCIPAL
  // ======================================

  drawNeighborhood() {
    const ground = this.add.graphics();

    this.rect(
      ground,
      0,
      388,
      800,
      102,
      0x78b868
    );

    for (let x = 0; x < 800; x += 25) {
      this.rect(
        ground,
        x + 7,
        415 + ((x * 3) % 18),
        3,
        6,
        0x5c9d5b
      );
    }

    const buildings = [
      {
        x: 42,
        y: 281,
        w: 142,
        h: 189,
        wall: 0xe6b987,
        shadow: 0xc99567,
        roof: 0xa64f4b,
        roofDark: 0x7c403d,
        style: "home",
        label: "RESIDÊNCIAS",
      },
      {
        x: 222,
        y: 248,
        w: 158,
        h: 222,
        wall: 0xbfd7df,
        shadow: 0x95b6c5,
        roof: 0x507c9d,
        roofDark: 0x385a78,
        style: "office",
        label: "CENTRO",
      },
      {
        x: 421,
        y: 267,
        w: 157,
        h: 203,
        wall: 0xf0cea1,
        shadow: 0xd4a978,
        roof: 0xbd7650,
        roofDark: 0x985c43,
        style: "shop",
        label: "COMÉRCIO",
      },
      {
        x: 620,
        y: 289,
        w: 153,
        h: 181,
        wall: 0xb9d2c0,
        shadow: 0x93b6a6,
        roof: 0x618870,
        roofDark: 0x436c58,
        style: "cafe",
        label: "CAFÉ AURORA",
      },
    ];

    buildings.forEach((building) => {
      this.drawBuilding(building);
    });
  }

  // ======================================
  // DESENHO DOS PRÉDIOS
  // ======================================

  drawBuilding(b) {
    const g = this.add.graphics();

    // Sombra no terreno
    this.rect(
      g,
      b.x + 10,
      b.y + b.h + 3,
      b.w + 8,
      8,
      0x355c45,
      0.32
    );

    // Corpo
    this.rect(
      g,
      b.x,
      b.y + 13,
      b.w,
      b.h - 13,
      b.wall
    );

    // Lateral
    this.rect(
      g,
      b.x + b.w - 12,
      b.y + 13,
      12,
      b.h - 13,
      b.shadow
    );

    // Rodapé
    this.rect(
      g,
      b.x,
      b.y + b.h - 12,
      b.w,
      12,
      b.shadow
    );

    // Telhado
    this.rect(
      g,
      b.x - 7,
      b.y - 14,
      b.w + 14,
      28,
      b.roofDark
    );

    this.rect(
      g,
      b.x - 7,
      b.y - 22,
      b.w + 14,
      23,
      b.roof
    );

    this.rect(
      g,
      b.x - 5,
      b.y + 1,
      b.w + 10,
      5,
      0xffffff,
      0.13
    );

    // Textura do telhado
    for (let x = b.x + 7; x < b.x + b.w - 9; x += 24) {
      this.rect(
        g,
        x,
        b.y - 15,
        14,
        2,
        b.roofDark,
        0.46
      );
    }

    // Textura das paredes
    for (
      let y = b.y + 27;
      y < b.y + b.h - 17;
      y += 27
    ) {
      this.rect(
        g,
        b.x + 7,
        y,
        b.w - 25,
        2,
        0xffffff,
        0.08
      );
    }

    if (
      b.style === "shop" ||
      b.style === "cafe"
    ) {
      this.drawStorefront(g, b);
    } else {
      this.drawResidentialFacade(g, b);
    }

    // Placa comercial
    this.rect(
      g,
      b.x + 17,
      b.y + 14,
      b.w - 45,
      20,
      b.roofDark
    );

    this.centeredText(
      b.x + (b.w - 10) / 2,
      b.y + 24,
      b.label,
      b.style === "home" ? 9 : 10,
      "#fff8e6"
    );
  }

  // ======================================
  // FACHADA RESIDENCIAL
  // ======================================

  drawResidentialFacade(g, b) {
    this.drawWindow(
      g,
      b.x + 23,
      b.y + 54,
      30,
      34,
      true
    );

    this.drawWindow(
      g,
      b.x + b.w - 59,
      b.y + 54,
      30,
      34,
      false
    );

    if (b.h > 200) {
      this.drawWindow(
        g,
        b.x + 23,
        b.y + 117,
        30,
        34,
        false
      );

      this.drawWindow(
        g,
        b.x + b.w - 59,
        b.y + 117,
        30,
        34,
        true
      );
    }

    // Varanda
    const balconyY =
      b.y + (b.h > 200 ? 164 : 115);

    this.rect(
      g,
      b.x + 12,
      balconyY + 24,
      b.w - 34,
      7,
      0x817f79
    );

    for (
      let x = b.x + 18;
      x < b.x + b.w - 21;
      x += 14
    ) {
      this.rect(
        g,
        x,
        balconyY + 4,
        3,
        22,
        0x657d83
      );
    }

    this.drawDoor(
      g,
      b.x + b.w / 2 - 20,
      b.y + b.h - 61,
      40,
      61,
      b.style === "office"
        ? 0x537e8b
        : 0x8b5b42
    );

    this.drawPlanter(
      g,
      b.x + 13,
      b.y + b.h - 28
    );

    this.drawPlanter(
      g,
      b.x + b.w - 32,
      b.y + b.h - 28
    );
  }

  // ======================================
  // COMÉRCIO E CAFÉ
  // ======================================

  drawStorefront(g, b) {
    this.drawWindow(
      g,
      b.x + 23,
      b.y + 51,
      33,
      33
    );

    this.drawWindow(
      g,
      b.x + b.w - 65,
      b.y + 51,
      33,
      33,
      true
    );

    const vy = b.y + b.h - 88;

    // Moldura da vitrine
    this.rect(
      g,
      b.x + 18,
      vy,
      b.w - 36,
      67,
      0xf5f1df
    );

    // Vidro
    this.rect(
      g,
      b.x + 23,
      vy + 5,
      b.w - 46,
      56,
      0x7db9c6
    );

    // Divisão central
    this.rect(
      g,
      b.x + b.w / 2 - 2,
      vy + 5,
      4,
      56,
      0x426c7f
    );

    // Reflexos
    this.rect(
      g,
      b.x + 27,
      vy + 9,
      13,
      21,
      0xc9f2ec,
      0.68
    );

    this.rect(
      g,
      b.x + 50,
      vy + 9,
      5,
      32,
      0xe4faf2,
      0.42
    );

    // Toldo
    this.rect(
      g,
      b.x + 9,
      vy - 16,
      b.w - 18,
      20,
      b.roofDark
    );

    for (
      let x = b.x + 10;
      x < b.x + b.w - 12;
      x += 24
    ) {
      this.rect(
        g,
        x,
        vy - 16,
        12,
        20,
        0xf6e7d1
      );
    }

    this.drawDoor(
      g,
      b.x + b.w / 2 - 18,
      b.y + b.h - 66,
      36,
      66,
      0x587d82
    );

    this.drawPlanter(
      g,
      b.x + 8,
      b.y + b.h - 27
    );

    this.drawPlanter(
      g,
      b.x + b.w - 27,
      b.y + b.h - 27
    );
  }

  // ======================================
  // JANELAS
  // ======================================

  drawWindow(g, x, y, w, h, light = false) {
    // Sombra
    this.rect(
      g,
      x - 4,
      y - 4,
      w + 8,
      h + 10,
      0x77949a
    );

    // Moldura
    this.rect(
      g,
      x - 3,
      y - 5,
      w + 6,
      h + 7,
      0xf3f0df
    );

    // Vidro
    this.rect(
      g,
      x + 2,
      y,
      w - 4,
      h - 3,
      light ? 0xf5d79a : 0x79bed2
    );

    // Reflexo
    this.rect(
      g,
      x + 4,
      y + 3,
      6,
      h - 11,
      light ? 0xffedc2 : 0xb8e7ed
    );

    // Divisão
    this.rect(
      g,
      x + Math.floor(w / 2) - 1,
      y,
      3,
      h - 3,
      0x4b778c
    );

    // Peitoril
    this.rect(
      g,
      x - 6,
      y + h,
      w + 12,
      5,
      0xc6c2af
    );
  }

  // ======================================
  // PORTAS
  // ======================================

  drawDoor(g, x, y, w, h, color) {
    this.rect(
      g,
      x - 4,
      y - 4,
      w + 8,
      h + 4,
      0xf0e5d2
    );

    this.rect(g, x, y, w, h, color);

    this.rect(
      g,
      x + 4,
      y + 5,
      w - 8,
      Math.floor(h * 0.45),
      0xffffff,
      0.12
    );

    this.rect(
      g,
      x + w - 10,
      y + Math.floor(h * 0.55),
      4,
      4,
      0xffd987
    );
  }

  // ======================================
  // VASOS
  // ======================================

  drawPlanter(g, x, y) {
    this.rect(g, x, y + 13, 20, 15, 0xa87051);
    this.rect(g, x - 2, y + 11, 24, 5, 0xc58d63);

    this.rect(g, x + 3, y + 2, 5, 13, 0x317b48);
    this.rect(g, x + 9, y - 4, 6, 20, 0x4f9b5d);
    this.rect(g, x + 15, y + 3, 4, 12, 0x3a8a52);

    this.rect(g, x + 7, y - 6, 5, 5, 0xf3a7a2);
    this.rect(g, x + 13, y - 8, 5, 5, 0xf2d48d);
  }

  // ======================================
  // DETALHES URBANOS
  // ======================================

  drawStreetDetails() {
    const g = this.add.graphics();

    // Árvores
    this.drawTree(g, 14, 458, 0);
    this.drawTree(g, 201, 465, 1);
    this.drawTree(g, 403, 463, 0);
    this.drawTree(g, 598, 466, 1);
    this.drawTree(g, 791, 461, 0);

    // Bancos
    this.drawBench(g, 197, 473);
    this.drawBench(g, 585, 475);

    // Postes
    this.drawLamp(g, 32, 484);
    this.drawLamp(g, 768, 484);

    // Placa
    this.rect(
      g,
      389,
      430,
      4,
      62,
      0x526570
    );

    this.rect(
      g,
      374,
      421,
      34,
      24,
      0x237e8c
    );

    this.rect(
      g,
      378,
      425,
      26,
      16,
      0xe0f1eb
    );

    this.centeredText(
      391,
      433,
      "P",
      14,
      "#287688"
    );

    // Pedestres
    this.drawPerson(g, 355, 482, 0x8767a4);
    this.drawPerson(g, 693, 485, 0xe3a047);

    // Flores
    for (const x of [105, 291, 486, 689]) {
      for (let i = 0; i < 3; i++) {
        const fx = x + i * 9;

        this.rect(
          g,
          fx,
          471,
          3,
          8,
          0x348754
        );

        this.rect(
          g,
          fx - 2,
          468,
          7,
          6,
          i % 2 ? 0xf4cf8e : 0xf1a4ac
        );
      }
    }
  }

  // ======================================
  // ÁRVORES
  // ======================================

  drawTree(g, x, y, variant = 0) {
    g.fillStyle(0x315941, 0.25);
    g.fillEllipse(x, y + 2, 40, 11);

    this.rect(
      g,
      x - 5,
      y - 59,
      10,
      63,
      0x76523e
    );

    this.rect(
      g,
      x - 2,
      y - 51,
      3,
      39,
      0xa67956
    );

    const dark = variant ? 0x2d7250 : 0x286a4b;
    const mid = variant ? 0x4b9a62 : 0x41915b;

    this.rect(g, x - 19, y - 103, 38, 44, dark);
    this.rect(g, x - 27, y - 89, 54, 35, dark);
    this.rect(g, x - 22, y - 111, 44, 43, mid);
    this.rect(g, x - 30, y - 93, 60, 26, mid);

    this.rect(g, x - 14, y - 105, 13, 7, 0x73bc79);
    this.rect(g, x + 9, y - 82, 13, 8, 0x65b572);
  }

  // ======================================
  // BANCOS
  // ======================================

  drawBench(g, x, y) {
    this.rect(
      g,
      x - 23,
      y - 13,
      46,
      9,
      0x875d41
    );

    this.rect(
      g,
      x - 20,
      y - 24,
      40,
      8,
      0xa47650
    );

    this.rect(g, x - 18, y - 5, 5, 11, 0x4b5558);
    this.rect(g, x + 13, y - 5, 5, 11, 0x4b5558);
  }

  // ======================================
  // POSTES
  // ======================================

  drawLamp(g, x, y) {
    this.rect(
      g,
      x - 3,
      y - 119,
      6,
      120,
      0x4f606d
    );

    this.rect(
      g,
      x - 17,
      y - 125,
      34,
      10,
      0x344d5b
    );

    this.rect(
      g,
      x - 12,
      y - 122,
      24,
      5,
      0xffe5a5
    );
  }

  // ======================================
  // PEDRESTRES
  // ======================================

  drawPerson(g, x, y, shirt) {
    this.rect(g, x - 4, y - 13, 4, 14, 0x39465a);
    this.rect(g, x + 2, y - 13, 4, 14, 0x39465a);

    this.rect(g, x - 7, y - 29, 14, 18, shirt);
    this.rect(g, x - 5, y - 43, 10, 13, 0xd4a07e);
    this.rect(g, x - 6, y - 46, 12, 6, 0x40342f);
  }

  // ======================================
  // CALÇADA E RUA
  // ======================================

  drawRoad() {
    const g = this.add.graphics();

    // Calçada
    this.rect(
      g,
      0,
      486,
      800,
      34,
      0xd6c8ad
    );

    this.rect(
      g,
      0,
      484,
      800,
      5,
      0xf1e7d0
    );

    for (let x = 0; x < 800; x += 48) {
      this.rect(
        g,
        x,
        490,
        2,
        30,
        0xb2a78e
      );
    }

    // Asfalto
    this.rect(
      g,
      0,
      520,
      800,
      80,
      0x505c65
    );

    // Meio-fio
    this.rect(
      g,
      0,
      516,
      800,
      5,
      0xadb5ac
    );

    // Textura do asfalto
    for (let y = 530; y < 600; y += 19) {
      for (let x = 7; x < 800; x += 34) {
        this.rect(
          g,
          x,
          y,
          9,
          2,
          0x6a767d,
          0.34
        );
      }
    }

    // Faixas
    for (let x = 16; x < 800; x += 74) {
      this.rect(
        g,
        x,
        552,
        43,
        5,
        0xf7dd8f
      );
    }

    this.rect(
      g,
      0,
      521,
      800,
      2,
      0xffffff,
      0.08
    );
  }

  // ======================================
  // EFEITOS AMBIENTAIS
  // ======================================

  createAmbientEffects() {
    // Pontos luminosos discretos no cenário
    const positions = [
      [123, 363],
      [284, 350],
      [518, 349],
      [670, 376],
    ];

    for (let i = 0; i < positions.length; i++) {
      const [x, y] = positions[i];

      const light = this.add.rectangle(
        x,
        y,
        4,
        4,
        0xffe8a5,
        0.3
      );

      this.ambientLights.push({
        object: light,
        phase: i * 1.4,
      });
    }
  }

  // ======================================
  // ETIQUETA DE LOCALIZAÇÃO
  // ======================================

  createLocationBadge() {
    const badge = this.add.container(22, 17);

    const g = this.add.graphics();

    // Sombra
    this.rect(
      g,
      3,
      4,
      147,
      27,
      0x081f2c,
      0.22
    );

    // Fundo
    this.rect(
      g,
      0,
      0,
      147,
      27,
      0x163b49
    );

    // Detalhe superior
    this.rect(
      g,
      0,
      0,
      147,
      2,
      0x6bd1a4
    );

    // Borda inferior
    this.rect(
      g,
      0,
      25,
      147,
      2,
      0x285b61
    );

    // Ícone de localização
    g.fillStyle(0x7fe0b4);
    g.fillCircle(15, 13, 7);

    g.fillStyle(0x163b49);
    g.fillCircle(15, 13, 3);

    const label = this.text(
      29,
      13,
      "NOVA AURORA",
      11,
      "#ecfff7",
      {
        fontStyle: "bold",
        letterSpacing: 0.5,
      }
    ).setOrigin(0, 0.5);

    badge.add([g, label]);
    badge.setDepth(100);
  }

  // ======================================
  // PAINEL DO TÍTULO
  // ======================================

  createHeader() {
    this.headerContainer = this.add.container(0, 0);

    const g = this.add.graphics();

    // Sombra externa
    this.rect(
      g,
      181,
      34,
      438,
      157,
      0x0d2533,
      0.28
    );

    // Moldura
    this.rect(
      g,
      176,
      27,
      448,
      155,
      0xe8eee8
    );

    // Fundo
    this.rect(
      g,
      180,
      31,
      440,
      147,
      0x163347
    );

    // Acabamentos
    this.rect(
      g,
      180,
      31,
      440,
      4,
      0x579a91
    );

    this.rect(
      g,
      180,
      174,
      440,
      4,
      0x0d2738
    );

    // Destaque fino
    this.rect(
      g,
      334,
      172,
      132,
      2,
      0xe8d293
    );

    this.headerContainer.add(g);

    // Texto superior
    const eyebrow = this.centeredText(
      400,
      50,
      "BRASIL 2025  •  RPG DE AVENTURA",
      10,
      "#9ddcca",
      {
        fontStyle: "normal",
        letterSpacing: 1.2,
      }
    );

    // Título principal
    const title = this.centeredText(
      400,
      91,
      "GERAÇÃO Z",
      41,
      "#ffe5a3",
      {
        fontFamily: "Arial, sans-serif",
        fontStyle: "bold",
        stroke: "#0c2534",
        strokeThickness: 2,
      }
    );

    // Subtítulo
    const subtitle = this.centeredText(
      400,
      134,
      "NOVOS CAMINHOS",
      21,
      "#ffffff",
      {
        letterSpacing: 2,
      }
    );

    // Linha de contexto
    const description = this.centeredText(
      400,
      164,
      "ESCOLHAS  •  PROFISSÕES  •  FUTURO",
      10,
      "#bcd6d8",
      {
        fontStyle: "normal",
        letterSpacing: 1,
      }
    );

    this.headerContainer.add([
      eyebrow,
      title,
      subtitle,
      description,
    ]);

    this.headerContainer.setDepth(100);
  }

  // ======================================
  // BOTÃO JOGAR
  // ======================================

  createPlayButton() {
    this.playContainer = this.add.container(
      400,
      440
    );

    // Sombra
    const shadow = this.add.rectangle(
      4,
      7,
      258,
      67,
      0x11291e,
      0.4
    );

    // Moldura
    const border = this.add.rectangle(
      0,
      0,
      258,
      67,
      0xf1f0df
    );

    // Fundo
    this.buttonBg = this.add.rectangle(
      0,
      0,
      250,
      59,
      0x20583f
    );

    // Acabamento superior
    const shine = this.add.rectangle(
      0,
      -23,
      238,
      3,
      0x61ad83,
      0.7
    );

    // Ícone
    const icon = this.add.graphics();

    icon.fillStyle(0xffe7b3);

    icon.beginPath();
    icon.moveTo(-78, -12);
    icon.lineTo(-78, 12);
    icon.lineTo(-53, 0);
    icon.closePath();
    icon.fillPath();

    // Texto
    this.playText = this.centeredText(
      20,
      0,
      "JOGAR",
      25,
      "#ffffff",
      {
        stroke: "#173c2c",
        strokeThickness: 2,
      }
    );

    this.playContainer.add([
      shadow,
      border,
      this.buttonBg,
      shine,
      icon,
      this.playText,
    ]);

    // Área clicável
    const hit = this.add.rectangle(
      0,
      0,
      250,
      59,
      0xffffff,
      0.001
    ).setInteractive({
      useHandCursor: true,
    });

    this.playContainer.add(hit);

    // Hover
    hit.on("pointerover", () => {
      if (this.starting) return;

      this.buttonBg.setFillStyle(0x2d7955);
      this.playText.setColor("#ffe8b1");

      this.tweens.add({
        targets: this.playContainer,
        scaleX: 1.035,
        scaleY: 1.035,
        duration: 130,
        ease: "Sine.easeOut",
      });
    });

    hit.on("pointerout", () => {
      if (this.starting) return;

      this.buttonBg.setFillStyle(0x20583f);
      this.playText.setColor("#ffffff");

      this.tweens.add({
        targets: this.playContainer,
        scaleX: 1,
        scaleY: 1,
        duration: 130,
        ease: "Sine.easeOut",
      });
    });

    hit.on("pointerdown", () => {
      this.startGame();
    });

    this.playContainer.setDepth(105);

    // Instrução em uma pequena faixa escura.
    // Agora não fica solta em cima da calçada.
    const hintContainer = this.add.container(400, 503);

    const hintBg = this.add.rectangle(
      0,
      0,
      297,
      23,
      0x173c3d,
      0.94
    ).setStrokeStyle(1, 0x7fb8a4);

    const hintText = this.centeredText(
      0,
      0,
      "ENTER OU CLIQUE PARA COMEÇAR",
      11,
      "#eaf7ee",
      {
        letterSpacing: 0.35,
      }
    );

    hintContainer.add([hintBg, hintText]);
    hintContainer.setDepth(105);

    // Animação discreta
    this.tweens.add({
      targets: hintContainer,
      alpha: 0.75,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });
  }

  // ======================================
  // RODAPÉ DE CONTROLES
  // ======================================

  createFooter() {
    const container = this.add.container(0, 0);
    const g = this.add.graphics();

    // Fundo da barra
    this.rect(
      g,
      0,
      560,
      800,
      40,
      0x102735,
      0.97
    );

    // Borda superior
    this.rect(
      g,
      0,
      560,
      800,
      2,
      0x538b8b
    );

    container.add(g);

    // Atalhos distribuídos horizontalmente
    const controls = [
      {
        key: "WASD",
        label: "MOVER",
        x: 40,
        width: 54,
      },
      {
        key: "E",
        label: "INTERAGIR",
        x: 213,
        width: 27,
      },
      {
        key: "I",
        label: "PERSONAGEM",
        x: 362,
        width: 27,
      },
      {
        key: "J",
        label: "MISSÕES",
        x: 537,
        width: 27,
      },
      {
        key: "M",
        label: "MAPA",
        x: 663,
        width: 27,
      },
    ];

    for (const control of controls) {
      const centerX =
        control.x + control.width / 2;

      // Tecla
      const keyBg = this.add.rectangle(
        centerX,
        580,
        control.width,
        23,
        0x234957
      ).setStrokeStyle(
        1,
        0x679b99
      );

      const keyText = this.centeredText(
        centerX,
        580,
        control.key,
        11,
        "#ffe2a0"
      );

      // Descrição
      const label = this.text(
        control.x + control.width + 9,
        580,
        control.label,
        10,
        "#d9e8e8",
        {
          fontStyle: "normal",
        }
      ).setOrigin(0, 0.5);

      container.add([
        keyBg,
        keyText,
        label,
      ]);
    }

    container.setDepth(110);
  }

  // ======================================
  // INICIAR JOGO
  // ======================================

  startGame() {
    if (this.starting) return;

    this.starting = true;

    // Feedback do botão
    this.buttonBg.setFillStyle(0x1b4433);

    // Transição
    this.cameras.main.fadeOut(
      400,
      7,
      18,
      28
    );

    this.cameras.main.once(
      Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE,
      () => {
        this.scene.start("BootScene");
      }
    );
  }

  // ======================================
  // LOOP PRINCIPAL
  // ======================================

  update(time, delta) {
    // Enter ou espaço
    if (!this.starting) {
      const pressedEnter =
        Phaser.Input.Keyboard.JustDown(this.enterKey);

      const pressedSpace =
        Phaser.Input.Keyboard.JustDown(this.spaceKey);

      if (pressedEnter || pressedSpace) {
        this.startGame();
      }
    }

    // Nuvens
    for (const cloud of this.clouds) {
      cloud.container.x +=
        cloud.speed * delta / 1000;

      if (cloud.container.x > 860) {
        cloud.container.x = -110;
      }
    }

    // Pequenas luzes ambientais
    for (const light of this.ambientLights) {
      light.object.alpha =
        0.22 +
        Math.sin(
          time * 0.0018 + light.phase
        ) * 0.12;
    }
  }
}
