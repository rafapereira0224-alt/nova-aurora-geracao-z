
import Phaser from "phaser";
import SaveSlotSystem from "../systems/SaveSlotSystem";
import Player, {
  DEFAULT_PLAYER_APPEARANCE,
} from "../entities/Player";

// ===========================================
// NOVA AURORA — GERAÇÃO Z
// SELEÇÃO DE HISTÓRIAS RESPONSIVA — V1.1
// ===========================================

const C = {
  background: 0x071722,
  panel: 0x122e3e,
  card: 0x193b4b,
  hover: 0x285e64,
  border: 0x67bba2,
  gold: 0xffe1a3,
  mint: 0x79d6b1,
  dark: 0x0a2330,
  muted: 0x294d5b,
  white: "#f4faf8",
};

const MAX_PAGE_SIZE = 4;

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value));

export default class SaveSelectScene extends Phaser.Scene {
  constructor() {
    super("SaveSelectScene");
  }

  // =========================================
  // INICIALIZAÇÃO
  // =========================================

  create() {
    this.page = 0;
    this.mode = "list";
    this.playerName = "";
    this.pendingDelete = null;
    this.nameDisplay = null;

    SaveSlotSystem.migrateLegacySave();

    this.keyboardHandler = (event) => {
      this.handleKeyboard(event);
    };

    this.resizeHandler = () => {
      this.render();
    };

    this.input.keyboard.on(
      "keydown",
      this.keyboardHandler
    );

    this.scale.on(
      "resize",
      this.resizeHandler
    );

    this.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      () => {
        this.input.keyboard?.off(
          "keydown",
          this.keyboardHandler
        );

        this.scale.off(
          "resize",
          this.resizeHandler
        );

        this.input.setDefaultCursor("default");
      }
    );

    this.render();
  }

  // =========================================
  // LAYOUT RESPONSIVO
  // =========================================

  getLayout() {
    const W = this.scale.width;
    const H = this.scale.height;

    const compact = H < 540;
    const portrait = W < H && W < 600;

    const margin = clamp(
      Math.min(W, H) * 0.025,
      8,
      24
    );

    const panelX = margin;
    const panelY = margin;
    const panelW = W - margin * 2;
    const panelH = H - margin * 2;

    const centerX = W / 2;
    const centerY = H / 2;

    // A moldura ocupa a tela inteira,
    // mas os cartões têm largura confortável.
    const contentW = Math.min(
      panelW - (compact ? 30 : 64),
      1000
    );

    const contentX =
      centerX - contentW / 2;

    const titleY =
      panelY + (compact ? 35 : 63);

    const subtitleY =
      panelY + (compact ? 67 : 103);

    const sectionY =
      panelY + (compact ? 98 : 148);

    const cardH = compact ? 54 : 80;
    const cardGap = compact ? 9 : 12;

    const listTop =
      panelY + (compact ? 119 : 183);

    const footerY =
      panelY + panelH - (compact ? 19 : 33);

    const createY =
      footerY - (compact ? 28 : 49);

    const createH = compact ? 32 : 45;

    const listBottom =
      createY - createH / 2 - 15;

    const available =
      listBottom - listTop;

    const pageSize = clamp(
      Math.floor(
        (available + cardGap) /
        (cardH + cardGap)
      ),
      1,
      MAX_PAGE_SIZE
    );

    return {
      W,
      H,
      compact,
      portrait,
      margin,
      panelX,
      panelY,
      panelW,
      panelH,
      centerX,
      centerY,
      contentW,
      contentX,
      titleY,
      subtitleY,
      sectionY,
      cardH,
      cardGap,
      listTop,
      footerY,
      createY,
      createH,
      pageSize,
    };
  }

  // =========================================
  // UTILITÁRIOS DE TEXTO
  // =========================================

  text(
    x,
    y,
    value,
    size = 14,
    color = C.white,
    options = {}
  ) {
    return this.add.text(x, y, value, {
      fontFamily: "monospace",
      fontSize: `${size}px`,
      fontStyle: "bold",
      color,
      resolution: 2,
      align: "center",
      ...options,
    }).setOrigin(0.5);
  }

  fitLabel(value, maxWidth, fontSize) {
    const text = String(value ?? "");

    // Aproximação adequada para fonte monospace.
    const maxChars = Math.max(
      4,
      Math.floor(maxWidth / (fontSize * 0.65))
    );

    if (text.length <= maxChars) {
      return text;
    }

    return (
      text.slice(0, maxChars - 3) + "..."
    );
  }

  // =========================================
  // BOTÕES
  // =========================================

  button(
    x,
    y,
    width,
    height,
    label,
    callback,
    primary = false,
    fontSize = 12
  ) {
    const normalColor = primary
      ? 0x28765c
      : C.card;

    const hoverColor = primary
      ? 0x399272
      : C.hover;

    const bg = this.add
      .rectangle(
        x,
        y,
        width,
        height,
        normalColor
      )
      .setStrokeStyle(
        2,
        primary ? C.gold : C.border
      )
      .setInteractive({
        useHandCursor: true,
      });

    const text = this.text(
      x,
      y,
      label,
      fontSize
    );

    // Texto fica acima do botão, mas não
    // captura eventos de entrada.
    bg.on("pointerover", () => {
      bg.setFillStyle(hoverColor);
      bg.setStrokeStyle(2, C.gold);
      text.setColor("#ffe1a3");
    });

    bg.on("pointerout", () => {
      bg.setFillStyle(normalColor);
      bg.setStrokeStyle(
        2,
        primary ? C.gold : C.border
      );
      text.setColor("#ffffff");
    });

    bg.on("pointerdown", () => {
      callback?.();
    });

    return bg;
  }

  // =========================================
  // RENDERIZAÇÃO
  // =========================================

  render() {
    this.children.removeAll(true);

    this.nameDisplay = null;
    this.layout = this.getLayout();

    this.cameras.main.setBackgroundColor(
      C.background
    );

    this.drawBackground();

    if (this.layout.portrait) {
      this.drawRotateMessage();
      return;
    }

    if (this.mode === "create") {
      this.drawCreateModal();
      return;
    }

    if (this.mode === "delete") {
      this.drawDeleteModal();
      return;
    }

    this.drawSlots();
  }

  // =========================================
  // FUNDO DE TELA CHEIA
  // =========================================

  drawBackground() {
    const L = this.layout;
    const g = this.add.graphics();

    g.fillStyle(C.background);
    g.fillRect(0, 0, L.W, L.H);

    // Grade de fundo.
    g.lineStyle(1, 0x244e5b, 0.23);

    for (let x = 0; x <= L.W; x += 40) {
      g.lineBetween(x, 0, x, L.H);
    }

    for (let y = 0; y <= L.H; y += 40) {
      g.lineBetween(0, y, L.W, y);
    }

    // Moldura externa.
    g.fillStyle(C.border);
    g.fillRect(
      L.panelX,
      L.panelY,
      L.panelW,
      L.panelH
    );

    // Fundo da moldura.
    g.fillStyle(C.panel);
    g.fillRect(
      L.panelX + 4,
      L.panelY + 4,
      L.panelW - 8,
      L.panelH - 8
    );

    // Destaque superior.
    g.fillStyle(C.gold);
    g.fillRect(
      L.panelX + 4,
      L.panelY + 4,
      L.panelW - 8,
      3
    );

    // Canto esquerdo.
    g.fillRect(
      L.panelX + 4,
      L.panelY + 4,
      27,
      4
    );

    g.fillRect(
      L.panelX + 4,
      L.panelY + 4,
      4,
      24
    );

    // Canto direito.
    g.fillRect(
      L.panelX + L.panelW - 31,
      L.panelY + 4,
      27,
      4
    );

    g.fillRect(
      L.panelX + L.panelW - 8,
      L.panelY + 4,
      4,
      24
    );

    this.text(
      L.centerX,
      L.titleY,
      "NOVA AURORA",
      L.compact ? 25 : 36,
      "#ffe1a3"
    );

    this.text(
      L.centerX,
      L.subtitleY,
      "GERAÇÃO Z — NOVOS CAMINHOS",
      L.compact ? 10 : 13,
      "#9edfc1"
    );
  }

  // =========================================
  // CELULAR EM PÉ
  // =========================================

  drawRotateMessage() {
    const L = this.layout;

    this.text(
      L.centerX,
      L.H * 0.49,
      "GIRE O CELULAR",
      21,
      "#ffe1a3"
    );

    this.text(
      L.centerX,
      L.H * 0.56,
      "USE O MODO PAISAGEM",
      12,
      "#9edfc1"
    );
  }

  // =========================================
  // LISTAGEM DE HISTÓRIAS
  // =========================================

  drawSlots() {
    const L = this.layout;
    const slots = SaveSlotSystem.getSlots();

    this.text(
      L.centerX,
      L.sectionY,
      "SELECIONE SUA HISTÓRIA",
      L.compact ? 12 : 18,
      "#ffffff"
    );

    const totalPages = Math.max(
      1,
      Math.ceil(slots.length / L.pageSize)
    );

    this.page = clamp(
      this.page,
      0,
      totalPages - 1
    );

    const firstIndex =
      this.page * L.pageSize;

    const currentSlots = slots.slice(
      firstIndex,
      firstIndex + L.pageSize
    );

    if (slots.length === 0) {
      this.text(
        L.centerX,
        L.listTop + 47,
        "NENHUMA HISTÓRIA CRIADA",
        L.compact ? 13 : 18,
        "#b6d4d0"
      );

      this.text(
        L.centerX,
        L.listTop + 77,
        "CRIE SUA PRIMEIRA AVENTURA!",
        L.compact ? 10 : 13,
        "#9edfc1"
      );
    }

    currentSlots.forEach((slot, index) => {
      const summary =
        SaveSlotSystem.getSummary(slot);

      const y =
        L.listTop +
        index * (L.cardH + L.cardGap);

      this.drawSlot(summary, y);
    });

    // Botão de criação.
    const createW = Math.min(
      300,
      L.contentW * 0.43
    );

    this.button(
      L.centerX,
      L.createY,
      createW,
      L.createH,
      "+ NOVA HISTÓRIA",
      () => this.openCreate(),
      true,
      L.compact ? 11 : 13
    );

    // Paginação, sem sobreposição.
    if (totalPages > 1) {
      const pageButtonW = L.compact
        ? 77
        : 105;

      const offset =
        createW / 2 +
        pageButtonW / 2 +
        12;

      this.button(
        L.centerX - offset,
        L.createY,
        pageButtonW,
        L.compact ? 30 : 39,
        "◀ ANT.",
        () => {
          this.page = Math.max(
            0,
            this.page - 1
          );
          this.render();
        },
        false,
        L.compact ? 9 : 11
      );

      this.button(
        L.centerX + offset,
        L.createY,
        pageButtonW,
        L.compact ? 30 : 39,
        "PRÓX. ▶",
        () => {
          this.page = Math.min(
            totalPages - 1,
            this.page + 1
          );
          this.render();
        },
        false,
        L.compact ? 9 : 11
      );
    }

    this.text(
      L.centerX,
      L.footerY,
      `${slots.length} / ${SaveSlotSystem.getMaxSlots()} HISTÓRIAS  •  PÁGINA ${this.page + 1}/${totalPages}`,
      L.compact ? 9 : 11,
      "#a6c8c7"
    );
  }

  // =========================================
  // CARTÃO DE HISTÓRIA
  // =========================================

  drawSlot(summary, y) {
    if (!summary) return;

    const L = this.layout;
    const g = this.add.graphics();

    const x = L.contentX;
    const w = L.contentW;
    const h = L.cardH;
    const cy = y + h / 2;

    // Moldura.
    g.fillStyle(C.border, 0.78);
    g.fillRect(x, y, w, h);

    g.fillStyle(C.card);
    g.fillRect(
      x + 2,
      y + 2,
      w - 4,
      h - 4
    );

    // Ícone do protagonista.
    const avatar = L.compact ? 32 : 46;
    const ax = x + 12;
    const ay = cy - avatar / 2;

    g.fillStyle(0x2d6670);
    g.fillRect(ax, ay, avatar, avatar);

    g.fillStyle(C.gold);
    g.fillRect(
      ax + avatar * 0.34,
      ay + avatar * 0.17,
      avatar * 0.32,
      avatar * 0.28
    );

    g.fillStyle(C.mint);
    g.fillRect(
      ax + avatar * 0.20,
      ay + avatar * 0.52,
      avatar * 0.60,
      avatar * 0.31
    );

    // Botões à direita.
    const buttonH = L.compact ? 30 : 39;
    const playW = L.compact ? 82 : 105;
    const deleteW = L.compact ? 79 : 100;
    const gap = 10;

    const right = x + w - 12;

    const deleteX =
      right - deleteW / 2;

    const playX =
      right -
      deleteW -
      gap -
      playW / 2;

    // Conteúdo à esquerda.
    const textX = ax + avatar + 15;
    const textRight =
      playX - playW / 2 - 20;

    const availableW = Math.max(
      45,
      textRight - textX
    );

    const nameSize = L.compact ? 12 : 16;

    const name = this.fitLabel(
      summary.name.toUpperCase(),
      availableW,
      nameSize
    );

    const info = this.fitLabel(
      `${summary.chapter} • NÍVEL ${summary.level}`,
      availableW,
      L.compact ? 9 : 11
    );

    this.add.text(
      textX,
      y + (L.compact ? 6 : 10),
      name,
      {
        fontFamily: "monospace",
        fontSize: `${nameSize}px`,
        fontStyle: "bold",
        color: "#ffffff",
        resolution: 2,
      }
    );

    this.add.text(
      textX,
      y + (L.compact ? 23 : 35),
      info,
      {
        fontFamily: "monospace",
        fontSize: L.compact
          ? "9px"
          : "11px",
        color: "#9edfc1",
        resolution: 2,
      }
    );

    // Progresso.
    const barY =
      y + h - (L.compact ? 7 : 12);

    const barW = Math.max(
      25,
      Math.min(310, availableW - 47)
    );

    g.fillStyle(C.muted);
    g.fillRect(textX, barY, barW, 5);

    g.fillStyle(C.mint);
    g.fillRect(
      textX,
      barY,
      barW *
        clamp(
          Number(summary.percent) / 100,
          0,
          1
        ),
      5
    );

    this.add.text(
      textX + barW + 9,
      barY - 4,
      `${summary.percent}%`,
      {
        fontFamily: "monospace",
        fontSize: L.compact
          ? "9px"
          : "10px",
        fontStyle: "bold",
        color: "#ffe1a3",
        resolution: 2,
      }
    );

    // Jogar.
    this.button(
      playX,
      cy,
      playW,
      buttonH,
      "JOGAR",
      () => this.playSlot(summary.id),
      true,
      L.compact ? 10 : 12
    );

    // Excluir.
    this.button(
      deleteX,
      cy,
      deleteW,
      buttonH,
      "EXCLUIR",
      () => this.openDelete(summary.id),
      false,
      L.compact ? 10 : 12
    );
  }

  // =========================================
  // CRIAR NOVA HISTÓRIA
  // =========================================

  openCreate() {
    const slots = SaveSlotSystem.getSlots();

    if (
      slots.length >=
      SaveSlotSystem.getMaxSlots()
    ) {
      return;
    }

    this.mode = "create";
    this.playerName = "";
    this.render();
  }

  // =========================================
  // DIMENSÕES DOS MODAIS
  // =========================================

  getModalBounds() {
    const L = this.layout;

    const width = Math.min(
      L.panelW - 32,
      560
    );

    const height = Math.min(
      L.panelH - 30,
      L.compact ? 240 : 300
    );

    return {
      x: L.centerX - width / 2,
      y: L.centerY - height / 2,
      width,
      height,
      cx: L.centerX,
      cy: L.centerY,
    };
  }

  // =========================================
  // MODAL DE CRIAÇÃO
  // =========================================

  drawCreateModal() {
    const M = this.getModalBounds();
    const compact = this.layout.compact;

    const g = this.add.graphics();

    g.fillStyle(C.dark);
    g.fillRect(
      M.x,
      M.y,
      M.width,
      M.height
    );

    g.lineStyle(3, C.border);
    g.strokeRect(
      M.x,
      M.y,
      M.width,
      M.height
    );

    this.text(
      M.cx,
      M.y + 37,
      "CRIAR NOVA HISTÓRIA",
      compact ? 17 : 22,
      "#ffe1a3"
    );

    this.text(
      M.cx,
      M.y + 76,
      "DIGITE O NOME DO JOGADOR",
      compact ? 11 : 13,
      "#a6d8c8"
    );

    const fieldW = M.width - 70;
    const fieldY = M.y + 101;

    g.fillStyle(C.card);
    g.fillRect(
      M.cx - fieldW / 2,
      fieldY,
      fieldW,
      42
    );

    g.lineStyle(2, C.border);
    g.strokeRect(
      M.cx - fieldW / 2,
      fieldY,
      fieldW,
      42
    );

    this.nameDisplay = this.text(
      M.cx,
      fieldY + 21,
      this.playerName || "Seu nome...",
      compact ? 13 : 15,
      this.playerName
        ? "#ffffff"
        : "#819a9d"
    );

    const buttonY =
      M.y + M.height - 35;

    const buttonW = Math.min(
      (M.width - 70) / 2,
      180
    );

    this.button(
      M.cx - buttonW / 2 - 10,
      buttonY,
      buttonW,
      38,
      "VOLTAR",
      () => {
        this.mode = "list";
        this.render();
      }
    );

    this.button(
      M.cx + buttonW / 2 + 10,
      buttonY,
      buttonW,
      38,
      "CRIAR",
      () => this.confirmCreate(),
      true
    );
  }

  // =========================================
  // CONFIRMAR NOVA HISTÓRIA
  // =========================================

  confirmCreate() {
    const name = this.playerName.trim();

    if (!name) {
      this.nameDisplay?.setText(
        "DIGITE UM NOME!"
      );
      return;
    }

    const appearance = {
      ...DEFAULT_PLAYER_APPEARANCE,
    };

    const slot = SaveSlotSystem.createSlot(
      name,
      appearance
    );

    if (!slot) {
      this.nameDisplay?.setText(
        "ERRO AO CRIAR PARTIDA"
      );
      return;
    }

    this.playSlot(slot.id);
  }

  // =========================================
  // ABRIR HISTÓRIA
  // =========================================

  playSlot(id) {
    const slot = SaveSlotSystem.getSlot(id);

    if (!slot) return;

    if (!SaveSlotSystem.selectSlot(id)) {
      return;
    }

    const appearance =
      slot.appearance ||
      DEFAULT_PLAYER_APPEARANCE;

    Player.saveAppearance(appearance);

    this.scene.start("BootScene");
  }

  // =========================================
  // EXCLUSÃO
  // =========================================

  openDelete(id) {
    const slot = SaveSlotSystem.getSlot(id);

    if (!slot) return;

    this.pendingDelete = id;
    this.mode = "delete";

    this.render();
  }

  // =========================================
  // MODAL DE EXCLUSÃO
  // =========================================

  drawDeleteModal() {
    const slot = SaveSlotSystem.getSlot(
      this.pendingDelete
    );

    if (!slot) {
      this.mode = "list";
      this.render();
      return;
    }

    const M = this.getModalBounds();
    const compact = this.layout.compact;

    const g = this.add.graphics();

    g.fillStyle(C.dark);
    g.fillRect(
      M.x,
      M.y,
      M.width,
      M.height
    );

    g.lineStyle(3, C.border);
    g.strokeRect(
      M.x,
      M.y,
      M.width,
      M.height
    );

    this.text(
      M.cx,
      M.y + 44,
      "EXCLUIR HISTÓRIA?",
      compact ? 17 : 22,
      "#ffe1a3"
    );

    this.text(
      M.cx,
      M.y + 89,
      this.fitLabel(
        slot.name,
        M.width - 50,
        16
      ),
      16,
      "#ffffff"
    );

    this.text(
      M.cx,
      M.y + 125,
      "Esta ação não pode ser desfeita.",
      compact ? 10 : 12,
      "#ffb4a9"
    );

    const buttonY =
      M.y + M.height - 36;

    const buttonW = Math.min(
      (M.width - 70) / 2,
      180
    );

    this.button(
      M.cx - buttonW / 2 - 10,
      buttonY,
      buttonW,
      38,
      "CANCELAR",
      () => {
        this.pendingDelete = null;
        this.mode = "list";
        this.render();
      }
    );

    this.button(
      M.cx + buttonW / 2 + 10,
      buttonY,
      buttonW,
      38,
      "EXCLUIR",
      () => {
        SaveSlotSystem.deleteSlot(
          this.pendingDelete
        );

        this.pendingDelete = null;
        this.mode = "list";
        this.render();
      },
      true
    );
  }

  // =========================================
  // TECLADO
  // =========================================

  handleKeyboard(event) {
    if (this.mode === "delete") {
      if (event.key === "Escape") {
        this.pendingDelete = null;
        this.mode = "list";
        this.render();
      }

      return;
    }

    if (this.mode !== "create") {
      return;
    }

    if (event.key === "Escape") {
      this.mode = "list";
      this.render();
      return;
    }

    if (event.key === "Enter") {
      this.confirmCreate();
      return;
    }

    if (event.key === "Backspace") {
      event.preventDefault();

      this.playerName =
        this.playerName.slice(0, -1);
    } else if (
      event.key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      this.playerName.length < 22
    ) {
      this.playerName += event.key;
    }

    if (this.nameDisplay?.active) {
      this.nameDisplay.setText(
        this.playerName || "Seu nome..."
      );

      this.nameDisplay.setColor(
        this.playerName
          ? "#ffffff"
          : "#819a9d"
      );
    }
  }
}
