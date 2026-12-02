
/* ==========================================
   NOVA AURORA — GERAÇÃO Z
   RESPONSIVE HUD V1.1
========================================== */

export default class ResponsiveHUD {
  static attach(scene) {
    const update = () => {
      ResponsiveHUD.apply(scene);
    };

    scene.scale.on("resize", update);

    scene.events.once("shutdown", () => {
      scene.scale.off("resize", update);
    });

    update();
  }

  static panel(g, x, y, w, h) {
    if (!g) return;

    g.clear();

    g.fillStyle(0x07141e, 0.55);
    g.fillRect(x + 3, y + 4, w, h);

    g.fillStyle(0x527f80);
    g.fillRect(x, y, w, h);

    g.fillStyle(0x142f40);
    g.fillRect(x + 2, y + 2, w - 4, h - 4);

    g.fillStyle(0x79d6b1);
    g.fillRect(x + 2, y + 2, w - 4, 3);

    g.fillStyle(0x0d2533);
    g.fillRect(x + 2, y + h - 5, w - 4, 3);
  }

  static topCard(g, x, y, w, h) {
    g.fillStyle(0x173b4b);
    g.fillRect(x, y, w, h);

    g.fillStyle(0x79d6b1);
    g.fillRect(x, y, w, 2);

    g.fillStyle(0x0d2533);
    g.fillRect(x, y + h - 3, w, 3);
  }

  static apply(scene) {
    if (
      !scene.hudGraphics ||
      !scene.missionPanel ||
      !scene.xpPanel
    ) {
      return;
    }

    const W = scene.scale.width;
    const H = scene.scale.height;

    const compact = H < 540;

    const margin = compact ? 8 : 12;
    const gap = compact ? 8 : 12;

    const topY = compact ? 5 : 9;
    const topH = compact ? 33 : 37;

    const missionY = compact ? 49 : 66;
    const missionH = compact ? 66 : 74;

    // ======================================
    // 1. BARRA SUPERIOR
    // ======================================

    const g = scene.hudGraphics;
    g.clear();

    const barH = compact ? 45 : 55;

    g.fillStyle(0x0d2533);
    g.fillRect(0, 0, W, barH);

    g.fillStyle(0x4c9e8b);
    g.fillRect(0, barH - 2, W, 2);

    const locationW = Math.min(250, W * 0.30);
    const clockW = Math.min(230, W * 0.26);
    const statsW = Math.min(230, W * 0.27);

    const locationX = margin;
    const clockX = (W - clockW) / 2;
    const statsX = W - margin - statsW;

    this.topCard(
      g,
      locationX,
      topY,
      locationW,
      topH
    );

    this.topCard(
      g,
      clockX,
      topY,
      clockW,
      topH
    );

    this.topCard(
      g,
      statsX,
      topY,
      statsW,
      topH
    );

    // Indicador de localização.
    const dotX = locationX + 16;
    const dotY = topY + topH / 2;

    g.fillStyle(0x83dfb2);
    g.fillCircle(dotX, dotY, 6);

    g.fillStyle(0x173b4b);
    g.fillCircle(dotX, dotY, 2.5);

    scene.locationText
      ?.setPosition(
        locationX + 30,
        topY + (compact ? 9 : 10)
      )
      .setFontSize(compact ? 11 : 13);

    scene.clockHUD
      ?.setPosition(
        clockX + clockW / 2,
        topY + topH / 2
      )
      .setFontSize(compact ? 12 : 14);

    scene.statsHUD
      ?.setPosition(
        statsX + statsW / 2,
        topY + topH / 2
      )
      .setFontSize(compact ? 11 : 13);

    // ======================================
    // 2. BOTÃO H
    // ======================================

    const toggleX =
      clockX + clockW + gap + 26;

    const toggleY = topY + topH / 2;

    scene.hudToggleBg
      ?.setPosition(toggleX, toggleY);

    scene.hudToggleText
      ?.setPosition(toggleX, toggleY);

    // ======================================
    // 3. PAINÉIS DE MISSÃO E XP
    // ======================================

    const xpW = compact ? 208 : 250;
    const xpX = W - margin - xpW;

    const missionX = margin;
    const missionW = Math.max(
      250,
      xpX - gap - missionX
    );

    this.panel(
      scene.missionPanel,
      missionX,
      missionY,
      missionW,
      missionH
    );

    this.panel(
      scene.xpPanel,
      xpX,
      missionY,
      xpW,
      missionH
    );

    // ======================================
    // 4. TEXTOS DA MISSÃO
    // ======================================

    scene.missionCategory
      ?.setPosition(
        missionX + 14,
        missionY + 11
      )
      .setFontSize(compact ? 9 : 10);

    scene.missionStatus
      ?.setPosition(
        missionX + missionW - 14,
        missionY + 11
      )
      .setFontSize(compact ? 9 : 10);

    const bodyX = missionX + 14;

    scene.missionBodyText
      ?.setPosition(
        bodyX,
        missionY + (compact ? 29 : 33)
      )
      .setFontSize(compact ? 12 : 14)
      .setWordWrapWidth(
        missionW - 28
      );

    scene.missionChapter
      ?.setPosition(
        bodyX,
        missionY + missionH - 17
      )
      .setFontSize(compact ? 8 : 9);

    // ======================================
    // 5. TEXTOS DE EXPERIÊNCIA
    // ======================================

    scene.xpTitle
      ?.setPosition(
        xpX + 14,
        missionY + 12
      )
      .setFontSize(compact ? 10 : 11);

    scene.xpPercent
      ?.setPosition(
        xpX + xpW - 14,
        missionY + 12
      );

    const xpBarX = xpX + 14;
    const xpBarY =
      missionY + (compact ? 35 : 39);

    const xpBarWidth = xpW - 28;

    scene.xpBarBg
      ?.setPosition(xpBarX, xpBarY)
      .setSize(xpBarWidth, 11);

    // Largura preenchida é atualizada
    // pela função refreshHUD() do jogo.
    const level = scene.progression?.data?.level || 1;
    const xp = scene.progression?.data?.xp || 0;

    const ratio = Math.max(
      0,
      Math.min(1, xp / (level * 100))
    );

    scene.lastXpWidth = 210 * ratio;

    scene.xpBar
      ?.setPosition(xpBarX, xpBarY)
      .setSize(xpBarWidth * ratio, 11);

    scene.xpNumbers
      ?.setPosition(
        xpX + xpW / 2,
        missionY + missionH - 13
      );

    // ======================================
    // 6. RODAPÉ RESPONSIVO
    // ======================================

    if (scene.footerContainer) {
      const footer = scene.footerContainer;

      const children = footer.list;

      // Os dois primeiros elementos
      // são o fundo e a linha decorativa.
      const bg = children[0];
      const line = children[1];

      const footerHeight = compact ? 38 : 44;
      const footerY = H - footerHeight / 2;

      bg?.setPosition(W / 2, footerY);
      bg?.setSize(W, footerHeight);

      line?.setPosition(
        W / 2,
        H - footerHeight + 1
      );
      line?.setSize(W, 2);

      const cards = scene.footerCards || [];
      const total = cards.length;

      if (total > 0) {
        const padding = 5;
        const spacing = 5;

        const available =
          W - padding * 2 -
          spacing * (total - 1);

        const cellW = available / total;

        cards.forEach((control, i) => {
          const x =
            padding + i * (cellW + spacing);

          control.card.setPosition(
            x,
            footerY
          );

          control.background.setSize(
            cellW,
            compact ? 29 : 33
          );

          control.accent.setSize(
            cellW - 2,
            3
          );

          control.glow.setSize(
            cellW - 2,
            compact ? 27 : 31
          );

          // Oculta apenas o texto auxiliar
          // se o espaço ficar muito pequeno.
          control.labelText.setVisible(
            cellW >= 110
          );
        });
      }
    }
  }
}
