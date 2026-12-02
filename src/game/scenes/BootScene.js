
import Phaser from "phaser";
import BootSceneBase from "./BootSceneBase";

// ==========================================
// NOVA AURORA — GERAÇÃO Z
// BOOTSCENE V1.1 — REFINAMENTO RESPONSIVO
//
// Preserva:
// - Missões
// - Salvamentos
// - Interiores
// - NPCs
// - Controles touchscreen
// - Os três finais narrativos
//
// Melhora:
// - Tela dos três caminhos
// - Layout no PC, tablet e celular
// - Placa de interação
// - Hover dos cartões
// - Segurança do teste F8
// ==========================================

const COLORS = {
  background: 0x06141f,
  panel: 0x102f3e,
  card: 0x1c4353,
  hover: 0x2c6470,
  border: 0x5c9c94,
  mint: 0x79d6b1,
  gold: 0xffe1a3,
};

const CHOICES = [
  {
    id: "tecnologia",
    number: "1",
    title: "O CAMINHO DA TECNOLOGIA",
    description: "Criar uma plataforma para conectar pessoas.",
    color: 0x367b91,
  },
  {
    id: "comunidade",
    number: "2",
    title: "O CAMINHO DA COMUNIDADE",
    description: "Unir moradores, escolas e instituições.",
    color: 0x347b62,
  },
  {
    id: "empreendedorismo",
    number: "3",
    title: "O CAMINHO DO EMPREENDEDORISMO",
    description: "Transformar a ideia em um projeto sustentável.",
    color: 0x856c46,
  },
];

const ENDINGS = {
  tecnologia: {
    title: "UM FUTURO CONECTADO",
    dialogue: [
      "Você decidiu desenvolver uma plataforma digital para conectar os moradores de Nova Aurora às oportunidades da cidade.",
      "Com ajuda de Gabriel e Sofia, começou criando uma versão simples, reunindo cursos, atividades e informações úteis.",
      "O primeiro teste revelou erros e dificuldades. Mas, desta vez, você não desistiu. Ouviu as pessoas e melhorou o projeto.",
      "A tecnologia deixou de ser apenas uma habilidade que você desejava dominar. Tornou-se uma ferramenta para ajudar alguém.",
    ],
  },

  comunidade: {
    title: "UM FUTURO COMPARTILHADO",
    dialogue: [
      "Você decidiu reunir moradores, estudantes e instituições para construir uma rede de oportunidades.",
      "Clara ajudou a organizar os encontros. Gabriel convidou colegas, e outras pessoas começaram a participar.",
      "O projeto cresceu porque ninguém precisou fazer tudo sozinho.",
      "Você descobriu que transformar a realidade não significa ser a pessoa mais importante, mas aprender a construir algo importante com os outros.",
    ],
  },

  empreendedorismo: {
    title: "UM FUTURO DE POSSIBILIDADES",
    dialogue: [
      "Você decidiu transformar a proposta em um projeto empreendedor, buscando uma maneira sustentável de manter a solução funcionando.",
      "Davi ajudou você a planejar custos, ouvir usuários e identificar prioridades.",
      "Nem tudo aconteceu como o esperado. Algumas ideias precisaram mudar, e outras foram abandonadas.",
      "Você aprendeu que empreender não é apenas ter coragem para começar, mas também responsabilidade para continuar.",
    ],
  },
};

const clamp = Phaser.Math.Clamp;

export default class BootScene extends BootSceneBase {
  // ========================================
  // TELA DE ESCOLHA FINAL
  // ========================================

  showFinalChoice() {
    if (this.storyChoiceOpen || this.storyEndingOpen) {
      return;
    }

    this.storyChoiceOpen = true;
    this.hideInteractionPrompt();

    const layer = this.add
      .container(0, 0)
      .setScrollFactor(0)
      .setDepth(600);

    this.storyChoiceLayer = layer;

    let finished = false;

    // ======================================
    // LIMPEZA
    // ======================================

    const cleanup = () => {
      if (finished) return;

      finished = true;

      this.scale.off("resize", render);

      if (this.choiceKeyboardHandler) {
        this.input.keyboard.off(
          "keydown",
          this.choiceKeyboardHandler
        );

        this.choiceKeyboardHandler = null;
      }

      this.storyChoiceOpen = false;
      this.storyChoiceLayer = null;

      if (layer.active) {
        layer.destroy(true);
      }
    };

    // ======================================
    // REGISTRAR ESCOLHA
    // ======================================

    const selectChoice = (choice) => {
      if (!this.storyChoiceOpen || finished) {
        return;
      }

      // Modo F8: não alterar o progresso.
      if (this.previewFinalChoice) {
        this.previewFinalChoice = false;
        cleanup();
        return;
      }

      cleanup();

      this.finalChoice = choice.id;
      this.progression.data.finalChoice = choice.id;
      this.progression.save();

      this.setMission(17);

      const ending = ENDINGS[choice.id];

      this.finalDialoguePending = true;

      this.showDialogue(
        `NARRADOR • ${ending.title}`,
        [
          "NARRADOR: 'A apresentação terminou, mas o projeto de Nova Aurora estava apenas começando.'",

          ...ending.dialogue,

          "A escolha não resolveu todos os problemas. Novos desafios surgiriam e novas decisões precisariam ser tomadas.",

          "Mas o protagonista já não era a mesma pessoa que havia acordado preocupado naquela primeira manhã.",

          "Ele havia descoberto que não precisava enfrentar o futuro sozinho.",

          "MARINA: 'Seu caminho pode mudar muitas vezes. E tudo bem. O importante é continuar aprendendo e agindo com responsabilidade.'",

          "LUCAS: 'Olha só! Quem diria que aquela nossa conversa perto da avenida ia terminar nisso tudo? Kkkkk!'",

          "NARRADOR: 'O jovem sorriu. Pela primeira vez em muito tempo, pensar no futuro não parecia apenas assustador.'",
        ]
      );
    };

    // ======================================
    // CRIAÇÃO RESPONSIVA DA INTERFACE
    // ======================================

    const render = () => {
      if (!layer.active || finished) return;

      layer.removeAll(true);

      const W = this.scale.width;
      const H = this.scale.height;

      const compact = H < 550;
      const narrow = W < 700;

      // Painel limitado no computador.
      // No celular aproveita quase toda a tela.
      const margin = compact ? 9 : 24;

      const panelW = compact
        ? W - margin * 2
        : Math.min(940, W - margin * 2);

      const panelH = compact
        ? H - margin * 2
        : Math.min(580, H - margin * 2);

      const centerX = W / 2;
      const centerY = H / 2;

      const panelLeft = centerX - panelW / 2;
      const panelTop = centerY - panelH / 2;

      // ====================================
      // FUNÇÕES GRÁFICAS
      // ====================================

      const rectangle = (
        x,
        y,
        width,
        height,
        color,
        stroke = null
      ) => {
        const object = this.add.rectangle(
          x,
          y,
          width,
          height,
          color
        );

        if (stroke !== null) {
          object.setStrokeStyle(2, stroke);
        }

        layer.add(object);
        return object;
      };

      const text = (
        x,
        y,
        value,
        fontSize,
        color = "#ffffff",
        originX = 0.5
      ) => {
        const object = this.add
          .text(x, y, value, {
            fontFamily: "Arial, sans-serif",
            fontSize: `${fontSize}px`,
            fontStyle: "bold",
            color,
            resolution: 2,
          })
          .setOrigin(originX, 0.5);

        layer.add(object);
        return object;
      };

      const fitText = (object, maxWidth) => {
        if (maxWidth <= 0) return;

        if (object.width > maxWidth) {
          object.setScale(
            maxWidth / object.width
          );
        }
      };

      // ====================================
      // FUNDO
      // ====================================

      rectangle(
        centerX,
        centerY,
        W,
        H,
        COLORS.background
      );

      rectangle(
        centerX + 5,
        centerY + 5,
        panelW,
        panelH,
        0x020b12
      );

      rectangle(
        centerX,
        centerY,
        panelW,
        panelH,
        COLORS.panel,
        COLORS.mint
      );

      rectangle(
        centerX,
        panelTop + 3,
        panelW - 4,
        5,
        COLORS.gold
      );

      // ====================================
      // CABEÇALHO
      // ====================================

      const headingY = panelTop + (
        compact ? 29 : 57
      );

      const heading = text(
        centerX,
        headingY,
        "O FUTURO COMEÇA AGORA",
        compact ? 21 : 28,
        "#ffe1a3"
      );

      fitText(heading, panelW - 28);

      const subtitle = text(
        centerX,
        headingY + (compact ? 28 : 38),
        "Qual caminho você deseja seguir?",
        compact ? 12 : 16,
        "#e1f4ec"
      );

      fitText(subtitle, panelW - 30);

      if (!compact) {
        text(
          centerX,
          headingY + 67,
          "Sua decisão definirá como o projeto poderá crescer.",
          11,
          "#a6d6ca"
        );
      }

      // ====================================
      // CARTÕES CENTRALIZADOS
      // ====================================

      const cardW = Math.min(
        compact ? panelW - 30 : panelW - 90,
        850
      );

      const cardH = compact
        ? clamp((panelH - 142) / 3, 48, 70)
        : 88;

      const gap = compact ? 8 : 15;

      const groupHeight = cardH * 3 + gap * 2;

      const availableTop = panelTop +
        (compact ? 96 : 160);

      const availableBottom =
        panelTop + panelH - (compact ? 28 : 45);

      const groupY = (
        availableTop + availableBottom
      ) / 2;

      const firstY = groupY -
        groupHeight / 2 +
        cardH / 2;

      const cardLeft = centerX - cardW / 2;

      CHOICES.forEach((choice, index) => {
        const y = firstY +
          index * (cardH + gap);

        // Sombra individual.
        rectangle(
          centerX + 3,
          y + 4,
          cardW,
          cardH,
          0x071923
        );

        const card = rectangle(
          centerX,
          y,
          cardW,
          cardH,
          COLORS.card,
          COLORS.border
        );

        card.setInteractive({
          useHandCursor: true,
        });

        // Linha colorida lateral.
        rectangle(
          cardLeft + 4,
          y,
          5,
          cardH - 10,
          choice.color
        );

        // Número da escolha.
        const numberSize = compact ? 31 : 41;

        const numberX =
          cardLeft + (compact ? 27 : 36);

        rectangle(
          numberX,
          y,
          numberSize,
          numberSize,
          choice.color,
          COLORS.gold
        );

        text(
          numberX,
          y,
          choice.number,
          compact ? 17 : 21
        );

        // Título e descrição.
        const textX = cardLeft +
          (compact ? 54 : 76);

        const titleY = y - (
          compact ? 10 : 13
        );

        const title = text(
          textX,
          titleY,
          choice.title,
          compact ? 12 : 16,
          "#ffffff",
          0
        );

        const description = text(
          textX,
          y + (compact ? 11 : 16),
          choice.description,
          compact ? 10 : 12,
          "#bce1d5",
          0
        );

        const maxTextWidth =
          cardW - (textX - cardLeft) - 15;

        fitText(title, maxTextWidth);
        fitText(description, maxTextWidth);

        // Hover.
        card.on("pointerover", () => {
          card.setFillStyle(COLORS.hover);
          card.setStrokeStyle(2, COLORS.gold);
          title.setColor("#ffe1a3");
        });

        card.on("pointerout", () => {
          card.setFillStyle(COLORS.card);
          card.setStrokeStyle(2, COLORS.border);
          title.setColor("#ffffff");
        });

        // Mouse e touchscreen.
        card.on("pointerdown", () => {
          selectChoice(choice);
        });
      });

      // ====================================
      // RODAPÉ
      // ====================================

      const footer = text(
        centerX,
        panelTop + panelH - (compact ? 12 : 22),
        this.previewFinalChoice
          ? "MODO TESTE • ESC PARA FECHAR"
          : "ESCOLHA UM CAMINHO PARA CONTINUAR",
        compact ? 10 : 11,
        "#a9d8c8"
      );

      fitText(footer, panelW - 22);
    };

    // ======================================
    // CONTROLES POR TECLADO
    // ======================================

    this.choiceKeyboardHandler = (event) => {
      if (event.repeat || finished) {
        return;
      }

      if (
        event.key === "Escape" &&
        this.previewFinalChoice
      ) {
        this.previewFinalChoice = false;
        cleanup();
        return;
      }

      const number = Number(event.key);

      if (number >= 1 && number <= 3) {
        selectChoice(CHOICES[number - 1]);
      }
    };

    this.input.keyboard.on(
      "keydown",
      this.choiceKeyboardHandler
    );

    this.scale.on("resize", render);

    this.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      () => {
        cleanup();
      }
    );

    render();
  }

  // ========================================
  // PLACA DE INTERAÇÃO RESPONSIVA
  // ========================================

  updateInteractionPrompt(label) {
    const description = String(label || "")
      .replace(/^E\s+/, "")
      .replace(/\s{2,}/g, " ")
      .trim();

    if (!description) {
      this.hideInteractionPrompt();
      return;
    }

    const W = this.scale.width;
    const H = this.scale.height;

    const compact = H < 550;

    const keyWidth = 29;
    const gap = 10;
    const padding = 13;

    this.interactionPrompt.setText(description);

    this.interactionPrompt.setFontSize(
      description.length > 28 ? 11 : 12
    );

    const maxWidth = Math.min(480, W - 26);

    const width = clamp(
      this.interactionPrompt.width +
        keyWidth +
        gap +
        padding * 2,
      160,
      Math.max(160, maxWidth)
    );

    const centerX = W - width / 2 - 12;

    const isTouch =
      this.sys.game.device.input.touch;

    const centerY =
      compact && isTouch
        ? Math.max(145, H - 172)
        : H - 90;

    const left = centerX - width / 2;

    const keyX =
      left + padding + keyWidth / 2;

    const textLeft =
      left + padding + keyWidth + gap;

    const textRight =
      left + width - padding;

    this.interactionPromptBg
      .setSize(width, 38)
      .setPosition(centerX, centerY)
      .setVisible(true);

    this.interactionKeyBg
      .setPosition(keyX, centerY)
      .setVisible(true);

    this.interactionKeyText
      .setPosition(keyX, centerY)
      .setVisible(true);

    this.interactionPrompt
      .setPosition(
        (textLeft + textRight) / 2,
        centerY
      )
      .setVisible(true);
  }

  // ========================================
  // ESCONDER PLACA DE INTERAÇÃO
  // ========================================

  hideInteractionPrompt() {
    this.interactionPromptShadow?.setVisible(false);
    this.interactionPromptBg?.setVisible(false);
    this.interactionPromptAccent?.setVisible(false);
    this.interactionPrompt?.setVisible(false);
    this.interactionKeyBg?.setVisible(false);
    this.interactionKeyText?.setVisible(false);
  }
}
