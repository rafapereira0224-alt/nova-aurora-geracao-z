
/* ==========================================
   NOVA AURORA — GERAÇÃO Z
   RESPONSIVE DIALOGUE V1.1
   CAIXAS DE DIÁLOGO ADAPTÁVEIS
========================================== */

export default class ResponsiveDialogue {
  static apply(scene) {
    if (
      !scene ||
      !scene.dialogueBg ||
      !scene.dialogueText
    ) {
      return;
    }

    // ======================================
    // TAMANHO REAL DA JANELA
    // ======================================

    const W = scene.scale.width;
    const H = scene.scale.height;

    const compact = H < 540;
    const narrow = W < 720;

    const margin = compact ? 14 : 26;

    const boxW = Math.max(
      240,
      W - margin * 2
    );

    const boxH = compact
      ? Math.min(174, H - 85)
      : Math.min(205, H * 0.32);

    const centerX = W / 2;
    const bottom = H - margin;

    const top = bottom - boxH;
    const centerY = top + boxH / 2;

    const innerX = margin + (compact ? 17 : 25);
    const rightX = W - innerX;

    // ======================================
    // CAIXA PRINCIPAL
    // ======================================

    scene.dialogueBg
      .setPosition(centerX, centerY)
      .setSize(boxW, boxH)
      .setStrokeStyle(2, 0x75bca6);

    // Linha decorativa superior.
    scene.dialogueAccent
      .setPosition(centerX, top + 3)
      .setSize(boxW - 4, 4);

    // ======================================
    // TÍTULO
    // ======================================

    scene.dialogueTitle
      .setOrigin(0, 0)
      .setPosition(
        innerX,
        top + (compact ? 12 : 18)
      )
      .setFontSize(compact ? 13 : 18);

    // ======================================
    // INDICADOR DE PÁGINAS
    // ======================================

    scene.dialoguePageCounter
      .setOrigin(1, 0)
      .setPosition(
        rightX,
        top + (compact ? 13 : 20)
      )
      .setFontSize(compact ? 10 : 12);

    // ======================================
    // TEXTO DO DIÁLOGO
    // ======================================

    const textSize = compact
      ? 13
      : narrow
        ? 14
        : 17;

    scene.dialogueText
      .setOrigin(0, 0)
      .setPosition(
        innerX,
        top + (compact ? 46 : 58)
      )
      .setFontSize(textSize)
      .setLineSpacing(compact ? 3 : 6)
      .setWordWrapWidth(
        Math.max(180, boxW - 52)
      );

    // ======================================
    // BOTÃO CONTINUAR
    // ======================================

    scene.dialogueHint
      .setOrigin(1, 0.5)
      .setPosition(
        rightX,
        bottom - (compact ? 12 : 18)
      )
      .setFontSize(compact ? 10 : 12);

    // ======================================
    // LIMITE DE VISUALIZAÇÃO
    // ======================================

    // Evita que o texto ultrapasse a caixa
    // em telas de menor altura.
    const availableTextHeight =
      bottom -
      (top + (compact ? 46 : 58)) -
      (compact ? 29 : 37);

    const approximateLineHeight =
      textSize * 1.4 +
      (compact ? 3 : 6);

    const maxLines = Math.max(
      2,
      Math.floor(
        availableTextHeight /
        approximateLineHeight
      )
    );

    scene.dialogueText.setMaxLines(maxLines);

    // ======================================
    // ATUALIZAR ÁREA DE HOVER
    // ======================================

    if (scene.dialogueHoverOutline) {
      scene.dialogueHoverOutline.setVisible(false);
    }
  }

  // ======================================
  // ATIVAR RESPONSIVIDADE
  // ======================================

  static attach(scene) {
    const update = () => {
      ResponsiveDialogue.apply(scene);
    };

    update();

    scene.scale.on("resize", update);

    scene.events.once("shutdown", () => {
      scene.scale.off("resize", update);
    });
  }
}
