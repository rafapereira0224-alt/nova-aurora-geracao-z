
import Phaser from "phaser";

import SaveSlotSystem from "../systems/SaveSlotSystem";

import Player, {
  DEFAULT_PLAYER_APPEARANCE,
} from "../entities/Player";

// ==========================================
// NOVA AURORA — SELEÇÃO DE HISTÓRIAS
// VERSÃO 1.0
// ==========================================

const C = {
  background: 0x071722,
  panel: 0x122e3e,
  card: 0x193b4b,
  hover: 0x285e64,
  border: 0x67bba2,
  gold: 0xffe1a3,
  mint: 0x79d6b1,
  dark: 0x0a2330,
};

const PAGE_SIZE = 4;

export default class SaveSelectScene extends Phaser.Scene {
  constructor() {
    super("SaveSelectScene");
  }

  create() {
    this.page = 0;
    this.mode = "list";
    this.playerName = "";
    this.pendingDelete = null;

    // Importa a partida antiga sem apagá-la.
    SaveSlotSystem.migrateLegacySave();

    this.keyboardHandler = (event) => {
      this.handleKeyboard(event);
    };

    this.input.keyboard.on(
      "keydown",
      this.keyboardHandler
    );

    this.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      () => {
        this.input.keyboard?.off(
          "keydown",
          this.keyboardHandler
        );

        this.input.setDefaultCursor("default");
      }
    );

    this.render();
  }

  // ========================================
  // ELEMENTOS GRÁFICOS
  // ========================================

  text(
    x,
    y,
    value,
    size = 14,
    color = "#ffffff"
  ) {
    return this.add.text(x, y, value, {
      fontFamily: "monospace",
      fontSize: `${size}px`,
      fontStyle: "bold",
      color,
      resolution: 3,
      align: "center",
    }).setOrigin(0.5);
  }

  button(
    x,
    y,
    width,
    height,
    label,
    callback,
    primary = false
  ) {
    const background = this.add
      .rectangle(
        x,
        y,
        width,
        height,
        primary ? 0x28765c : C.card
      )
      .setStrokeStyle(
        2,
        primary ? C.gold : C.border
      )
      .setInteractive({
        useHandCursor: true,
      });

    const title = this.text(
      x,
      y,
      label,
      12,
      "#ffffff"
    );

    background.on("pointerover", () => {
      background.setFillStyle(
        primary ? 0x399272 : C.hover
      );

      background.setStrokeStyle(
        2,
        C.gold
      );

      title.setColor("#ffe1a3");
    });

    background.on("pointerout", () => {
      background.setFillStyle(
        primary ? 0x28765c : C.card
      );

      background.setStrokeStyle(
        2,
        primary ? C.gold : C.border
      );

      title.setColor("#ffffff");
    });

    background.on("pointerdown", () => {
      callback?.();
    });

    return background;
  }

  // ========================================
  // REDESENHAR A TELA
  // ========================================

  render() {
    this.children.removeAll(true);

    this.drawBackground();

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

  // ========================================
  // FUNDO
  // ========================================

  drawBackground() {
    const g = this.add.graphics();

    g.fillStyle(C.background);
    g.fillRect(0, 0, 800, 600);

    // Grade discreta.
    g.lineStyle(1, 0x244e5b, 0.2);

    for (let x = 0; x <= 800; x += 40) {
      g.lineBetween(x, 0, x, 600);
    }

    for (let y = 0; y <= 600; y += 40) {
      g.lineBetween(0, y, 800, y);
    }

    // Painel.
    g.fillStyle(C.border);
    g.fillRect(39, 22, 722, 555);

    g.fillStyle(C.panel);
    g.fillRect(43, 26, 714, 547);

    g.fillStyle(C.gold);
    g.fillRect(43, 26, 714, 4);

    this.text(
      400,
      66,
      "NOVA AURORA",
      29,
      "#ffe1a3"
    );

    this.text(
      400,
      102,
      "GERAÇÃO Z — NOVOS CAMINHOS",
      12,
      "#9edfc1"
    );
  }

  // ========================================
  // LISTA DE PARTIDAS
  // ========================================

  drawSlots() {
    const slots = SaveSlotSystem.getSlots();

    this.text(
      400,
      143,
      "SELECIONE SUA HISTÓRIA",
      15,
      "#ffffff"
    );

    const totalPages = Math.max(
      1,
      Math.ceil(slots.length / PAGE_SIZE)
    );

    this.page = Phaser.Math.Clamp(
      this.page,
      0,
      totalPages - 1
    );

    const start = this.page * PAGE_SIZE;

    const visibleSlots = slots.slice(
      start,
      start + PAGE_SIZE
    );

    if (!slots.length) {
      this.text(
        400,
        280,
        "NENHUMA HISTÓRIA CRIADA",
        14,
        "#b6d4d0"
      );

      this.text(
        400,
        315,
        "Crie sua primeira aventura!",
        12,
        "#9edfc1"
      );
    }

    visibleSlots.forEach((slot, index) => {
      const summary =
        SaveSlotSystem.getSummary(slot);

      const y = 195 + index * 75;

      this.drawSlot(
        summary,
        y
      );
    });

    // ====================================
    // CRIAR NOVA HISTÓRIA
    // ====================================

    this.button(
      400,
      518,
      295,
      38,
      "+ NOVA HISTÓRIA",
      () => this.openCreate(),
      true
    );

    // ====================================
    // PAGINAÇÃO
    // ====================================

    if (totalPages > 1) {
      this.button(
        105,
        518,
        86,
        32,
        "◀ ANT.",
        () => {
          this.page = Math.max(
            0,
            this.page - 1
          );

          this.render();
        }
      );

      this.button(
        695,
        518,
        86,
        32,
        "PRÓX. ▶",
        () => {
          this.page = Math.min(
            totalPages - 1,
            this.page + 1
          );

          this.render();
        }
      );
    }

    this.text(
      400,
      553,
      `${slots.length} / ${SaveSlotSystem.getMaxSlots()} HISTÓRIAS`,
      10,
      "#a6c8c7"
    );
  }

  // ========================================
  // CARTÃO DE HISTÓRIA
  // ========================================

  drawSlot(summary, y) {
    if (!summary) return;

    const g = this.add.graphics();

    g.fillStyle(C.border, 0.75);
    g.fillRect(77, y - 30, 646, 65);

    g.fillStyle(C.card);
    g.fillRect(79, y - 28, 642, 61);

    // Ícone do jogador.
    g.fillStyle(0x2d6670);
    g.fillRect(92, y - 19, 40, 42);

    g.fillStyle(C.gold);
    g.fillRect(106, y - 11, 12, 12);

    g.fillStyle(C.mint);
    g.fillRect(100, y + 3, 24, 13);

    this.add.text(
      145,
      y - 22,
      summary.name.toUpperCase(),
      {
        fontFamily: "monospace",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#ffffff",
        resolution: 3,
      }
    );

    this.add.text(
      145,
      y,
      `${summary.chapter}  •  NÍVEL ${summary.level}`,
      {
        fontFamily: "monospace",
        fontSize: "10px",
        color: "#9edfc1",
        resolution: 3,
      }
    );

    // Barra de progresso.
    g.fillStyle(0x385563);
    g.fillRect(145, y + 21, 300, 5);

    g.fillStyle(C.mint);
    g.fillRect(
      145,
      y + 21,
      300 * summary.percent / 100,
      5
    );

    this.text(
      457,
      y + 23,
      `${summary.percent}%`,
      10,
      "#ffe1a3"
    );

    this.button(
      559,
      y,
      99,
      33,
      "JOGAR",
      () => this.playSlot(summary.id),
      true
    );

    this.button(
      666,
      y,
      86,
      33,
      "EXCLUIR",
      () => this.openDelete(summary.id)
    );
  }

  // ========================================
  // NOVA HISTÓRIA
  // ========================================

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

  drawCreateModal() {
    const g = this.add.graphics();

    g.fillStyle(C.dark);
    g.fillRect(135, 172, 530, 275);

    g.lineStyle(3, C.border);
    g.strokeRect(135, 172, 530, 275);

    this.text(
      400,
      220,
      "CRIAR NOVA HISTÓRIA",
      20,
      "#ffe1a3"
    );

    this.text(
      400,
      265,
      "DIGITE O NOME DO JOGADOR",
      12,
      "#a6d8c8"
    );

    g.fillStyle(C.card);
    g.fillRect(205, 292, 390, 45);

    g.lineStyle(2, C.border);
    g.strokeRect(205, 292, 390, 45);

    this.nameDisplay = this.text(
      400,
      314,
      this.playerName || "Seu nome...",
      15,
      this.playerName
        ? "#ffffff"
        : "#819a9d"
    );

    this.button(
      304,
      392,
      174,
      39,
      "VOLTAR",
      () => {
        this.mode = "list";
        this.render();
      }
    );

    this.button(
      496,
      392,
      174,
      39,
      "CRIAR",
      () => this.confirmCreate(),
      true
    );
  }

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

  // ========================================
  // CARREGAR PARTIDA
  // ========================================

  playSlot(id) {
    const slot = SaveSlotSystem.getSlot(id);

    if (!slot) return;

    if (!SaveSlotSystem.selectSlot(id)) {
      return;
    }

    // O Player atual utiliza esta chave para
    // recuperar a aparência ao iniciar.
    const appearance =
      slot.appearance ||
      DEFAULT_PLAYER_APPEARANCE;

    Player.saveAppearance(appearance);

    // Inicia a campanha com o perfil ativo.
    this.scene.start("BootScene");
  }

  // ========================================
  // EXCLUIR PARTIDA
  // ========================================

  openDelete(id) {
    const slot = SaveSlotSystem.getSlot(id);

    if (!slot) return;

    this.pendingDelete = id;
    this.mode = "delete";

    this.render();
  }

  drawDeleteModal() {
    const slot = SaveSlotSystem.getSlot(
      this.pendingDelete
    );

    if (!slot) {
      this.mode = "list";
      this.render();
      return;
    }

    const g = this.add.graphics();

    g.fillStyle(C.dark);
    g.fillRect(135, 172, 530, 275);

    g.lineStyle(3, C.border);
    g.strokeRect(135, 172, 530, 275);

    this.text(
      400,
      225,
      "EXCLUIR HISTÓRIA?",
      21,
      "#ffe1a3"
    );

    this.text(
      400,
      280,
      slot.name,
      16,
      "#ffffff"
    );

    this.text(
      400,
      315,
      "Esta ação não pode ser desfeita.",
      12,
      "#ffb4a9"
    );

    this.button(
      300,
      393,
      170,
      40,
      "CANCELAR",
      () => {
        this.pendingDelete = null;
        this.mode = "list";
        this.render();
      }
    );

    this.button(
      500,
      393,
      170,
      40,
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

  // ========================================
  // TECLADO — NOME DO JOGADOR
  // ========================================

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
