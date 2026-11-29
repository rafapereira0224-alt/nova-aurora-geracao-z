import SaveSlotSystem from "./SaveSlotSystem";

const STORAGE_KEY = "geracao-z-novos-caminhos-v1";

const INITIAL_STATE = {
  level: 1,
  xp: 0,
  money: 0,
  mission: 0,
  career: null,
  finalChoice: null,
  position: { x: 800, y: 775 },
  skills: {
    comunicacao: 20,
    tecnologia: 20,
    criatividade: 20,
    organizacao: 20,
  },
  rewards: [],
};

const REWARDS = {
  1: { xp: 35, money: 0 },
  2: { xp: 25, money: 0 },
  3: { xp: 50, money: 30 },
  4: { xp: 25, money: 0 },
  5: { xp: 70, money: 50 },
  6: { xp: 100, money: 150 },
};

const freshState = () => JSON.parse(JSON.stringify(INITIAL_STATE));

export default class ProgressionSystem {
  constructor(scene) {
    this.scene = scene;
    this.data = this.load();
    this.choiceOpen = false;
    this.choiceObjects = [];
    this.choiceHandler = null;
    this.createHUD();

    scene.time.addEvent({
      delay: 4000,
      loop: true,
      callback: () => this.save(),
    });

    scene.events.once("shutdown", () => this.closeChoice());
  }

  // ==========================================
  // CARREGAR PROGRESSO — CAMPANHA COMPLETA
  // ==========================================

  // ==========================================
  // CARREGAMENTO — MÚLTIPLAS HISTÓRIAS
  // ==========================================

  load() {
    try {
      // Se houver uma história selecionada,
      // carrega exclusivamente o progresso dela.
      const activeSlot = SaveSlotSystem.getActiveSlot();

      let saved;

      if (activeSlot) {
        saved = activeSlot.progress;
      } else {
        // Compatibilidade com o salvamento antigo.
        const raw = localStorage.getItem(STORAGE_KEY);

        saved = raw ? JSON.parse(raw) : null;
      }

      if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
        return freshState();
      }

      const initial = freshState();

      const MAX_MISSION = 17;

      const mission =
        Number.isInteger(saved.mission) &&
        saved.mission >= 0 &&
        saved.mission <= MAX_MISSION
          ? saved.mission
          : 0;

      const validCareers = ["programacao", "design", "empreendedorismo"];

      const validEndings = ["tecnologia", "comunidade", "empreendedorismo"];

      return {
        ...initial,

        level:
          Number.isInteger(saved.level) && saved.level > 0 ? saved.level : 1,

        xp: Number.isFinite(saved.xp) && saved.xp >= 0 ? saved.xp : 0,

        money:
          Number.isFinite(saved.money) && saved.money >= 0 ? saved.money : 0,

        mission,

        career: validCareers.includes(saved.career) ? saved.career : null,

        finalChoice: validEndings.includes(saved.finalChoice)
          ? saved.finalChoice
          : null,

        position: {
          x: Number.isFinite(saved.position?.x) ? saved.position.x : 800,

          y: Number.isFinite(saved.position?.y) ? saved.position.y : 775,
        },

        skills: Object.fromEntries(
          Object.keys(initial.skills).map((name) => [
            name,
            Number.isFinite(saved.skills?.[name])
              ? Math.max(0, Math.min(100, saved.skills[name]))
              : initial.skills[name],
          ]),
        ),

        rewards: Array.isArray(saved.rewards)
          ? saved.rewards.filter((value) => typeof value === "string")
          : [],
      };
    } catch (error) {
      console.warn("Nova Aurora: erro ao carregar partida.", error);

      return freshState();
    }
  }


  // ==========================================
  // SALVAMENTO — MÚLTIPLAS HISTÓRIAS
  // ==========================================

  save() {
    try {
      const player = this.scene.worldPlayer;

      // Atualiza a posição do protagonista.
      if (player) {
        this.data.position = {
          x: Math.round(player.x),
          y: Math.round(player.y),
        };
      }

      // Verifica se existe uma partida ativa.
      const activeSlot = SaveSlotSystem.getActiveSlot();

      if (activeSlot) {
        // Salva somente na história selecionada.
        const success = SaveSlotSystem.saveProgress(
          activeSlot.id,
          this.data
        );

        if (!success) {
          console.warn(
            "Nova Aurora: não foi possível salvar a partida ativa."
          );
        }

        return success;
      }

      // Mantém compatibilidade com o
      // salvamento original do jogo.
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(this.data)
      );

      return true;
    } catch (error) {
      console.warn(
        "Nova Aurora: erro ao salvar progresso.",
        error
      );

      return false;
    }
  }


  xpRequired() {
    return this.data.level * 100;
  }

  addXP(amount) {
    this.data.xp += amount;

    while (this.data.xp >= this.xpRequired()) {
      this.data.xp -= this.xpRequired();
      this.data.level += 1;

      this.notify(`NÍVEL ${this.data.level} ALCANÇADO!`, "#ffe28a");
    }

    this.refreshHUD();
    this.save();
  }

  addMoney(amount) {
    this.data.money += amount;
    this.refreshHUD();
    this.save();
  }

  addSkill(skill, amount) {
    if (!(skill in this.data.skills)) return;

    this.data.skills[skill] = Math.max(
      0,
      Math.min(100, this.data.skills[skill] + amount),
    );

    this.save();
  }

  rewardOnce(id, reward) {
    if (this.data.rewards.includes(id)) return false;

    this.data.rewards.push(id);

    if (reward.xp) this.addXP(reward.xp);
    if (reward.money) this.addMoney(reward.money);

    for (const [name, amount] of Object.entries(reward.skills || {})) {
      this.addSkill(name, amount);
    }

    this.notify(
      `+${reward.xp || 0} XP  •  +R$ ${reward.money || 0}`,
      "#b9f3bc",
    );

    this.refreshHUD();
    this.save();

    return true;
  }

  onMissionComplete(number) {
    this.data.mission = number;

    if (REWARDS[number]) {
      this.rewardOnce(`mission-${number}`, REWARDS[number]);
    }

    this.refreshHUD();
    this.save();
  }

  createHUD() {
    const s = this.scene;

    this.panel = s.add.container(0, 0).setScrollFactor(0).setDepth(150);

    const bg = s.add
      .rectangle(659, 116, 262, 74, 0x172839, 0.94)
      .setStrokeStyle(2, 0x81aa99);

    this.levelText = s.add.text(538, 85, "", {
      fontFamily: "monospace",
      fontSize: "13px",
      color: "#ffffff",
    });

    this.moneyText = s.add
      .text(778, 85, "", {
        fontFamily: "monospace",
        fontSize: "13px",
        color: "#ffe28a",
      })
      .setOrigin(1, 0);

    const xpBg = s.add.rectangle(658, 113, 240, 11, 0x364a54);

    this.xpBar = s.add.rectangle(538, 107, 0, 11, 0x65d99d).setOrigin(0, 0);

    this.xpText = s.add
      .text(658, 133, "", {
        fontFamily: "monospace",
        fontSize: "11px",
        color: "#d6e5e9",
      })
      .setOrigin(0.5);

    this.panel.add([
      bg,
      this.levelText,
      this.moneyText,
      xpBg,
      this.xpBar,
      this.xpText,
    ]);

    this.refreshHUD();
  }

  refreshHUD() {
    if (!this.levelText) return;

    const d = this.data;
    const required = this.xpRequired();

    this.levelText.setText(`NÍVEL ${d.level}`);
    this.moneyText.setText(`R$ ${d.money}`);

    this.xpBar.width = Math.min(240, Math.max(0, (240 * d.xp) / required));

    this.xpText.setText(`${d.xp} / ${required} XP`);
  }

  notify(message, color = "#ffffff") {
    const s = this.scene;

    const t = s.add
      .text(400, 180, message, {
        fontFamily: "monospace",
        fontSize: "16px",
        fontStyle: "bold",
        color,
        backgroundColor: "#1e3444",
        padding: { x: 14, y: 9 },
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(260);

    s.tweens.add({
      targets: t,
      y: 150,
      alpha: 0,
      delay: 1300,
      duration: 600,
      onComplete: () => t.destroy(),
    });
  }

  showChoice(title, description, options, onSelect) {
    if (this.choiceOpen) return;

    const s = this.scene;
    this.choiceOpen = true;

    const put = (obj) => {
      obj.setScrollFactor(0);
      this.choiceObjects.push(obj);
      return obj;
    };

    put(s.add.rectangle(400, 300, 800, 600, 0x081522, 0.92).setDepth(300));

    put(
      s.add
        .rectangle(400, 300, 680, 400, 0x1c3548)
        .setStrokeStyle(3, 0xf2dfac)
        .setDepth(301),
    );

    put(
      s.add
        .text(400, 155, title, {
          fontFamily: "monospace",
          fontSize: "23px",
          fontStyle: "bold",
          color: "#ffe4a0",
          align: "center",
          wordWrap: { width: 625 },
        })
        .setOrigin(0.5)
        .setDepth(302),
    );

    put(
      s.add
        .text(400, 205, description, {
          fontFamily: "monospace",
          fontSize: "14px",
          color: "#ffffff",
          align: "center",
          wordWrap: { width: 610 },
        })
        .setOrigin(0.5)
        .setDepth(302),
    );

    options.forEach((opt, index) => {
      const y = 275 + index * 70;

      const button = put(
        s.add
          .rectangle(400, y, 590, 56, 0x325a68)
          .setStrokeStyle(2, 0x91c2c9)
          .setDepth(302)
          .setInteractive({ useHandCursor: true }),
      );

      put(
        s.add
          .text(400, y, `${index + 1}. ${opt.label}`, {
            fontFamily: "monospace",
            fontSize: "16px",
            color: "#ffffff",
            align: "center",
            wordWrap: { width: 550 },
          })
          .setOrigin(0.5)
          .setDepth(303),
      );

      button.on("pointerover", () => {
        button.setFillStyle(0x427d78);
      });

      button.on("pointerout", () => {
        button.setFillStyle(0x325a68);
      });

      button.on("pointerdown", () => {
        this.finishChoice(opt, onSelect);
      });
    });

    this.choiceHandler = (event) => {
      const index = Number(event.key) - 1;

      if (index >= 0 && index < options.length) {
        this.finishChoice(options[index], onSelect);
      }
    };

    s.input.keyboard.on("keydown", this.choiceHandler);
  }

  finishChoice(option, callback) {
    if (!this.choiceOpen) return;

    this.closeChoice();
    callback(option);
    this.save();
  }

  closeChoice() {
    if (this.choiceHandler) {
      this.scene.input.keyboard.off("keydown", this.choiceHandler);

      this.choiceHandler = null;
    }

    this.choiceOpen = false;

    this.choiceObjects.forEach((obj) => obj.destroy());
    this.choiceObjects = [];
  }

  chooseCareer(onComplete) {
    if (this.data.career) {
      onComplete(this.data.career);
      return;
    }

    const options = [
      {
        id: "programacao",
        label: "Programação e Tecnologia",
        skills: {
          tecnologia: 20,
          organizacao: 5,
        },
      },
      {
        id: "design",
        label: "Design e Comunicação Digital",
        skills: {
          criatividade: 20,
          comunicacao: 5,
        },
      },
      {
        id: "empreendedorismo",
        label: "Empreendedorismo",
        skills: {
          comunicacao: 15,
          organizacao: 15,
        },
      },
    ];

    this.showChoice(
      "ESCOLHA SEU CAMINHO",
      "Qual carreira deseja conhecer primeiro? Todas são opções válidas.",
      options,
      (option) => {
        this.data.career = option.id;

        this.rewardOnce("career-choice", {
          xp: 40,
          money: 0,
          skills: option.skills,
        });

        onComplete(option.id);
      },
    );
  }

  startInterview(onComplete) {
    const options = [
      {
        id: "aprendizado",
        label: "Mostrar vontade de aprender",
        skills: { organizacao: 8 },
      },
      {
        id: "projetos",
        label: "Apresentar meus projetos pessoais",
        skills: {
          tecnologia: 5,
          criatividade: 5,
        },
      },
      {
        id: "comunicacao",
        label: "Destacar colaboração e comunicação",
        skills: { comunicacao: 10 },
      },
    ];

    this.showChoice(
      "SUA PRIMEIRA ENTREVISTA",
      "A recrutadora pergunta: quais pontos fortes você apresentaria para conquistar sua primeira oportunidade?",
      options,
      (option) => {
        this.rewardOnce("interview-choice", {
          xp: 35,
          money: 0,
          skills: option.skills,
        });

        onComplete(option.id);
      },
    );
  }

  getSummary() {
    return {
      level: this.data.level,
      xp: this.data.xp,
      money: this.data.money,
      career: this.data.career,
      skills: { ...this.data.skills },
      mission: this.data.mission,
    };
  }
}
