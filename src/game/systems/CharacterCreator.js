
import Phaser from "phaser";

import Player, {
  PLAYER_CUSTOMIZATION,
} from "../entities/Player";

// ==========================================
// NOVA AURORA — GERAÇÃO Z
// CRIADOR DE PERSONAGENS RESPONSIVO V1.2
// ==========================================

const C = {
  background: 0x071722,
  panel: 0x122e3e,
  card: 0x1b4050,
  alternate: 0x153340,
  hover: 0x2a6170,
  border: 0x5b9c91,
  mint: 0x79d6b1,
  gold: 0xffe1a3,
  preview: 0x0c2432,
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

const clamp = (value, minimum, maximum) =>
  Math.max(minimum, Math.min(maximum, value));

export default class CharacterCreator {
  constructor(scene, onConfirm = null) {
    this.scene = scene;
    this.onConfirm = onConfirm;

    this.visible = false;
    this.container = null;
    this.preview = null;

    this.appearance = Player.loadAppearance();
    this.previewDirection = "down";

    this.buttons = [];
    this.optionTexts = {};
    this.hoveredButton = null;

    this.handlePointerDown =
      this.handlePointerDown.bind(this);

    this.handlePointerMove =
      this.handlePointerMove.bind(this);

    this.handlePointerOut =
      this.handlePointerOut.bind(this);

    this.handleResize =
      this.handleResize.bind(this);

    this.handleShutdown =
      this.handleShutdown.bind(this);

    scene.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      this.handleShutdown
    );
  }

  // ========================================
  // DIMENSÕES DA TELA
  // ========================================

  getLayout() {
    const W = this.scene.scale.width;
    const H = this.scene.scale.height;

    const compact = H < 540;

    const margin = clamp(
      Math.min(W, H) * 0.025,
      8,
      24
    );

    const panel = {
      x: margin,
      y: margin,
      w: W - margin * 2,
      h: H - margin * 2,
    };

    const inner = clamp(
      W * 0.022,
      12,
      30
    );

    const left = panel.x + inner;
    const right = panel.x + panel.w - inner;

    const contentW = right - left;
    const gap = compact ? 12 : 22;

    const previewW = clamp(
      contentW * 0.37,
      180,
      410
    );

    const optionsX = left + previewW + gap;
    const optionsW = Math.max(
      220,
      right - optionsX
    );

    const headerH = compact ? 76 : 116;

    const footerH = compact ? 48 : 70;

    const contentTop = panel.y + headerH;
    const contentBottom =
      panel.y + panel.h - footerH;

    const contentH =
      contentBottom - contentTop;

    return {
      W,
      H,
      compact,
      panel,
      left,
      right,
      contentW,
      previewW,
      optionsX,
      optionsW,
      contentTop,
      contentBottom,
      contentH,
      centerX: W / 2,
    };
  }

  // ========================================
  // ELEMENTOS VISUAIS
  // ========================================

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
      resolution: 2,
    });
  }

  addToContainer(...objects) {
    this.container.add(objects);

    return objects;
  }

  rectangle(
    x,
    y,
    width,
    height,
    color,
    stroke = null,
    strokeWidth = 2
  ) {
    const rectangle = this.scene.add.rectangle(
      x,
      y,
      width,
      height,
      color
    );

    if (stroke !== null) {
      rectangle.setStrokeStyle(
        strokeWidth,
        stroke
      );
    }

    this.container.add(rectangle);

    return rectangle;
  }

  // ========================================
  // CRIAÇÃO DE BOTÕES
  // ========================================

  createButton(
    x,
    y,
    w,
    h,
    label,
    callback,
    primary = false,
    fontSize = 12
  ) {
    const background = this.rectangle(
      x,
      y,
      w,
      h,
      primary ? 0x28765c : C.card,
      primary ? C.gold : C.border
    );

    const title = this.text(
      x,
      y,
      label,
      fontSize
    ).setOrigin(0.5);

    this.container.add(title);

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

  // ========================================
  // IDENTIFICAR BOTÃO
  // ========================================

  getButtonAt(x, y) {
    for (
      let i = this.buttons.length - 1;
      i >= 0;
      i--
    ) {
      const button = this.buttons[i];

      if (
        x >= button.x - button.w / 2 &&
        x <= button.x + button.w / 2 &&
        y >= button.y - button.h / 2 &&
        y <= button.y + button.h / 2
      ) {
        return button;
      }
    }

    return null;
  }

  // ========================================
  // HOVER DOS BOTÕES
  // ========================================

  setButtonHover(button, active) {
    if (!button) return;

    if (
      !button.background?.active ||
      !button.title?.active
    ) {
      return;
    }

    button.background.setFillStyle(
      active
        ? button.primary
          ? 0x369675
          : C.hover
        : button.primary
          ? 0x28765c
          : C.card
    );

    button.background.setStrokeStyle(
      2,
      active
        ? C.gold
        : button.primary
          ? C.gold
          : C.border
    );

    button.title.setColor(
      active ? "#fff0c5" : "#ffffff"
    );
  }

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

  handlePointerDown(pointer) {
    if (!this.visible) return;

    const button = this.getButtonAt(
      pointer.x,
      pointer.y
    );

    if (!button) return;

    if (typeof button.callback === "function") {
      button.callback();
    }
  }

  // ========================================
  // REDESENHAR AO REDIMENSIONAR
  // ========================================

  handleResize() {
    if (!this.visible) return;

    this.render();
  }

  // ========================================
  // ABRIR PERSONALIZAÇÃO
  // ========================================

  open() {
    if (this.visible) return;

    this.visible = true;

    this.buttons = [];
    this.optionTexts = {};
    this.hoveredButton = null;

    this.previewDirection = "down";
    this.appearance = Player.loadAppearance();

    const s = this.scene;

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

    s.scale.on(
      "resize",
      this.handleResize
    );

    this.render();
  }

  // ========================================
  // CONSTRUIR A INTERFACE RESPONSIVA
  // ========================================

  render() {
    if (!this.visible) return;

    this.container?.destroy(true);

    this.container = null;
    this.preview = null;

    this.buttons = [];
    this.optionTexts = {};
    this.hoveredButton = null;

    const s = this.scene;
    const L = this.getLayout();

    const {
      W,
      H,
      compact,
      panel,
      left,
      previewW,
      optionsX,
      optionsW,
      contentTop,
      contentH,
      centerX,
    } = L;

    this.container = s.add
      .container(0, 0)
      .setScrollFactor(0)
      .setDepth(1000);

    // ======================================
    // FUNDO
    // ======================================

    this.rectangle(
      W / 2,
      H / 2,
      W,
      H,
      C.background
    );

    this.rectangle(
      W / 2,
      H / 2,
      panel.w,
      panel.h,
      C.panel,
      C.mint,
      3
    );

    this.rectangle(
      centerX,
      panel.y + 3,
      panel.w - 6,
      5,
      C.gold
    );

    // ======================================
    // CABEÇALHO
    // ======================================

    const titleY =
      panel.y + (compact ? 25 : 41);

    const subtitleY =
      panel.y + (compact ? 51 : 76);

    const title = this.text(
      centerX,
      titleY,
      "CRIE SEU PERSONAGEM",
      compact ? 21 : 30,
      "#ffe1a3"
    ).setOrigin(0.5);

    const subtitle = this.text(
      centerX,
      subtitleY,
      "Sua história começa com você.",
      compact ? 11 : 14,
      "#a6d8c8"
    ).setOrigin(0.5);

    this.addToContainer(title, subtitle);

    // ======================================
    // PAINEL DO PERSONAGEM
    // ======================================

    const previewX = left + previewW / 2;
    const previewY =
      contentTop + contentH / 2;

    this.rectangle(
      previewX,
      previewY,
      previewW,
      contentH,
      C.preview,
      C.border
    );

    const previewTitle = this.text(
      previewX,
      contentTop + (compact ? 17 : 25),
      "SEU PROTAGONISTA",
      compact ? 11 : 15,
      "#ffe1a3"
    ).setOrigin(0.5);

    this.container.add(previewTitle);

    // Plataforma.
    const platformY =
      contentTop +
      contentH * (compact ? 0.76 : 0.77);

    const platformW = Math.min(
      previewW * 0.66,
      220
    );

    const platform = s.add.rectangle(
      previewX,
      platformY + 8,
      platformW,
      compact ? 22 : 34,
      0x275565
    );

    const platformTop = s.add.ellipse(
      previewX,
      platformY,
      platformW,
      compact ? 18 : 29,
      0x367f83
    );

    this.addToContainer(
      platform,
      platformTop
    );

    // ======================================
    // PERSONAGEM
    // ======================================

    const availablePreviewHeight =
      contentH * 0.56;

    const previewScale = clamp(
      availablePreviewHeight / 100,
      1.35,
      3.2
    );

    const playerY =
      platformY + (compact ? 0 : 2);

    this.preview = new Player(
      s,
      previewX,
      playerY
    );

    this.preview.setScale(previewScale);

    this.preview.direction =
      this.previewDirection;

    this.preview.setAppearance(
      this.appearance,
      false
    );

    this.preview.draw();

    this.container.add(this.preview);

    // ======================================
    // BOTÕES DE ROTAÇÃO
    // ======================================

    const rotateY =
      contentTop + contentH -
      (compact ? 21 : 30);

    const rotateW = Math.min(
      110,
      (previewW - 26) / 2
    );

    const rotateOffset =
      rotateW / 2 + 6;

    this.createButton(
      previewX - rotateOffset,
      rotateY,
      rotateW,
      compact ? 27 : 35,
      "◀ GIRAR",
      () => this.rotatePreview(-1),
      false,
      compact ? 10 : 12
    );

    this.createButton(
      previewX + rotateOffset,
      rotateY,
      rotateW,
      compact ? 27 : 35,
      "GIRAR ▶",
      () => this.rotatePreview(1),
      false,
      compact ? 10 : 12
    );

    // ======================================
    // ÁREA DE PERSONALIZAÇÃO
    // ======================================

    const optionsCenterX =
      optionsX + optionsW / 2;

    const customizationTitle = this.text(
      optionsCenterX,
      contentTop + (compact ? 11 : 20),
      "PERSONALIZAÇÃO",
      compact ? 12 : 17,
      "#ffe1a3"
    ).setOrigin(0.5);

    this.container.add(
      customizationTitle
    );

    const rowsTop =
      contentTop + (compact ? 27 : 45);

    const rowsBottom =
      contentTop + contentH - 4;

    const rowsAvailable =
      rowsBottom - rowsTop;

    const rowStep =
      rowsAvailable / CATEGORIES.length;

    const rowH = Math.max(
      23,
      rowStep - (compact ? 2 : 5)
    );

    const arrowW = compact ? 30 : 38;
    const arrowH = clamp(
      rowH - 4,
      23,
      36
    );

    CATEGORIES.forEach(
      (category, index) => {
        const y =
          rowsTop +
          index * rowStep +
          rowStep / 2;

        this.rectangle(
          optionsCenterX,
          y,
          optionsW,
          rowH,
          index % 2 === 0
            ? 0x183948
            : C.alternate
        );

        // Seta esquerda.
        const leftArrowX =
          optionsX + arrowW / 2 + 7;

        // Seta direita.
        const rightArrowX =
          optionsX + optionsW -
          arrowW / 2 - 7;

        // Textos centrais.
        const labelY = y -
          (compact ? 7 : 11);

        const valueY = y +
          (compact ? 6 : 9);

        const label = this.text(
          optionsCenterX,
          labelY,
          category.label,
          compact ? 8 : 10,
          "#a7d6c7"
        ).setOrigin(0.5);

        const value = this.text(
          optionsCenterX,
          valueY,
          "",
          compact ? 10 : 13,
          "#ffffff"
        ).setOrigin(0.5);

        this.optionTexts[category.key] =
          value;

        this.addToContainer(
          label,
          value
        );

        this.createButton(
          leftArrowX,
          y,
          arrowW,
          arrowH,
          "◀",
          () => this.changeOption(
            category.key,
            -1
          ),
          false,
          compact ? 11 : 14
        );

        this.createButton(
          rightArrowX,
          y,
          arrowW,
          arrowH,
          "▶",
          () => this.changeOption(
            category.key,
            1
          ),
          false,
          compact ? 11 : 14
        );
      }
    );

    // ======================================
    // RODAPÉ
    // ======================================

    const footerTextY =
      panel.y + panel.h -
      (compact ? 37 : 55);

    const footer = this.text(
      centerX,
      footerTextY,
      "Escolha um visual que combine com você!",
      compact ? 9 : 12,
      "#b8dfd3"
    ).setOrigin(0.5);

    this.container.add(footer);

    // ======================================
    // SALVAR PERSONAGEM
    // ======================================

    const saveY =
      panel.y + panel.h -
      (compact ? 17 : 26);

    this.createButton(
      centerX,
      saveY,
      Math.min(
        compact ? 250 : 325,
        panel.w * 0.55
      ),
      compact ? 29 : 42,
      "SALVAR PERSONAGEM",
      () => this.confirm(),
      true,
      compact ? 11 : 14
    );

    this.updateOptions();
  }

  // ========================================
  // MUDAR OPÇÃO
  // ========================================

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

    this.preview?.setAppearance(
      this.appearance,
      false
    );

    this.updateOptions();
  }

  // ========================================
  // ATUALIZAR NOMES DAS OPÇÕES
  // ========================================

  updateOptions() {
    for (const category of CATEGORIES) {
      const options =
        PLAYER_CUSTOMIZATION[category.key];

      const selected = options?.find(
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

  // ========================================
  // GIRAR PERSONAGEM
  // ========================================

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

  // ========================================
  // SALVAR PERSONAGEM
  // ========================================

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

  // ========================================
  // FECHAR CRIADOR
  // ========================================

  close() {
    if (!this.visible) return;

    this.visible = false;

    const s = this.scene;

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

    s.scale.off(
      "resize",
      this.handleResize
    );

    s.input.setDefaultCursor(
      "default"
    );

    this.container?.destroy(true);

    this.container = null;
    this.preview = null;

    this.buttons = [];
    this.optionTexts = {};
    this.hoveredButton = null;
  }

  // ========================================
  // LIMPEZA
  // ========================================

  handleShutdown() {
    this.close();
  }
}
