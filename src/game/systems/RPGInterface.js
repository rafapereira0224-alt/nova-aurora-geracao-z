import Phaser from "phaser";
import Player from "../entities/Player";
import ResponsiveMenus from "./ResponsiveMenus";

// ==========================================
// GERAÇÃO Z: NOVOS CAMINHOS
// RPG INTERFACE — VERSÃO 2.0 PREMIUM
// PERSONAGEM • MISSÕES • MAPA
// ==========================================

const C = {
  background: 0x061520,
  panel: 0x102b39,
  panelLight: 0x193b4b,
  panelDark: 0x0b222f,

  border: 0x78cbaa,
  cyan: 0x81d9d4,
  green: 0x6bd6a7,
  gold: 0xffdfa0,

  white: "#f1fff8",
  muted: "#a8c9c5",
  goldText: "#ffdfa0",
  greenText: "#9af0be",

  blue: 0x3975a8,
  skin: 0xd5a07d,
  hair: 0x332c2d,
  pants: 0x303e59,
  shoes: 0x253040,
};

const CAREERS = {
  programacao: "Programação e Tecnologia",
  design: "Design Digital",
  empreendedorismo: "Empreendedorismo",
};

const SKILLS = [
  {
    id: "comunicacao",
    name: "COMUNICAÇÃO",
    color: 0x79cce3,
  },
  {
    id: "tecnologia",
    name: "TECNOLOGIA",
    color: 0x69d5a9,
  },
  {
    id: "criatividade",
    name: "CRIATIVIDADE",
    color: 0xd5a4e4,
  },
  {
    id: "organizacao",
    name: "ORGANIZAÇÃO",
    color: 0xe8c47e,
  },
];


const MISSIONS = [
  // ========================================
  // CAPÍTULO 1 — O PESO DAS ESCOLHAS
  // ========================================
  {
    chapter: "CAPÍTULO 1",
    title: "UMA NOVA JORNADA",
    description:
      "Converse com Lucas perto da avenida.",
  },
  {
    chapter: "CAPÍTULO 1",
    title: "PRIMEIRO CONTATO",
    description:
      "Entre no Centro de Oportunidades.",
  },
  {
    chapter: "CAPÍTULO 1",
    title: "PREPARANDO O CURRÍCULO",
    description:
      "Converse com a atendente sobre seu currículo.",
  },
  {
    chapter: "CAPÍTULO 1",
    title: "O MUNDO PROFISSIONAL",
    description:
      "Visite o Polo Tecnológico de Nova Aurora.",
  },
  {
    chapter: "CAPÍTULO 1",
    title: "TECNOLOGIA E FUTURO",
    description:
      "Utilize o computador do Polo Tecnológico.",
  },
  {
    chapter: "CAPÍTULO 1",
    title: "SUA PRIMEIRA ENTREVISTA",
    description:
      "Volte ao Centro de Oportunidades para sua entrevista.",
  },
  {
    chapter: "CAPÍTULO 1 CONCLUÍDO",
    title: "UM NOVO CAMINHO",
    description:
      "Encontre Marina, à direita da Universidade Aurora, e converse com ela.",
  },

  // ========================================
  // CAPÍTULO 2 — DESCOBRINDO QUEM SOU
  // ========================================
  {
    chapter: "CAPÍTULO 2",
    title: "NOVOS HORIZONTES",
    description:
      "Visite a Universidade Aurora para conhecer novas possibilidades.",
  },
  {
    chapter: "CAPÍTULO 2",
    title: "FORMAÇÃO E CARREIRA",
    description:
      "Converse com a orientadora dentro da Universidade Aurora.",
  },
  {
    chapter: "CAPÍTULO 2",
    title: "AMBIENTE PROFISSIONAL",
    description:
      "Visite a TechNova e conheça o ambiente de trabalho.",
  },
  {
    chapter: "CAPÍTULO 2",
    title: "CONHECENDO A TECHNOVA",
    description:
      "Converse com o recrutador dentro da TechNova.",
  },
  {
    chapter: "CAPÍTULO 2 CONCLUÍDO",
    title: "NOVOS CAMINHOS DESCOBERTOS",
    description:
      "Visite o Hub de Startups e converse com Davi para iniciar um novo desafio.",
  },

  // ========================================
  // CAPÍTULO 3 — O FUTURO QUE CONSTRUÍMOS
  // ========================================
  {
    chapter: "CAPÍTULO 3",
    title: "UM DESAFIO PARA A CIDADE",
    description:
      "Vá ao Centro Comunitário e converse com Clara sobre as necessidades dos moradores.",
  },
  {
    chapter: "CAPÍTULO 3",
    title: "PLANEJANDO O FUTURO",
    description:
      "Visite a Indústria Aurora e aprenda sobre organização e planejamento.",
  },
  {
    chapter: "CAPÍTULO 3",
    title: "TRANSFORMANDO IDEIAS",
    description:
      "Conheça o Centro Logístico e aprenda a organizar recursos e prioridades.",
  },
  {
    chapter: "CAPÍTULO 3",
    title: "APRESENTANDO A PROPOSTA",
    description:
      "Retorne ao Hub de Startups para apresentar seu projeto.",
  },
  {
    chapter: "CAPÍTULO 3 — DECISÃO FINAL",
    title: "O FUTURO EM SUAS MÃOS",
    description:
      "Escolha como deseja desenvolver seu projeto e construir o futuro de Nova Aurora.",
  },

  // ========================================
  // CONCLUSÃO
  // ========================================
  {
    chapter: "HISTÓRIA CONCLUÍDA",
    title: "UM NOVO COMEÇO",
    description:
      "Sua jornada principal terminou. Continue explorando Nova Aurora e construindo novos caminhos.",
  },
];


// ==========================================
// CLASSE PRINCIPAL
// ==========================================

export default class RPGInterface {
  constructor(scene) {
    this.scene = scene;

    this.activeTab = null;
    this.objects = [];
    this.mapGraphics = null;

    this.hoveredTab = null;

    this.keys = scene.input.keyboard.addKeys({
      character: Phaser.Input.Keyboard.KeyCodes.I,
      journal: Phaser.Input.Keyboard.KeyCodes.J,
      map: Phaser.Input.Keyboard.KeyCodes.M,
      escape: Phaser.Input.Keyboard.KeyCodes.ESC,
    });

    // Clique global, como no WorldMapSystem.
    // Evita depender de um hitbox individual.
    this.handlePointerDown = this.handlePointerDown.bind(this);

    this.handlePointerMove = this.handlePointerMove.bind(this);

    scene.input.on("pointerdown", this.handlePointerDown);

    scene.input.on("pointermove", this.handlePointerMove);

    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      scene.input.off("pointerdown", this.handlePointerDown);

      scene.input.off("pointermove", this.handlePointerMove);

      this.close();
    });
  }

  // ==========================================
  // 1. ESTADO E CONTROLES
  // ==========================================

  get isOpen() {
    return this.activeTab !== null;
  }

  update() {
    const k = this.keys;

    const escape = Phaser.Input.Keyboard.JustDown(k.escape);

    const character = Phaser.Input.Keyboard.JustDown(k.character);

    const journal = Phaser.Input.Keyboard.JustDown(k.journal);

    const map = Phaser.Input.Keyboard.JustDown(k.map);

    if (this.scene.progression?.choiceOpen) {
      return false;
    }

    if (this.isOpen) {
      if (escape) {
        this.close();
        return true;
      }

      if (character || journal || map) {
        this.toggle(character ? "character" : journal ? "journal" : "map");

        return true;
      }

      if (this.activeTab === "map") {
        this.drawMapContents();
      }

      return true;
    }

    if (this.scene.dialogueOpen) {
      return false;
    }

    if (character || journal || map) {
      this.toggle(character ? "character" : journal ? "journal" : "map");

      return true;
    }

    return false;
  }

  toggle(tab) {
    if (this.isOpen && this.activeTab === tab) {
      this.close();
      return;
    }

    this.close();

    this.activeTab = tab;

    this.drawBase();

    switch (tab) {
      case "character":
        this.drawCharacter();
        break;

      case "journal":
        this.drawJournal();
        break;

      case "map":
        this.drawMap();
        break;
    }

    this.drawNavigation();
  }

  close() {
    for (const object of this.objects) {
      if (object?.active) {
        object.destroy();
      }
    }

    this.objects = [];
    this.mapGraphics = null;
    this.activeTab = null;
    this.hoveredTab = null;

    if (this.scene?.input) {
      this.scene.input.setDefaultCursor("default");
    }
  }

  // ==========================================
  // 2. ELEMENTOS GRÁFICOS
  // ==========================================

  track(object) {
    object.setScrollFactor(0).setDepth(500 + this.objects.length);

    this.objects.push(object);

    return object;
  }

  text(x, y, value, size = 14, color = C.white, extra = {}) {
    return this.track(
      this.scene.add.text(x, y, value, {
        fontFamily: "monospace",
        fontSize: `${size}px`,
        fontStyle: "bold",
        color,
        resolution: 3,
        ...extra,
      }),
    );
  }

  graphics() {
    return this.track(this.scene.add.graphics());
  }

  rect(g, x, y, w, h, color, alpha = 1) {
    g.fillStyle(color, alpha);

    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  outlinedPanel(g, x, y, w, h, color = C.panel) {
    // Sombra.
    this.rect(g, x + 4, y + 5, w, h, 0x020a12, 0.3);

    // Moldura.
    this.rect(g, x, y, w, h, C.border);

    // Superfície.
    this.rect(g, x + 2, y + 2, w - 4, h - 4, color);

    // Detalhe superior.
    this.rect(g, x + 2, y + 2, w - 4, 3, C.green, 0.55);
  }

  label(x, y, value, size = 11, color = C.muted) {
    return this.text(x, y, value, size, color);
  }

  // ==========================================
  // 3. INTERFACE PRINCIPAL
  // ==========================================

  drawBase() {
    const g = this.graphics();

    // Fundo escurecido.
    this.rect(g, 0, 0, 800, 600, 0x020a12, 0.97);

    // Sombra da janela.
    this.rect(g, 34, 32, 732, 540, 0x000000, 0.35);

    // Moldura.
    this.rect(g, 31, 26, 738, 545, C.border);

    // Interior.
    this.rect(g, 35, 30, 730, 537, C.background);

    // Cabeçalho.
    this.rect(g, 35, 30, 730, 100, C.panel);

    // Linha decorativa.
    this.rect(g, 35, 126, 730, 3, C.border);

    // Detalhe superior.
    this.rect(g, 53, 46, 5, 39, C.green);

    this.text(73, 43, "GERAÇÃO Z", 25, C.white);

    this.text(74, 77, "NOVOS CAMINHOS  /  NOVA AURORA", 11, C.muted);

    // Identificação da versão.
    this.text(554, 85, "BRASIL • 2025", 11, C.goldText);

    // Barra inferior.
    this.rect(g, 35, 523, 730, 44, C.panel);

    this.rect(g, 35, 523, 730, 2, C.border, 0.55);

    this.text(57, 540, "I  PERSONAGEM    J  MISSÕES    M  MAPA", 11, C.muted);

    this.text(623, 540, "ESC • SAIR", 10, C.goldText);
  }

  // ==========================================
  // 4. ABAS SUPERIORES
  // ==========================================

  drawNavigation() {
    const g = this.graphics();

    const tabs = [
      {
        id: "character",
        name: "PERSONAGEM",
        x: 63,
        w: 142,
      },
      {
        id: "journal",
        name: "MISSÕES",
        x: 213,
        w: 126,
      },
      {
        id: "map",
        name: "MAPA",
        x: 347,
        w: 112,
      },
    ];

    this.tabs = tabs;

    for (const tab of tabs) {
      const active = this.activeTab === tab.id;

      this.rect(g, tab.x, 139, tab.w, 34, active ? C.border : C.panelLight);

      this.rect(g, tab.x + 2, 141, tab.w - 4, 30, active ? 0x245947 : C.panel);

      if (active) {
        this.rect(g, tab.x + 5, 142, tab.w - 10, 3, C.gold);
      }

      this.text(
        tab.x + tab.w / 2,
        157,
        tab.name,
        11,
        active ? C.goldText : C.muted,
      ).setOrigin(0.5);
    }

    // Botão X.
    this.rect(g, 705, 46, 42, 33, C.border);

    this.rect(g, 707, 48, 38, 29, C.panelLight);

    this.text(726, 61, "×", 24, C.white).setOrigin(0.5);
  }

  // ==========================================
  // 5. CLIQUES E HOVER
  // ==========================================

  handlePointerDown(pointer) {
    if (!this.isOpen) return;

    const x = pointer.x;
    const y = pointer.y;

    // Fechar pelo X.
    if (x >= 699 && x <= 753 && y >= 40 && y <= 85) {
      this.close();
      return;
    }

    // Navegação entre abas.
    const tabs = [
      {
        id: "character",
        x: 63,
        w: 142,
      },
      {
        id: "journal",
        x: 213,
        w: 126,
      },
      {
        id: "map",
        x: 347,
        w: 112,
      },
    ];

    for (const tab of tabs) {
      if (x >= tab.x && x <= tab.x + tab.w && y >= 139 && y <= 173) {
        if (this.activeTab !== tab.id) {
          this.toggle(tab.id);
        }
        return;
      }
    }
  }

  handlePointerMove(pointer) {
    if (!this.isOpen) return;

    const x = pointer.x;
    const y = pointer.y;

    const overClose = x >= 699 && x <= 753 && y >= 40 && y <= 85;

    const overTab =
      y >= 139 &&
      y <= 173 &&
      ((x >= 63 && x <= 205) ||
        (x >= 213 && x <= 339) ||
        (x >= 347 && x <= 459));

    this.scene.input.setDefaultCursor(
      overClose || overTab ? "pointer" : "default",
    );
  }

  // ==========================================
  // 6. FICHA DO PERSONAGEM
  // ==========================================

  drawCharacter() {
    const data = this.scene.progression?.data || {};

    const level = Math.max(1, Number(data.level) || 1);

    const money = Number(data.money) || 0;
    const xp = Number(data.xp) || 0;

    const xpMax = level * 100;

    const xpPercent = Phaser.Math.Clamp((xp / xpMax) * 100, 0, 100);

    const career = CAREERS[data.career] || "Ainda não escolhida";

    const g = this.graphics();

    // ----------------------------------------
    // PAINEL DO AVATAR
    // ----------------------------------------

    this.outlinedPanel(g, 61, 194, 236, 307, C.panel);

    this.rect(g, 75, 208, 208, 226, C.panelLight);

    // Moldura interna.
    this.rect(g, 87, 221, 184, 196, 0x173544);

    // Detalhes atrás do personagem.
    for (let i = 0; i < 5; i++) {
      this.rect(g, 100 + i * 35, 230, 3, 177, C.cyan, 0.08);
    }

    this.drawAvatar(g, 179, 333);

    // Base do personagem.
    this.rect(g, 103, 399, 152, 5, C.green, 0.5);

    this.text(179, 440, "PROTAGONISTA", 11, C.muted).setOrigin(0.5);

    this.text(179, 465, `NÍVEL ${level}`, 19, C.goldText).setOrigin(0.5);

    // ----------------------------------------
    // PAINEL DE STATUS
    // ----------------------------------------

    this.outlinedPanel(g, 312, 194, 425, 128, C.panel);

    this.label(328, 208, "STATUS DO PERSONAGEM", 12, C.goldText);

    // Saldo.
    this.rect(g, 328, 233, 129, 72, C.panelLight);

    this.label(339, 242, "SALDO", 10);

    this.text(339, 263, `R$ ${money.toLocaleString("pt-BR")}`, 17, C.greenText);

    // Experiência.
    this.rect(g, 466, 233, 254, 72, C.panelLight);

    this.label(479, 241, "EXPERIÊNCIA", 10);

    this.text(707, 241, `${Math.round(xpPercent)}%`, 11, C.goldText).setOrigin(
      1,
      0,
    );

    this.text(479, 260, `${xp} / ${xpMax} XP`, 13, C.white);

    // Barra de experiência.
    this.rect(g, 479, 286, 227, 8, 0x365361);

    if (xpPercent > 0) {
      this.rect(g, 479, 286, (227 * xpPercent) / 100, 8, C.green);
    }

    // ----------------------------------------
    // CARREIRA
    // ----------------------------------------

    this.outlinedPanel(g, 312, 335, 425, 63, C.panel);

    this.label(328, 345, "ÁREA PROFISSIONAL", 10);

    this.text(328, 366, career, 15, C.goldText, {
      wordWrap: { width: 380 },
    });

    // ----------------------------------------
    // HABILIDADES
    // ----------------------------------------

    this.outlinedPanel(g, 312, 411, 425, 90, C.panel);

    this.label(327, 419, "HABILIDADES", 11, C.goldText);

    const skills = data.skills || {};

    for (let i = 0; i < SKILLS.length; i++) {
      const skill = SKILLS[i];

      const value = Phaser.Math.Clamp(Number(skills[skill.id]) || 0, 0, 100);

      const y = 442 + i * 14;

      this.label(328, y - 2, skill.name, 9, C.white);

      this.rect(g, 498, y + 2, 176, 7, 0x365361);

      if (value > 0) {
        this.rect(g, 498, y + 2, (176 * value) / 100, 7, skill.color);
      }

      this.text(684, y - 3, `${value}`, 9, C.muted);
    }

    // ========================================
    // BOTÃO — EDITAR APARÊNCIA
    // ========================================

    const appearanceButton = this.scene.add
      .rectangle(648, 212, 148, 27, 0x245947)
      .setStrokeStyle(2, C.border)
      .setInteractive({
        useHandCursor: true,
      });

    const appearanceLabel = this.scene.add
      .text(648, 212, "EDITAR VISUAL", {
        fontFamily: "monospace",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#ffffff",
        resolution: 3,
      })
      .setOrigin(0.5);

    // Mantém os elementos dentro do menu.
    this.track(appearanceButton);
    this.track(appearanceLabel);

    // ========================================
    // EFEITO HOVER
    // ========================================

    appearanceButton.on("pointerover", () => {
      appearanceButton.setFillStyle(0x347b65);
      appearanceButton.setStrokeStyle(2, C.gold);
      appearanceLabel.setColor("#ffdfa0");
    });

    appearanceButton.on("pointerout", () => {
      appearanceButton.setFillStyle(0x245947);
      appearanceButton.setStrokeStyle(2, C.border);
      appearanceLabel.setColor("#ffffff");
    });

    // ========================================
    // ABRIR O CRIADOR DE PERSONAGENS
    // ========================================

    appearanceButton.on("pointerdown", () => {
      const scene = this.scene;
      const creator = scene.characterCreator;

      if (!creator) return;

      // Fecha o menu I.
      this.close();

      // Guarda o comportamento original do criador.
      const originalCallback = creator.onConfirm;

      // Ao salvar durante a campanha, atualiza
      // a aparência sem reiniciar o prólogo.
      creator.onConfirm = (appearance) => {
        scene.worldPlayer?.setAppearance(appearance, false);

        scene.roomPlayer?.setAppearance(appearance, false);

        creator.onConfirm = originalCallback;
      };

      creator.open();
    });
  }

  // ==========================================
  // 7. AVATAR EM PIXEL ART
  // ==========================================


  // ==========================================
  // AVATAR DO PERSONAGEM — PERSONALIZÁVEL
  // ==========================================

  drawAvatar(g, cx, cy) {
    const scene = this.scene;

    // ========================================
    // 1. SOMBRA DO PERSONAGEM
    // ========================================

    this.rect(
      g,
      cx - 48,
      cy + 71,
      96,
      8,
      0x081d2b,
      0.45
    );

    // ========================================
    // 2. CRIAR O AVATAR REAL
    // ========================================

    const avatar = new Player(
      scene,
      cx,
      cy + 69
    );

    // Amplia o personagem para o menu.
    avatar.setScale(2.5);

    // Mantém a visão frontal.
    avatar.direction = "down";

    avatar.walking = false;
    avatar.frame = 0;

    // ========================================
    // 3. SINCRONIZAR A APARÊNCIA
    // ========================================

    const appearance =
      scene.worldPlayer?.getAppearance() ||
      Player.loadAppearance();

    avatar.setAppearance(
      appearance,
      false
    );

    avatar.draw();

    // ========================================
    // 4. INTEGRAR AO MENU
    // ========================================

    avatar.setScrollFactor(0);

    // O track controla profundidade e
    // destruição quando o menu é fechado.
    this.track(avatar);

    return avatar;
  }


  // ==========================================
  // 8. DIÁRIO DE MISSÕES
  // ==========================================

   
  // ==========================================
  // DIÁRIO DE MISSÕES — CAMPANHA COMPLETA
  // ==========================================

  drawJournal() {
    const totalSteps = MISSIONS.length - 1;

    const missionIndex = Phaser.Math.Clamp(
      Number(this.scene.mission) || 0,
      0,
      totalSteps
    );

    const mission = MISSIONS[missionIndex];

    const completed = missionIndex;

    const percent =
      totalSteps > 0
        ? completed / totalSteps
        : 1;

    const percentText =
      Math.round(percent * 100);

    const g = this.graphics();

    // ========================================
    // PAINEL PRINCIPAL
    // ========================================

    this.outlinedPanel(
      g,
      62,
      193,
      675,
      308,
      C.panel
    );

    this.label(
      83,
      211,
      "DIÁRIO DE MISSÕES",
      17,
      C.goldText
    );

    this.rect(
      g,
      83,
      249,
      633,
      2,
      C.border,
      0.5
    );

    // ========================================
    // CAPÍTULO ATUAL
    // ========================================

    this.label(
      87,
      267,
      mission.chapter,
      11,
      C.greenText
    );

    // ========================================
    // TÍTULO DA MISSÃO
    // ========================================

    this.text(
      87,
      300,
      mission.title,
      20,
      C.white,
      {
        wordWrap: {
          width: 600,
        },
      }
    );

    // ========================================
    // OBJETIVO
    // ========================================

    this.text(
      87,
      349,
      mission.description,
      14,
      C.muted,
      {
        wordWrap: {
          width: 586,
        },
      }
    );

    // ========================================
    // PROGRESSO GERAL
    // ========================================

    this.label(
      88,
      430,
      "PROGRESSO DA HISTÓRIA",
      11,
      C.goldText
    );

    this.text(
      701,
      430,
      `${percentText}%`,
      11,
      C.white
    ).setOrigin(1, 0);

    // Fundo da barra.
    this.rect(
      g,
      87,
      457,
      615,
      13,
      0x345363
    );

    // Progresso preenchido.
    if (percent > 0) {
      this.rect(
        g,
        87,
        457,
        615 * percent,
        13,
        C.green
      );
    }

    // ========================================
    // CONTADOR DE ETAPAS
    // ========================================

    this.text(
      87,
      481,
      `${completed} / ${totalSteps} ETAPAS CONCLUÍDAS`,
      10,
      C.muted
    );
  }


  // ==========================================
  // 9. MAPA RESUMIDO DO RPG
  // ==========================================

  drawMap() {
    const g = this.graphics();

    this.outlinedPanel(g, 62, 193, 675, 308, C.panel);

    this.label(84, 209, "VISÃO GERAL DE NOVA AURORA", 16, C.goldText);

    this.label(84, 237, "LOCALIZAÇÃO DO PROTAGONISTA", 10, C.muted);

    this.mapGraphics = this.graphics();

    this.drawMapContents();

    this.label(87, 481, "N • ABRIR MAPA DETALHADO", 10, C.greenText);
  }

  drawMapContents() {
    if (!this.mapGraphics) return;

    const g = this.mapGraphics;

    g.clear();

    const x = 91;
    const y = 265;
    const w = 611;
    const h = 197;

    const sx = w / this.scene.worldWidth;
    const sy = h / this.scene.worldHeight;

    // Terreno.
    this.rect(g, x, y, w, h, 0x7dae7a);

    // Distritos.
    this.rect(g, x + 1600 * sx, y, 1600 * sx, 720 * sy, 0x74a7ae);

    this.rect(g, x, y + 1120 * sy, 1600 * sx, 1120 * sy, 0xb5ad81);

    this.rect(g, x + 1600 * sx, y + 1400 * sy, 1600 * sx, 840 * sy, 0xaaa69a);

    // Ruas.
    const roads = [
      [704, 0, 192, 2240],
      [1550, 0, 180, 2240],
      [2440, 480, 170, 1760],
      [0, 480, 3200, 128],
      [1600, 1150, 1600, 120],
      [0, 1900, 3200, 120],
    ];

    for (const [rx, ry, rw, rh] of roads) {
      this.rect(g, x + rx * sx, y + ry * sy, rw * sx, rh * sy, 0x4d606c);
    }

    // Todos os edifícios.
    const buildings = [
      ...(this.scene.buildings || []),
      ...(this.scene.expansion?.buildings || []),
    ];

    for (const b of buildings) {
      const bx = x + b.x * sx;
      const by = y + b.y * sy;
      const bw = Math.max(7, b.w * sx);
      const bh = Math.max(6, b.h * sy);

      this.rect(g, bx - 1, by - 1, bw + 2, bh + 2, 0xe5e9dc);

      this.rect(g, bx, by, bw, bh, b.roof || 0x5e899e);
    }

    // Localização do jogador.
    const player = this.scene.worldPlayer;

    if (player) {
      const mx = x + player.x * sx;
      const my = y + player.y * sy;

      g.fillStyle(0xffffff);
      g.fillCircle(mx, my, 7);

      g.fillStyle(C.green);
      g.fillCircle(mx, my, 4);

      g.lineStyle(2, 0x10313d);
      g.strokeCircle(mx, my, 9);
    }

    // Moldura do mapa.
    g.lineStyle(2, C.border);
    g.strokeRect(x, y, w, h);
  }
}
