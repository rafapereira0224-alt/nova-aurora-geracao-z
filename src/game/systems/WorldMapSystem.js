import Phaser from "phaser";

// ==========================================
// NOVA AURORA — MAPA 4.0
// INTERFACE REFINADA • DISTRITOS • LOCAIS
// ==========================================

const C = {
  bg: 0x06151e,
  panel: 0x102b39,
  panel2: 0x193c4a,
  border: 0x76c9a7,
  white: 0xf0faf3,
  gold: 0xf5d89b,
  cyan: 0x82d8d4,
  green: 0x76c69e,
  road: 0x50616d,
  sidewalk: 0x9baca7,
};

const PLACES = {
  home: ["SUA CASA", "RESIDÊNCIA", "O início da sua jornada.", 0xb86e5a],
  jobs: [
    "CENTRO DE OPORTUNIDADES",
    "CARREIRAS",
    "Vagas, cursos e orientação.",
    0x69ad96,
  ],
  tech: ["POLO TECNOLÓGICO", "EDUCAÇÃO", "Tecnologia e aprendizado.", 0x5cacc2],
  market: [
    "MERCADO AURORA",
    "COMÉRCIO",
    "Comércio e produtos locais.",
    0xc18d4e,
  ],
  cafe: [
    "CAFÉ DO BAIRRO",
    "CONVIVÊNCIA",
    "Um espaço para conversar.",
    0x9b684e,
  ],
  university: [
    "UNIVERSIDADE AURORA",
    "FORMAÇÃO",
    "Estudos e oportunidades.",
    0x5487a0,
  ],
  library: [
    "BIBLIOTECA MUNICIPAL",
    "CULTURA",
    "Livros e conhecimento.",
    0x96785a,
  ],
  company: ["TECHNOVA", "TECNOLOGIA", "Desenvolvimento de software.", 0x428da1],
  startup: [
    "HUB DE STARTUPS",
    "EMPREENDEDORISMO",
    "Ideias e novos negócios.",
    0x7771b5,
  ],
  community: [
    "CENTRO COMUNITÁRIO",
    "COMUNIDADE",
    "Cultura e projetos sociais.",
    0x67a184,
  ],
  factory: ["INDÚSTRIA AURORA", "INDÚSTRIA", "Produção e operações.", 0x647b89],
  logistics: [
    "CENTRO LOGÍSTICO",
    "LOGÍSTICA",
    "Estoque e distribuição.",
    0xac8358,
  ],
};

export default class WorldMapSystem {
  constructor(scene) {
    this.scene = scene;
    this.visible = false;

    this.mapX = 60;
    this.mapY = 143;
    this.mapW = 535;
    this.mapH = 366;

    this.scaleX = this.mapW / scene.worldWidth;
    this.scaleY = this.mapH / scene.worldHeight;

    this.hovered = null;
    this.selected = null;

    this.container = scene.add
      .container(0, 0)
      .setScrollFactor(0)
      .setDepth(450)
      .setVisible(false);

    this.create();

    // Detecta os cliques diretamente na cena.
    this.scene.input.on("pointerdown", this.handleMapPointerDown, this);

    // Evita manter o evento quando a cena for encerrada.
    this.scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scene.input.off("pointerdown", this.handleMapPointerDown, this);
    });
  }

  // ==========================================
  // UTILITÁRIOS
  // ==========================================

  rect(g, x, y, w, h, color, alpha = 1) {
    g.fillStyle(color, alpha);
    g.fillRect(x, y, w, h);
  }

  text(x, y, value, size = 12, color = "#f0faf3") {
    const t = this.scene.add.text(x, y, value, {
      fontFamily: "Arial, sans-serif",
      fontSize: `${size}px`,
      fontStyle: "bold",
      color,
      resolution: 3,
    });

    this.container.add(t);
    return t;
  }

  mapPoint(x, y) {
    return {
      x: this.mapX + x * this.scaleX,
      y: this.mapY + y * this.scaleY,
    };
  }

  mapRect(g, x, y, w, h, color, alpha = 1) {
    const p = this.mapPoint(x, y);

    this.rect(g, p.x, p.y, w * this.scaleX, h * this.scaleY, color, alpha);
  }

  buildings() {
    return [
      ...(this.scene.buildings || []),
      ...(this.scene.expansion?.buildings || []),
    ];
  }

  info(b) {
    return (
      PLACES[b.id] || [
        b.name || "LOCAL DE NOVA AURORA",
        "PONTO DE INTERESSE",
        "Explore este local da cidade.",
        b.roof || 0x65899e,
      ]
    );
  }

  district(x, y) {
    return this.scene.expansion?.getDistrict?.(x, y) || "NOVA AURORA";
  }

  // ==========================================
  // CONSTRUÇÃO DA INTERFACE
  // ==========================================

  create() {
    const g = this.scene.add.graphics();
    this.container.add(g);

    this.drawFrame(g);
    this.drawTerrain(g);
    this.drawRoads(g);
    this.drawDecoration(g);
    this.drawBuildings(g);
    this.drawDistricts();

    // Destaque sobre os prédios.
    this.highlight = this.scene.add.graphics();
    this.container.add(this.highlight);

    // Marcador do jogador.
    this.marker = this.scene.add.graphics();
    this.container.add(this.marker);

    this.drawSidebar(g);
    this.createSidebarText();
    this.createFooter();
    this.createCloseButton();
    this.createBuildingInteractions();
  }

  // ==========================================
  // 1. MOLDURA DO MAPA
  // ==========================================

  drawFrame(g) {
    // Escurecimento.
    this.rect(g, 0, 0, 800, 600, 0x020a11, 0.97);

    // Sombra.
    this.rect(g, 28, 28, 744, 546, 0x000000, 0.35);

    // Estrutura principal.
    this.rect(g, 25, 22, 750, 548, 0x467b77);
    this.rect(g, 29, 26, 742, 540, C.bg);

    // Cabeçalho.
    this.rect(g, 29, 26, 742, 78, C.panel);
    this.rect(g, 29, 102, 742, 3, C.border);

    // Título principal.
    this.text(51, 39, "NOVA AURORA", 23, "#f2fff8");

    this.text(52, 73, "MAPA DA CIDADE  /  EXPLORAÇÃO", 10, "#a9dacc");

    // Indicador superior.
    this.text(550, 79, "GUIA DA CIDADE", 10, "#f5dca3");

    // Subtítulo.
    this.text(61, 117, "DISTRITOS  •  AVENIDAS  •  LOCAIS", 10, "#b0d9d0");

    // Moldura da área cartográfica.
    this.rect(
      g,
      this.mapX - 4,
      this.mapY - 4,
      this.mapW + 8,
      this.mapH + 8,
      0x5b9687,
    );

    this.rect(
      g,
      this.mapX - 2,
      this.mapY - 2,
      this.mapW + 4,
      this.mapH + 4,
      0x294c53,
    );

    // Base do mapa.
    this.rect(g, this.mapX, this.mapY, this.mapW, this.mapH, 0x82b77d);

    // Rodapé.
    this.rect(g, 29, 519, 742, 47, C.panel);
    this.rect(g, 29, 519, 742, 2, C.border, 0.55);
  }

  // ==========================================
  // 2. DISTRITOS E TERRENO
  // ==========================================

  drawTerrain(g) {
    const regions = [
      [0, 0, 1600, 1120, 0x87b981],
      [1600, 0, 1600, 720, 0x75aeb2],
      [1600, 720, 1600, 680, 0x9ac38a],
      [0, 1120, 1600, 1120, 0xb8b185],
      [1600, 1400, 1600, 840, 0xada99b],
    ];

    for (const region of regions) {
      this.mapRect(g, ...region);
    }

    // Texturas leves.
    for (let x = 80; x < 3200; x += 170) {
      for (let y = 70; y < 2240; y += 150) {
        const variation = (x * 3 + y * 7) % 5;

        if (variation < 3) {
          this.mapRect(g, x, y, 22, 9, 0xffffff, 0.055);
        }
      }
    }

    // Quadrícula sutil.
    g.lineStyle(1, 0xffffff, 0.055);

    for (let x = 0; x <= 3200; x += 400) {
      const a = this.mapPoint(x, 0);
      const b = this.mapPoint(x, 2240);
      g.lineBetween(a.x, a.y, b.x, b.y);
    }

    for (let y = 0; y <= 2240; y += 400) {
      const a = this.mapPoint(0, y);
      const b = this.mapPoint(3200, y);
      g.lineBetween(a.x, a.y, b.x, b.y);
    }
  }

  // ==========================================
  // 3. RUAS E AVENIDAS
  // ==========================================

  // ==========================================
  // RUAS DO MAPA — SINCRONIZADAS
  // ==========================================

  drawRoads(g) {
    // Ruas da cidade original.
    const originalRoads = [
      {
        x: 704,
        y: 0,
        w: 192,
        h: 1120,
        main: true,
        horizontal: false,
      },
      {
        x: 0,
        y: 480,
        w: 1600,
        h: 128,
        main: true,
        horizontal: true,
      },
    ];

    // Utiliza as mesmas ruas do mundo expandido.
    const expansionRoads = this.scene.expansion?.roads || [];

    const roads = [...originalRoads, ...expansionRoads];

    // ========================================
    // 1. CALÇADAS
    // ========================================

    for (const road of roads) {
      this.mapRect(
        g,
        road.x - 14,
        road.y - 14,
        road.w + 28,
        road.h + 28,
        C.sidewalk,
      );
    }

    // ========================================
    // 2. ASFALTO
    // ========================================

    for (const road of roads) {
      this.mapRect(g, road.x, road.y, road.w, road.h, C.road);
    }

    // ========================================
    // 3. FAIXAS CENTRAIS
    // ========================================

    for (const road of roads) {
      if (!road.main) continue;

      if (road.horizontal) {
        const centerY = road.y + road.h / 2;

        for (let x = road.x + 30; x < road.x + road.w - 40; x += 110) {
          this.mapRect(g, x, centerY - 3, 42, 6, C.gold, 0.65);
        }
      } else {
        const centerX = road.x + road.w / 2;

        for (let y = road.y + 30; y < road.y + road.h - 40; y += 110) {
          this.mapRect(g, centerX - 3, y, 6, 42, C.gold, 0.65);
        }
      }
    }
  }

  // ==========================================
  // 4. DECORAÇÃO URBANA
  // ==========================================

  drawDecoration(g) {
    const trees = [
      [260, 140],
      [460, 170],
      [1130, 245],
      [1370, 355],
      [1860, 160],
      [2280, 175],
      [2900, 230],
      [250, 850],
      [540, 1040],
      [1100, 820],
      [1390, 970],
      [1840, 850],
      [2310, 810],
      [2850, 920],
      [3000, 1060],
      [230, 1510],
      [570, 1710],
      [1180, 1550],
      [1390, 1810],
      [1860, 1570],
      [2240, 1640],
      [2840, 1640],
    ];

    for (const [x, y] of trees) {
      this.drawTree(g, x, y);
    }

    // Praça do bairro Palmeiras.
    this.mapRect(g, 1860, 835, 300, 190, 0x82b47c);

    this.mapRect(g, 1878, 853, 264, 154, 0x9dc991);

    // Caminhos.
    this.mapRect(g, 1998, 853, 20, 154, 0xd6cbb1);

    this.mapRect(g, 1878, 922, 264, 18, 0xd6cbb1);

    // Fonte.
    const p = this.mapPoint(2008, 930);

    this.rect(g, p.x - 7, p.y - 7, 14, 14, 0xe2ded0);
    this.rect(g, p.x - 5, p.y - 5, 10, 10, 0x67aabd);
    this.rect(g, p.x - 2, p.y - 2, 4, 4, 0xb9e7ea);
  }

  drawTree(g, x, y) {
    const p = this.mapPoint(x, y);

    this.rect(g, p.x - 1, p.y + 2, 3, 5, 0x73583f);
    this.rect(g, p.x - 5, p.y - 5, 10, 9, 0x41845d);
    this.rect(g, p.x - 3, p.y - 7, 7, 7, 0x6aaf79);
    this.rect(g, p.x - 2, p.y - 5, 3, 2, 0x9ad29b);
  }

  // ==========================================
  // 5. EDIFÍCIOS DO MAPA
  // ==========================================

  // ==========================================
  // AJUSTES VISUAIS DOS PRÉDIOS NO MAPA
  // ==========================================

  buildingMapPoint(b) {
    // Deslocamentos em pixels do minimapa.
    // Não alteram a posição real dos edifícios.
    const offsets = {
      home: { x: 0, y: 0 },
      jobs: { x: 0, y: 0 },
      tech: { x: 0, y: 0 },
      market: { x: 0, y: 0 },
      cafe: { x: 0, y: 0 },
      university: { x: 0, y: 0 },
      library: { x: 0, y: 0 },
      company: { x: -5, y: 0 },
      startup: { x: 5, y: 0 },
      community: { x: 0, y: 0 },
      factory: { x: -20, y: 5 },
      logistics: { x: 6, y: 0 },
    };

    const offset = offsets[b.id] || { x: 0, y: 0 };
    const point = this.mapPoint(b.x, b.y);

    return {
      x: point.x + offset.x,
      y: point.y + offset.y,
    };
  }

  drawBuildings(g) {
    for (const b of this.buildings()) {
      this.drawBuilding(g, b);
    }
  }

  drawBuilding(g, b) {
    const p = this.buildingMapPoint(b);
    const w = Math.max(14, b.w * this.scaleX);
    const h = Math.max(12, b.h * this.scaleY);

    const info = this.info(b);
    const roof = b.roof || info[3];

    // Sombra e contorno.
    this.rect(g, p.x + 3, p.y + 4, w, h, 0x20343b, 0.25);
    this.rect(g, p.x - 2, p.y - 2, w + 4, h + 4, 0xe8e5d8);

    // Estrutura principal.
    this.rect(g, p.x, p.y, w, h, 0xc6d2d1);
    this.rect(g, p.x + 2, p.y + 2, w - 4, h - 4, roof);

    // Faixa superior.
    this.rect(g, p.x + 3, p.y + 3, w - 6, 3, 0xffffff, 0.25);

    // Detalhes dependendo do prédio.
    if (["home", "market", "cafe"].includes(b.id)) {
      for (let y = p.y + 9; y < p.y + h - 7; y += 7) {
        this.rect(g, p.x + 5, y, w - 10, 2, 0x543d35, 0.2);
      }
    } else if (["tech", "company", "startup"].includes(b.id)) {
      // Claraboia tecnológica.
      const panelW = Math.min(w - 10, 25);

      this.rect(
        g,
        p.x + w / 2 - panelW / 2,
        p.y + h / 2 - 7,
        panelW,
        14,
        0x253d56,
      );

      this.rect(
        g,
        p.x + w / 2 - panelW / 2 + 3,
        p.y + h / 2 - 4,
        panelW - 6,
        8,
        0x7bcbd4,
      );
    } else if (["factory", "logistics"].includes(b.id)) {
      // Chapas industriais.
      for (let x = p.x + 8; x < p.x + w - 7; x += 9) {
        this.rect(g, x, p.y + 7, 3, Math.max(1, h - 15), 0x293f4c, 0.28);
      }
    } else if (w >= 32 && h >= 21) {
      // Claraboias de prédios públicos.
      for (const offset of [-10, 10]) {
        this.rect(
          g,
          p.x + w / 2 + offset - 5,
          p.y + h / 2 - 4,
          10,
          8,
          0xe9ece6,
        );

        this.rect(g, p.x + w / 2 + offset - 3, p.y + h / 2 - 2, 6, 4, 0x83c1d0);
      }
    }

    // Entrada vista de cima.
    this.rect(g, p.x + w / 2 - 4, p.y + h - 7, 8, 7, 0x263b47);

    this.rect(g, p.x + w / 2 - 2, p.y + h - 5, 4, 4, 0x8bc8ce);
  }

  // ==========================================
  // 6. IDENTIFICAÇÃO DOS DISTRITOS
  // ==========================================

  drawDistricts() {
    // Posicionados em áreas mais livres.
    const labels = [
      [130, 75, "CENTRO"],
      [2000, 75, "TECNOLOGIA"],
      [1780, 765, "PALMEIRAS"],
      [150, 1180, "UNIVERSIDADE"],
      [1730, 1490, "INDÚSTRIA"],
    ];

    for (const [x, y, name] of labels) {
      const p = this.mapPoint(x, y);

      const t = this.text(p.x, p.y, name, 8, "#f7fff8");

      t.setOrigin(0, 0.5);
      t.setStroke("#1c3942", 2);

      const bg = this.scene.add
        .rectangle(p.x - 4, p.y, t.width + 8, 15, 0x1a3540, 0.72)
        .setOrigin(0, 0.5);

      this.container.add(bg);
      this.container.bringToTop(t);
    }
  }

  // ==========================================
  // 7. BARRA LATERAL
  // ==========================================

  drawSidebar(g) {
    // Fundo.
    this.rect(g, 607, 141, 151, 370, C.panel);
    this.rect(g, 607, 141, 3, 370, C.border, 0.55);

    // Cabeçalho.
    this.rect(g, 618, 152, 129, 37, C.panel2);
    this.rect(g, 618, 187, 129, 2, C.border, 0.5);

    // Separadores.
    this.rect(g, 618, 269, 129, 2, C.border, 0.4);
    this.rect(g, 618, 468, 129, 2, C.border, 0.4);
  }

  createSidebarText() {
    this.text(630, 162, "NOVA AURORA", 11, "#f5e1aa");

    this.text(620, 200, "LOCAL SELECIONADO", 9, "#92c9bc");

    this.sideName = this.text(620, 226, "EXPLORE O MAPA", 10, "#f4fff7");

    this.sideName.setWordWrapWidth(124);

    this.text(620, 285, "INFORMAÇÕES", 9, "#e6d6a8");

    this.sideCategory = this.text(620, 312, "PASSE O MOUSE", 10, "#a4d8cd");

    this.sideCategory.setWordWrapWidth(124);

    this.sideDescription = this.text(
      620,
      358,
      "Selecione um prédio para conhecer sua função.",
      10,
      "#e1eee8",
    );

    this.sideDescription.setWordWrapWidth(123);

    this.sideDistrict = this.text(
      620,
      478,
      "12 LOCAIS PRINCIPAIS",
      9,
      "#f4dba4",
    );

    this.sideDistrict.setWordWrapWidth(125);
  }

  showBuildingInfo(b) {
    if (!b) {
      this.sideName.setText("EXPLORE O MAPA");
      this.sideCategory.setText("PASSE O MOUSE");
      this.sideDescription.setText(
        "Selecione um prédio para conhecer sua função.",
      );
      this.sideDistrict.setText("12 LOCAIS PRINCIPAIS");
      return;
    }

    const info = this.info(b);

    this.sideName.setText(info[0]);
    this.sideCategory.setText(info[1]);
    this.sideDescription.setText(info[2]);

    const district = this.district(b.x + b.w / 2, b.y + b.h / 2);

    this.sideDistrict.setText(String(district).toUpperCase());
  }

  // ==========================================
  // 8. INTERAÇÃO COM OS EDIFÍCIOS
  // ==========================================

  createBuildingInteractions() {
    for (const b of this.buildings()) {
      const topLeft = this.buildingMapPoint(b);

      const p = {
        x: topLeft.x + (b.w * this.scaleX) / 2,
        y: topLeft.y + (b.h * this.scaleY) / 2,
      };

      const w = Math.max(17, b.w * this.scaleX);
      const h = Math.max(15, b.h * this.scaleY);

      const zone = this.scene.add.zone(p.x, p.y, w, h).setInteractive({
        useHandCursor: true,
      });

      this.container.add(zone);

      zone.on("pointerover", () => {
        this.hovered = b;
        this.showBuildingInfo(b);
        this.updateHighlight();
      });

      zone.on("pointerout", () => {
        if (this.hovered === b) {
          this.hovered = null;
        }

        this.showBuildingInfo(this.selected);
        this.updateHighlight();
      });

      zone.on("pointerdown", () => {
        this.selected = b;
        this.showBuildingInfo(b);
        this.updateHighlight();
      });
    }
  }

  updateHighlight() {
    if (!this.highlight) return;

    this.highlight.clear();

    const b = this.hovered || this.selected;
    if (!b) return;

    const p = this.buildingMapPoint(b);
    const w = b.w * this.scaleX;
    const h = b.h * this.scaleY;

    this.highlight.lineStyle(2, this.selected === b ? C.gold : C.cyan, 1);

    this.highlight.strokeRect(p.x - 4, p.y - 4, w + 8, h + 8);
  }

  // ==========================================
  // 9. MARCADOR DO PROTAGONISTA
  // ==========================================

  drawPlayerMarker(x, y) {
    this.marker.clear();

    // Sombra.
    this.marker.fillStyle(0x061b25, 0.8);
    this.marker.fillCircle(x + 2, y + 2, 11);

    // Anel externo.
    this.marker.fillStyle(0xffffff);
    this.marker.fillCircle(x, y, 9);

    // Centro.
    this.marker.fillStyle(0x235c58);
    this.marker.fillCircle(x, y, 7);

    this.marker.fillStyle(0x58e5b1);
    this.marker.fillCircle(x, y, 4);

    this.marker.fillStyle(0xffffff);
    this.marker.fillCircle(x, y, 2);

    // Contorno.
    this.marker.lineStyle(2, 0xffffff, 0.8);
    this.marker.strokeCircle(x, y, 11);
  }

  // ==========================================
  // 10. RODAPÉ
  // ==========================================

  createFooter() {
    this.locationLabel = this.text(
      51,
      538,
      "VOCÊ ESTÁ EM NOVA AURORA",
      11,
      "#f3dca6",
    );

    this.text(593, 538, "N / ESC • FECHAR", 10, "#afe1d2");
  }

  updateLocation() {
    const player = this.scene.worldPlayer;
    if (!player) return;

    const district = this.district(player.x, player.y);

    this.locationLabel.setText(
      `VOCÊ ESTÁ EM: ${String(district).toUpperCase()}`,
    );
  }

  // ==========================================
  // CLIQUE DO MOUSE — FECHAR MAPA
  // ==========================================

  handleMapPointerDown(pointer) {
    // Só funciona enquanto o mapa estiver aberto.
    if (!this.visible) return;

    // Coordenadas do mouse na tela do jogo.
    const { x: mouseX, y: mouseY } = ResponsiveMenus.toLocal(
      this.scene,
      pointer,
    );

    // Área do botão X:
    // Centro: (731, 61)
    // Tamanho: 52 x 42
    const overCloseButton =
      mouseX >= 705 && mouseX <= 757 && mouseY >= 40 && mouseY <= 82;

    if (overCloseButton) {
      this.close();
    }
  }

  // ==========================================
  // 11. BOTÃO DE FECHAR
  // ==========================================

  // ==========================================
  // BOTÃO DE FECHAR — VERSÃO CORRIGIDA
  // ==========================================

  // ==========================================
  // BOTÃO DE FECHAR — VERSÃO CORRIGIDA
  // ==========================================

  createCloseButton() {
    const s = this.scene;

    // Fundo do botão.
    this.closeButton = s.add
      .rectangle(731, 61, 42, 32, 0x285763)
      .setStrokeStyle(1, C.border);

    // Símbolo X.
    this.closeLabel = s.add
      .text(731, 61, "×", {
        fontFamily: "Arial, sans-serif",
        fontSize: "25px",
        fontStyle: "bold",
        color: "#ffffff",
        resolution: 3,
      })
      .setOrigin(0.5);

    // Área clicável, ligeiramente maior
    // para facilitar o clique.
    const hitArea = s.add.zone(731, 61, 52, 42).setInteractive({
      useHandCursor: true,
    });

    // Mantém tudo dentro do mapa.
    this.container.add([this.closeButton, this.closeLabel, hitArea]);

    // Efeito hover.
    hitArea.on("pointerover", () => {
      this.closeButton.setFillStyle(0x397b75);
      this.closeButton.setStrokeStyle(2, C.gold);
      this.closeLabel.setColor("#ffdea0");
    });

    hitArea.on("pointerout", () => {
      this.closeButton.setFillStyle(0x285763);
      this.closeButton.setStrokeStyle(1, C.border);
      this.closeLabel.setColor("#ffffff");
    });

    // Clique para fechar.
    hitArea.on("pointerdown", (pointer, localX, localY, event) => {
      event?.stopPropagation();

      this.close();
    });
  }

  // ==========================================
  // 12. ATUALIZAÇÃO
  // ==========================================

  update() {
    if (!this.visible) return;

    const player = this.scene.worldPlayer;
    if (!player) return;

    const p = this.mapPoint(player.x, player.y);

    const x = Phaser.Math.Clamp(
      p.x,
      this.mapX + 12,
      this.mapX + this.mapW - 12,
    );

    const y = Phaser.Math.Clamp(
      p.y,
      this.mapY + 12,
      this.mapY + this.mapH - 12,
    );

    this.drawPlayerMarker(x, y);
    this.updateLocation();
  }

  // ==========================================
  // 13. CONTROLES ORIGINAIS
  // ==========================================

  open() {
    if (this.scene.progression?.choiceOpen) return;
    if (this.scene.dialogueOpen) return;

    this.visible = true;
    this.hovered = null;
    this.selected = null;

    this.container.setVisible(true);

    this.highlight.clear();
    this.showBuildingInfo(null);

    this.update();
  }

  close() {
    this.visible = false;
    this.container.setVisible(false);

    this.hovered = null;
    this.selected = null;
  }

  toggle() {
    if (this.visible) {
      this.close();
    } else {
      this.open();
    }
  }
}
