
import Phaser from "phaser";

import Player, {
  PLAYER_CUSTOMIZATION,
} from "../entities/Player";

// ==========================================
// NOVA AURORA — CRIADOR DE PERSONAGENS
// VERSÃO 1.1 — CONTROLES CORRIGIDOS
// ==========================================

const C = {
  background: 0x071722,
  panel: 0x122e3e,
  card: 0x1b4050,
  hover: 0x2a6170,
  border: 0x5b9c91,
  mint: 0x79d6b1,
  gold: 0xffe1a3,
};

const CATEGORIES = [
  { key: "skin", label: "TOM DE PELE" },
  { key: "hairStyle", label: "TIPO DE CABELO" },
  { key: "hairColor", label: "COR DO CABELO" },
  { key: "shirt", label: "CAMISETA" },
  { key: "pants", label: "CALÇA" },
  { key: "accessory", label: "ACESSÓRIO" },
  { key: "backpack", label: "MOCHILA" },
];

export default class CharacterCreator {
  constructor(scene, onConfirm = null) {
    this.scene = scene;
    this.onConfirm = onConfirm;

    this.visible = false;
    this.container = null;
    this.preview = null;

    this.appearance = Player.loadAppearance();
    this.previewDirection = "down";

    this.optionTexts = {};
    this.buttons = [];

    this.hoveredButton = null;

    this.handlePointerDown =
      this.handlePointerDown.bind(this);

    this.handlePointerMove =
      this.handlePointerMove.bind(this);

    this.handlePointerOut =
      this.handlePointerOut.bind(this);

    this.handleShutdown =
      this.handleShutdown.bind(this);

    scene.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      this.handleShutdown
    );
  }

  // ==========================================
  // TEXTO
  // ==========================================

  text(
    x,
    y,
    value,
    size = 14,
    color = "#ffffff"
  ) {
    return this.scene.add.text(x, y, value, {
      fontFamily: "Arial, sans-serif",
      fontSize: `${size}px`,
      fontStyle: "bold",
      color,
      resolution: 3,
    });
  }

  // ==========================================
  // CRIAR BOTÃO
  // ==========================================

  createButton(
    x,
    y,
    w,
    h,
    label,
    callback,
    primary = false
  ) {
    const s = this.scene;

    const background = s.add
      .rectangle(
        x,
        y,
        w,
        h,
        primary ? 0x28765c : C.card
      )
      .setStrokeStyle(
        2,
        primary ? C.gold : C.border
      );

    const title = this.text(
      x,
      y,
      label,
      12,
      "#ffffff"
    ).setOrigin(0.5);

    this.container.add([
      background,
      title,
    ]);

    const button = {
      x,
      y,
      w,
      h,
      callback,
      primary,
      background,
      title,
    };

    this.buttons.push(button);

    return button;
  }

  // ==========================================
  // IDENTIFICAR BOTÃO PELO MOUSE
  // ==========================================

  getButtonAt(x, y) {
    // Percorre de trás para frente para
    // priorizar o último botão desenhado.
    for (
      let i = this.buttons.length - 1;
      i >= 0;
      i--
    ) {
      const button = this.buttons[i];

      const left = button.x - button.w / 2;
      const right = button.x + button.w / 2;

      const top = button.y - button.h / 2;
      const bottom = button.y + button.h / 2;

      if (
        x >= left &&
        x <= right &&
        y >= top &&
        y <= bottom
      ) {
        return button;
      }
    }

    return null;
  }

  // ==========================================
  // VISUAL DO HOVER
  // ==========================================

  setButtonHover(button, active) {
    if (!button) return;

    const background = button.background;
    const title = button.title;

    if (!background?.active || !title?.active) {
      return;
    }

    background.setFillStyle(
      active
        ? button.primary
          ? 0x369675
          : C.hover
        : button.primary
          ? 0x28765c
          : C.card
    );

    background.setStrokeStyle(
      2,
      active
        ? C.gold
        : button.primary
          ? C.gold
          : C.border
    );

    title.setColor(
      active ? "#fff0c5" : "#ffffff"
    );
  }

  // ==========================================
  // MOVER O MOUSE
  // ==========================================

  handlePointerMove(pointer) {
    if (!this.visible) return;

    const button = this.getButtonAt(
      pointer.x,
      pointer.y
    );

    if (button !== this.hoveredButton) {
      this.setButtonHover(
        this.hoveredButton,
        false
      );

      this.hoveredButton = button;

      this.setButtonHover(
        this.hoveredButton,
        true
      );
    }

    this.scene.input.setDefaultCursor(
      button ? "pointer" : "default"
    );
  }

  handlePointerOut() {
    if (!this.visible) return;

    this.setButtonHover(
      this.hoveredButton,
      false
    );

    this.hoveredButton = null;

    this.scene.input.setDefaultCursor(
      "default"
    );
  }

  // ==========================================
  // DETECTAR CLIQUE
  // ==========================================

  handlePointerDown(pointer) {
    if (!this.visible) return;

    const button = this.getButtonAt(
      pointer.x,
      pointer.y
    );

    if (!button) return;

    if (
      typeof button.callback === "function"
    ) {
      button.callback();
    }
  }

  // ==========================================
  // ABRIR PERSONALIZAÇÃO
  // ==========================================

  open() {
    if (this.visible) return;

    this.visible = true;

    this.buttons = [];
    this.optionTexts = {};
    this.hoveredButton = null;

    this.previewDirection = "down";
    this.appearance = Player.loadAppearance();

    const s = this.scene;

    this.container = s.add
      .container(0, 0)
      .setScrollFactor(0)
      .setDepth(1000);

    // ========================================
    // FUNDO PRINCIPAL
    // ========================================

    const overlay = s.add.rectangle(
      400,
      300,
      800,
      600,
      C.background,
      0.98
    );

    const shadow = s.add.rectangle(
      404,
      304,
      744,
      548,
      0x000000,
      0.4
    );

    const panel = s.add
      .rectangle(
        400,
        296,
        744,
        548,
        C.panel
      )
      .setStrokeStyle(3, C.mint);

    const accent = s.add.rectangle(
      400,
      24,
      740,
      5,
      C.gold
    );

    this.container.add([
      overlay,
      shadow,
      panel,
      accent,
    ]);

    // ========================================
    // CABEÇALHO
    // ========================================

    const title = this.text(
      400,
      54,
      "CRIE SEU PERSONAGEM",
      24,
      "#ffe1a3"
    ).setOrigin(0.5);

    const subtitle = this.text(
      400,
      87,
      "Sua história começa com você.",
      12,
      "#a6d8c8"
    ).setOrigin(0.5);

    this.container.add([
      title,
      subtitle,
    ]);

    // ========================================
    // PAINEL DA PRÉVIA
    // ========================================

    const previewPanel = s.add
      .rectangle(
        215,
        313,
        298,
        390,
        0x0c2432
      )
      .setStrokeStyle(2, C.border);

    const previewTitle = this.text(
      215,
      140,
      "SEU PROTAGONISTA",
      13,
      "#ffe1a3"
    ).setOrigin(0.5);

    const platform = s.add.rectangle(
      215,
      438,
      200,
      35,
      0x275565
    );

    const platformTop = s.add.ellipse(
      215,
      422,
      200,
      32,
      0x367f83
    );

    this.container.add([
      previewPanel,
      previewTitle,
      platform,
      platformTop,
    ]);

    // ========================================
    // PERSONAGEM EM TEMPO REAL
    // ========================================

    this.preview = new Player(
      s,
      215,
      419
    );

    this.preview.setScale(2.7);

    this.preview.direction = "down";

    this.preview.setAppearance(
      this.appearance,
      false
    );

    this.preview.draw();

    this.container.add(this.preview);

    // ========================================
    // BOTÕES DE ROTAÇÃO
    // ========================================

    this.createButton(
      157,
      475,
      91,
      32,
      "◀ GIRAR",
      () => this.rotatePreview(-1)
    );

    this.createButton(
      272,
      475,
      91,
      32,
      "GIRAR ▶",
      () => this.rotatePreview(1)
    );

    // ========================================
    // CATEGORIAS
    // ========================================

    const customizationTitle = this.text(
      557,
      139,
      "PERSONALIZAÇÃO",
      14,
      "#ffe1a3"
    ).setOrigin(0.5);

    this.container.add(
      customizationTitle
    );

    CATEGORIES.forEach(
      (category, index) => {
        const y = 179 + index * 45;

        const row = s.add.rectangle(
          557,
          y,
          354,
          41,
          index % 2 === 0
            ? 0x183948
            : 0x153340
        );

        const label = this.text(
          477,
          y - 14,
          category.label,
          9,
          "#a7d6c7"
        ).setOrigin(0.5);

        const value = this.text(
          557,
          y + 7,
          "",
          12,
          "#ffffff"
        ).setOrigin(0.5);

        this.optionTexts[category.key] =
          value;

        this.container.add([
          row,
          label,
          value,
        ]);

        // Seta esquerda.
        this.createButton(
          421,
          y + 8,
          30,
          28,
          "◀",
          () => this.changeOption(
            category.key,
            -1
          )
        );

        // Seta direita.
        this.createButton(
          691,
          y + 8,
          30,
          28,
          "▶",
          () => this.changeOption(
            category.key,
            1
          )
        );
      }
    );

    // ========================================
    // RODAPÉ
    // ========================================

    const footer = this.text(
      400,
      536,
      "Escolha um visual que combine com você!",
      11,
      "#b8dfd3"
    ).setOrigin(0.5);

    this.container.add(footer);

    // ========================================
    // SALVAR
    // ========================================

    this.createButton(
      400,
      555,
      280,
      37,
      "SALVAR PERSONAGEM",
      () => this.confirm(),
      true
    );

    // ========================================
    // REGISTRAR EVENTOS DO MOUSE
    // ========================================

    s.input.on(
      "pointerdown",
      this.handlePointerDown
    );

    s.input.on(
      "pointermove",
      this.handlePointerMove
    );

    s.input.on(
      "gameout",
      this.handlePointerOut
    );

    this.updateOptions();
  }

  // ==========================================
  // MUDAR OPÇÃO
  // ==========================================

  changeOption(category, direction) {
    if (!this.visible) return;

    const options =
      PLAYER_CUSTOMIZATION[category];

    if (!options?.length) return;

    const currentIndex =
      options.findIndex(
        (option) =>
          option.id ===
          this.appearance[category]
      );

    const nextIndex =
      (
        currentIndex +
        direction +
        options.length
      ) % options.length;

    this.appearance[category] =
      options[nextIndex].id;

    this.preview.setAppearance(
      this.appearance,
      false
    );

    this.updateOptions();
  }

  // ==========================================
  // ATUALIZAR NOMES DAS OPÇÕES
  // ==========================================

  updateOptions() {
    for (const category of CATEGORIES) {
      const options =
        PLAYER_CUSTOMIZATION[category.key];

      const selected = options.find(
        (option) =>
          option.id ===
          this.appearance[category.key]
      );

      this.optionTexts[
        category.key
      ]?.setText(
        selected?.name || "Padrão"
      );
    }
  }

  // ==========================================
  // GIRAR PRÉVIA
  // ==========================================

  rotatePreview(direction) {
    if (!this.preview) return;

    const directions = [
      "down",
      "left",
      "up",
      "right",
    ];

    const currentIndex =
      directions.indexOf(
        this.previewDirection
      );

    const nextIndex =
      (
        currentIndex +
        direction +
        directions.length
      ) % directions.length;

    this.previewDirection =
      directions[nextIndex];

    this.preview.direction =
      this.previewDirection;

    this.preview.draw();
  }

  // ==========================================
  // SALVAR PERSONAGEM
  // ==========================================

  confirm() {
    if (!this.visible) return;

    const appearance =
      Player.saveAppearance(
        this.appearance
      );

    this.close();

    if (
      typeof this.onConfirm === "function"
    ) {
      this.onConfirm(appearance);
    }
  }

  // ==========================================
  // FECHAR CRIADOR
  // ==========================================

  close() {
    if (!this.visible) return;

    this.visible = false;

    const s = this.scene;

    // Remove os eventos registrados.
    s.input.off(
      "pointerdown",
      this.handlePointerDown
    );

    s.input.off(
      "pointermove",
      this.handlePointerMove
    );

    s.input.off(
      "gameout",
      this.handlePointerOut
    );

    s.input.setDefaultCursor(
      "default"
    );

    // Destrói a interface.
    this.container?.destroy(true);

    this.container = null;
    this.preview = null;

    this.buttons = [];
    this.optionTexts = {};
    this.hoveredButton = null;
  }

  // ==========================================
  // LIMPEZA AO ENCERRAR A CENA
  // ==========================================

  handleShutdown() {
    this.close();
  }
}
