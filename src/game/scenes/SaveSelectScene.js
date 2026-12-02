
import Phaser from "phaser";
import SaveSlotSystem from "../systems/SaveSlotSystem";
import SaveSelectSceneBase from "./SaveSelectSceneBase";

// ==========================================
// NOVA AURORA — GERAÇÃO Z
// SAVE SELECT V1.1 — POLIMENTO FINAL
//
// Layout compacto e centralizado
// Cartões com melhor hierarquia visual
// Progresso destacado
// Botões responsivos
// Salvamentos e modais preservados
// ==========================================

const C = {
  card: 0x1b4050,
  cardHover: 0x24576a,
  border: 0x67bba2,
  mint: 0x79d6b1,
  gold: 0xffe1a3,
  muted: 0x294d5b,
  avatar: 0x2d6670,
  dark: 0x102c39,
  white: "#f4faf8",
};

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value));

export default class SaveSelectScene
  extends SaveSelectSceneBase {

  // ========================================
  // LAYOUT PRINCIPAL
  // ========================================

  getLayout() {
    const L = super.getLayout();

    const compact = L.H < 540;
    const margin = compact ? 10 : 22;

    L.compact = compact;

    // Centraliza uma moldura mais compacta.
    L.panelW = Math.min(
      L.W - margin * 2,
      compact ? 920 : 1050
    );

    L.panelH = Math.min(
      L.H - margin * 2,
      compact ? 310 : 620
    );

    L.panelX = (L.W - L.panelW) / 2;
    L.panelY = (L.H - L.panelH) / 2;

    L.centerX = L.W / 2;
    L.centerY = L.H / 2;

    L.contentW = Math.min(
      L.panelW - (compact ? 28 : 70),
      890
    );

    L.contentX =
      L.centerX - L.contentW / 2;

    // Cabeçalho.
    L.titleY =
      L.panelY + (compact ? 31 : 61);

    L.subtitleY =
      L.panelY + (compact ? 56 : 102);

    L.sectionY =
      L.panelY + (compact ? 80 : 145);

    // Histórias.
    L.cardH = compact ? 100 : 120;
    L.cardGap = compact ? 9 : 16;

    L.listTop =
      L.panelY + (compact ? 105 : 185);

    // Rodapé.
    L.createH = compact ? 37 : 46;

    L.createY =
      L.panelY + L.panelH -
      (compact ? 52 : 80);

    L.footerY =
      L.panelY + L.panelH -
      (compact ? 17 : 25);

    const listBottom =
      L.createY -
      L.createH / 2 -
      12;

    const available =
      listBottom - L.listTop;

    L.pageSize = clamp(
      Math.floor(
        (available + L.cardGap) /
        (L.cardH + L.cardGap)
      ),
      1,
      4
    );

    return L;
  }

  // ========================================
  // BOTÃO COM HOVER
  // ========================================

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
    const normal = primary
      ? 0x28765c
      : C.dark;

    const hover = primary
      ? 0x369b75
      : C.cardHover;

    const background = this.add
      .rectangle(
        x,
        y,
        width,
        height,
        normal
      )
      .setStrokeStyle(
        2,
        primary ? C.gold : C.border
      )
      .setInteractive({
        useHandCursor: true,
      });

    const title = this.add
      .text(x, y, label, {
        fontFamily: "monospace",
        fontSize: `${fontSize}px`,
        fontStyle: "bold",
        color: "#ffffff",
        resolution: 2,
      })
      .setOrigin(0.5);

    background.on("pointerover", () => {
      background.setFillStyle(hover);
      background.setStrokeStyle(2, C.gold);
      title.setColor("#ffe1a3");
    });

    background.on("pointerout", () => {
      background.setFillStyle(normal);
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
  // LISTA DE HISTÓRIAS
  // ========================================

  drawSlots() {
    const L = this.layout;

    const slots =
      SaveSlotSystem.getSlots();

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

    // ======================================
    // TÍTULO DA SEÇÃO
    // ======================================

    this.text(
      L.centerX,
      L.sectionY,
      "SELECIONE SUA HISTÓRIA",
      L.compact ? 13 : 18,
      "#ffffff"
    );

    // ======================================
    // SEM SALVAMENTOS
    // ======================================

    if (!slots.length) {
      this.text(
        L.centerX,
        L.listTop + 35,
        "NENHUMA HISTÓRIA CRIADA",
        L.compact ? 13 : 18,
        "#ffffff"
      );

      this.text(
        L.centerX,
        L.listTop + 65,
        "CRIE SUA PRIMEIRA AVENTURA!",
        L.compact ? 11 : 14,
        "#9edfc1"
      );
    }

    // ======================================
    // DESENHAR OS CARTÕES
    // ======================================

    currentSlots.forEach((slot, index) => {
      const summary =
        SaveSlotSystem.getSummary(slot);

      this.drawSlot(
        summary,
        L.listTop +
          index * (L.cardH + L.cardGap)
      );
    });

    // ======================================
    // NOVA HISTÓRIA
    // ======================================

    const lastBottom =
      currentSlots.length
        ? L.listTop +
          currentSlots.length * L.cardH +
          (currentSlots.length - 1) *
            L.cardGap
        : L.listTop + 65;

    const buttonY = Math.min(
      lastBottom +
        (L.compact ? 18 : 25) +
        L.createH / 2,
      L.createY
    );

    const createW = Math.min(
      L.compact ? 240 : 320,
      L.contentW * 0.42
    );

    this.button(
      L.centerX,
      buttonY,
      createW,
      L.createH,
      "+ NOVA HISTÓRIA",
      () => this.openCreate(),
      true,
      L.compact ? 12 : 14
    );

    // ======================================
    // PAGINAÇÃO
    // ======================================

    if (totalPages > 1) {
      const pageW = L.compact ? 73 : 105;

      const offset =
        createW / 2 +
        pageW / 2 +
        10;

      this.button(
        L.centerX - offset,
        buttonY,
        pageW,
        L.compact ? 32 : 40,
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
        buttonY,
        pageW,
        L.compact ? 32 : 40,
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

    // ======================================
    // RODAPÉ
    // ======================================

    this.text(
      L.centerX,
      L.footerY,
      `${slots.length} / ${SaveSlotSystem.getMaxSlots()} HISTÓRIAS  •  PÁGINA ${this.page + 1}/${totalPages}`,
      L.compact ? 10 : 12,
      "#a6c8c7"
    );
  }

  // ========================================
  // CARTÃO DE HISTÓRIA
  // ========================================

  drawSlot(summary, y) {
    if (!summary) return;

    const L = this.layout;
    const compact = L.compact;

    const x = L.contentX;
    const w = L.contentW;
    const h = L.cardH;

    const g = this.add.graphics();

    // Sombra.
    g.fillStyle(0x000000, 0.25);
    g.fillRect(x + 4, y + 5, w, h);

    // Moldura.
    g.fillStyle(C.border);
    g.fillRect(x, y, w, h);

    // Fundo.
    g.fillStyle(C.card);
    g.fillRect(x + 2, y + 2, w - 4, h - 4);

    // Destaque lateral.
    g.fillStyle(C.mint);
    g.fillRect(x + 2, y + 3, 4, h - 6);

    // ======================================
    // CABEÇALHO DO CARD
    // ======================================

    const avatarSize = compact ? 47 : 62;

    const avatarX = x + 16;
    const avatarY = y + (compact ? 10 : 15);

    // Moldura do avatar.
    g.fillStyle(C.avatar);
    g.fillRect(
      avatarX,
      avatarY,
      avatarSize,
      avatarSize
    );

    // Personagem pixel art simplificado.
    g.fillStyle(C.gold);
    g.fillRect(
      avatarX + avatarSize * 0.34,
      avatarY + avatarSize * 0.16,
      avatarSize * 0.32,
      avatarSize * 0.28
    );

    g.fillStyle(C.mint);
    g.fillRect(
      avatarX + avatarSize * 0.19,
      avatarY + avatarSize * 0.52,
      avatarSize * 0.62,
      avatarSize * 0.3
    );

    // ======================================
    // BOTÕES
    // ======================================

    const buttonH = compact ? 34 : 44;
    const playW = compact ? 87 : 114;
    const deleteW = compact ? 84 : 105;
    const buttonGap = 9;

    const right = x + w - 14;
    const buttonY = y + (compact ? 31 : 42);

    const deleteX =
      right - deleteW / 2;

    const playX =
      right -
      deleteW -
      buttonGap -
      playW / 2;

    // ======================================
    // TEXTOS
    // ======================================

    const textX =
      avatarX +
      avatarSize +
      (compact ? 15 : 20);

    const availableW = Math.max(
      30,
      playX - playW / 2 - textX - 12
    );

    const nameSize = compact ? 16 : 20;
    const detailSize = compact ? 12 : 14;

    this.add.text(
      textX,
      y + (compact ? 13 : 18),
      this.fitLabel(
        String(summary.name || "MINHA HISTÓRIA")
          .toUpperCase(),
        availableW,
        nameSize
      ),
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
      y + (compact ? 40 : 51),
      this.fitLabel(
        `${summary.chapter} • NÍVEL ${summary.level}`,
        availableW,
        detailSize
      ),
      {
        fontFamily: "monospace",
        fontSize: `${detailSize}px`,
        color: "#a6e1c8",
        resolution: 2,
      }
    );

    // ======================================
    // SEPARADOR E PROGRESSO
    // ======================================

    const separatorY =
      y + h - (compact ? 31 : 38);

    g.fillStyle(C.border, 0.35);
    g.fillRect(
      x + 14,
      separatorY,
      w - 28,
      1
    );

    const barX = x + 17;
    const barY = y + h - (compact ? 18 : 23);
    const barH = compact ? 8 : 10;

    const percent = clamp(
      Number(summary.percent) || 0,
      0,
      100
    );

    const barW =
      w - (compact ? 88 : 105);

    // Barra vazia.
    g.fillStyle(C.muted);
    g.fillRect(barX, barY, barW, barH);

    // Barra preenchida.
    g.fillStyle(C.mint);
    g.fillRect(
      barX,
      barY,
      barW * percent / 100,
      barH
    );

    // Porcentagem.
    this.add.text(
      barX + barW + 12,
      barY - 5,
      `${percent}%`,
      {
        fontFamily: "monospace",
        fontSize: compact ? "12px" : "14px",
        fontStyle: "bold",
        color: "#ffe1a3",
        resolution: 2,
      }
    );

    // ======================================
    // JOGAR
    // ======================================

    this.button(
      playX,
      buttonY,
      playW,
      buttonH,
      "JOGAR",
      () => this.playSlot(summary.id),
      true,
      compact ? 11 : 13
    );

    // ======================================
    // EXCLUIR
    // ======================================

    this.button(
      deleteX,
      buttonY,
      deleteW,
      buttonH,
      "EXCLUIR",
      () => this.openDelete(summary.id),
      false,
      compact ? 10 : 12
    );
  }
}
