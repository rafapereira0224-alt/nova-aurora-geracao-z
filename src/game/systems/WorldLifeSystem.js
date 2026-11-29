
import Phaser from "phaser";

export default class WorldLifeSystem {
  constructor(scene) {
    this.scene = scene;

    // Um minuto no jogo passa a cada 0,6 segundo real.
    this.secondsPerGameMinute = 0.6;

    // O jogo começa às 08:00.
    this.minutes = 8 * 60;
    this.elapsed = 0;
    this.animationElapsed = 0;

    this.walkers = [];
    this.particles = [];

    this.lastPeriod = "";
    this.lastClockMinute = -1;

    this.createClock();
    this.createLighting();
    this.createStreetLights();
    this.createWalkers();
    this.createParticles();

    this.refreshClock();
    this.refreshLighting();

    scene.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      () => this.destroy()
    );
  }

  // =========================================
  // RELÓGIO E CICLO DE TEMPO
  // =========================================

  getHour() {
    return Math.floor(this.minutes / 60) % 24;
  }

  getMinute() {
    return Math.floor(this.minutes) % 60;
  }

  getTimeString() {
    const h = String(this.getHour()).padStart(2, "0");
    const m = String(this.getMinute()).padStart(2, "0");

    return `${h}:${m}`;
  }

  getPeriod() {
    const hour = this.getHour();

    if (hour >= 6 && hour < 12) return "MANHÃ";
    if (hour >= 12 && hour < 18) return "TARDE";
    if (hour >= 18 && hour < 22) return "NOITE";

    return "MADRUGADA";
  }

  createClock() {
    const s = this.scene;

    this.clockBackground = s.add.rectangle(
      112,
      113,
      200,
      76,
      0x152a3c,
      0.95
    )
      .setStrokeStyle(2, 0x85b6aa)
      .setScrollFactor(0)
      .setDepth(115);

    this.clockTitle = s.add.text(
      26,
      85,
      "NOVA AURORA",
      {
        fontFamily: "monospace",
        fontSize: "12px",
        color: "#b9e0d2",
      }
    )
      .setScrollFactor(0)
      .setDepth(116);

    this.clockText = s.add.text(
      26,
      105,
      "08:00",
      {
        fontFamily: "monospace",
        fontSize: "21px",
        fontStyle: "bold",
        color: "#ffffff",
      }
    )
      .setScrollFactor(0)
      .setDepth(116);

    this.periodText = s.add.text(
      113,
      111,
      "MANHÃ",
      {
        fontFamily: "monospace",
        fontSize: "12px",
        color: "#ffe5a5",
      }
    )
      .setScrollFactor(0)
      .setDepth(116);
  }

  refreshClock() {
    this.clockText.setText(this.getTimeString());
    this.periodText.setText(this.getPeriod());

    const period = this.getPeriod();

    if (period !== this.lastPeriod) {
      this.lastPeriod = period;
      this.onPeriodChanged(period);
    }
  }

  onPeriodChanged(period) {
    const messages = {
      "MANHÃ": "Bom dia! Nova Aurora está despertando.",
      "TARDE": "Boa tarde! A cidade está movimentada.",
      "NOITE": "Anoiteceu! As luzes da cidade se acenderam.",
      "MADRUGADA": "A cidade está silenciosa nesta madrugada.",
    };

    if (this.scene.progression) {
      this.scene.progression.notify(
        messages[period],
        "#ffe7ae"
      );
    }
  }

  // =========================================
  // ILUMINAÇÃO DINÂMICA
  // =========================================

  createLighting() {
    const s = this.scene;

    // Sobre o cenário e abaixo da interface.
    this.nightOverlay = s.add.rectangle(
      400,
      300,
      800,
      600,
      0x081934,
      0
    )
      .setScrollFactor(0)
      .setDepth(80);

    this.warmOverlay = s.add.rectangle(
      400,
      300,
      800,
      600,
      0xffa35a,
      0
    )
      .setScrollFactor(0)
      .setDepth(81);
  }

  getLighting() {
    const time = this.minutes / 60;

    // Transições contínuas entre os períodos.
    const keyframes = [
      { hour: 0, dark: 0.58, warm: 0 },
      { hour: 5, dark: 0.58, warm: 0 },
      { hour: 6, dark: 0.35, warm: 0.12 },
      { hour: 8, dark: 0.05, warm: 0.03 },
      { hour: 12, dark: 0, warm: 0 },
      { hour: 16, dark: 0.02, warm: 0.02 },
      { hour: 18, dark: 0.21, warm: 0.15 },
      { hour: 19, dark: 0.43, warm: 0.08 },
      { hour: 21, dark: 0.56, warm: 0 },
      { hour: 24, dark: 0.58, warm: 0 },
    ];

    for (let i = 0; i < keyframes.length - 1; i++) {
      const a = keyframes[i];
      const b = keyframes[i + 1];

      if (time >= a.hour && time <= b.hour) {
        const t = Phaser.Math.Clamp(
          (time - a.hour) / (b.hour - a.hour),
          0,
          1
        );

        return {
          dark: Phaser.Math.Linear(a.dark, b.dark, t),
          warm: Phaser.Math.Linear(a.warm, b.warm, t),
        };
      }
    }

    return { dark: 0, warm: 0 };
  }

  refreshLighting() {
    const indoor = Boolean(this.scene.interior);

    this.nightOverlay.setVisible(!indoor);
    this.warmOverlay.setVisible(!indoor);

    const lighting = this.getLighting();

    this.nightOverlay.setAlpha(lighting.dark);
    this.warmOverlay.setAlpha(lighting.warm);

    const lightsOn =
      this.getHour() >= 18 ||
      this.getHour() < 6;

    this.streetGlow.setVisible(!indoor && lightsOn);
  }

  // =========================================
  // POSTES COM LUZES
  // =========================================

  createStreetLights() {
    const s = this.scene;

    this.streetGlow = s.add.graphics();

    // Os brilhos ficam no cenário do mundo.
    s.worldLayer.add(this.streetGlow);

    const lamps = [
      [660, 130],
      [940, 365],
      [660, 710],
      [940, 950],
    ];

    for (const [x, y] of lamps) {
      // Halo externo
      this.streetGlow.fillStyle(0xffdc88, 0.06);
      this.streetGlow.fillCircle(x, y - 45, 100);

      // Halo intermediário
      this.streetGlow.fillStyle(0xffe7a3, 0.12);
      this.streetGlow.fillCircle(x, y - 45, 60);

      // Luz interna
      this.streetGlow.fillStyle(0xfff3c1, 0.21);
      this.streetGlow.fillCircle(x, y - 45, 25);

      // Lâmpada
      this.streetGlow.fillStyle(0xfff7d4, 1);
      this.streetGlow.fillRect(
        x - 9,
        y - 51,
        18,
        7
      );
    }
  }

  // =========================================
  // MORADORES DA CIDADE
  // =========================================

  createWalkers() {
    const people = [
      {
        name: "BIA",
        x: 515,
        y: 660,
        shirt: 0xe88ca8,
        hair: 0x442b35,
        speed: 43,
        radius: 110,
        dialogue:
          "Estou procurando cursos para melhorar meu currículo. Quero trabalhar com comunicação digital!",
      },
      {
        name: "PEDRO",
        x: 950,
        y: 810,
        shirt: 0x71a8dd,
        hair: 0x362e31,
        speed: 38,
        radius: 75,
        dialogue:
          "Gosto de tecnologia, mas também quero aprender outras habilidades. O mercado muda muito rápido!",
      },
      {
        name: "JULIA",
        x: 525,
        y: 1010,
        shirt: 0xb58edb,
        hair: 0x4d3430,
        speed: 30,
        radius: 55,
        dialogue:
          "Estou tentando equilibrar meus estudos, minha vida pessoal e meus objetivos profissionais.",
      },
      {
        name: "MATEUS",
        x: 960,
        y: 260,
        shirt: 0xe0a25c,
        hair: 0x352d2a,
        speed: 36,
        radius: 75,
        dialogue:
          "Quero abrir um negócio um dia. Por enquanto, estou aprendendo sobre planejamento e finanças!",
      },
    ];

    people.forEach((person, index) => {
      this.createWalker(person, index);
    });
  }

  createWalker(person, index) {
    const s = this.scene;

    const container = s.add.container(
      person.x,
      person.y
    );

    const graphics = s.add.graphics();
    container.add(graphics);

    const label = s.add.text(
      0,
      -71,
      person.name,
      {
        fontFamily: "monospace",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#ffffff",
        stroke: "#273745",
        strokeThickness: 3,
      }
    ).setOrigin(0.5);

    container.add(label);

    s.worldLayer.add(container);
    container.setDepth(25);

    const interaction = {
      x: person.x,
      y: person.y,
      radius: 64,
      type: "npc",
      id: `walker-${index}`,
    };

    s.worldInteractions.push(interaction);

    const walker = {
      ...person,
      index,
      container,
      graphics,
      interaction,
      homeX: person.x,
      homeY: person.y,
      direction: "down",
      step: 0,
      walkTimer: 0,
      wait: 500 + index * 450,
      targetX: person.x,
      targetY: person.y,
      moving: false,
    };

    this.walkers.push(walker);
    this.drawWalker(walker);
  }

  drawWalker(walker) {
    const g = walker.graphics;
    g.clear();

    const moving = walker.moving;
    const step = moving
      ? Math.sin(walker.step) * 3
      : 0;

    const pixel = (x, y, w, h, color) => {
      g.fillStyle(color);
      g.fillRect(
        Math.round(x),
        Math.round(y),
        w,
        h
      );
    };

    // Sombra
    g.fillStyle(0x000000, 0.2);
    g.fillEllipse(0, 2, 25, 8);

    // Pernas
    pixel(-9, -15 + step, 8, 15, 0x343c59);
    pixel(2, -15 - step, 8, 15, 0x343c59);

    // Sapatos
    pixel(-10, -3 + step, 9, 4, 0x292a30);
    pixel(2, -3 - step, 9, 4, 0x292a30);

    // Braços
    pixel(-15, -32 - step, 6, 18, 0xd6a17b);
    pixel(10, -32 + step, 6, 18, 0xd6a17b);

    // Camiseta
    pixel(-12, -35, 24, 23, walker.shirt);

    // Rosto
    pixel(-10, -52, 20, 20, 0xd6a17b);

    // Cabelo
    pixel(-11, -56, 22, 11, walker.hair);

    if (walker.direction === "up") {
      pixel(-10, -51, 20, 15, walker.hair);
    } else if (walker.direction === "left") {
      pixel(-10, -42, 3, 3, 0x1f252b);
    } else if (walker.direction === "right") {
      pixel(7, -42, 3, 3, 0x1f252b);
    } else {
      pixel(-6, -42, 3, 3, 0x1f252b);
      pixel(4, -42, 3, 3, 0x1f252b);
    }
  }

  chooseWalkerTarget(walker) {
    // Até 12 tentativas de encontrar destino válido.
    for (let attempt = 0; attempt < 12; attempt++) {
      const angle = Phaser.Math.FloatBetween(
        0,
        Math.PI * 2
      );

      const distance = Phaser.Math.FloatBetween(
        25,
        walker.radius
      );

      const x = walker.homeX + Math.cos(angle) * distance;
      const y = walker.homeY + Math.sin(angle) * distance;

      if (this.scene.canMoveWorld(x, y)) {
        walker.targetX = x;
        walker.targetY = y;
        walker.moving = true;
        return;
      }
    }

    walker.moving = false;
    walker.wait = 900;
  }

  updateWalkers(delta) {
    const dt = Math.min(delta, 50) / 1000;

    const hour = this.getHour();
    const quiet = hour >= 22 || hour < 6;

    for (const walker of this.walkers) {
      if (quiet) {
        walker.moving = false;
        walker.container.setAlpha(0.45);
        this.drawWalker(walker);
        continue;
      }

      walker.container.setAlpha(1);

      if (walker.wait > 0) {
        walker.wait -= delta;
        walker.moving = false;
        this.drawWalker(walker);
        continue;
      }

      if (!walker.moving) {
        this.chooseWalkerTarget(walker);
      }

      if (!walker.moving) continue;

      const dx = walker.targetX - walker.container.x;
      const dy = walker.targetY - walker.container.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 5) {
        walker.moving = false;
        walker.wait = Phaser.Math.Between(900, 2600);
        this.drawWalker(walker);
        continue;
      }

      const vx = dx / distance;
      const vy = dy / distance;

      walker.direction = Math.abs(vx) > Math.abs(vy)
        ? (vx > 0 ? "right" : "left")
        : (vy > 0 ? "down" : "up");

      const distanceStep = Math.min(
        walker.speed * dt,
        distance
      );

      const nx = walker.container.x + vx * distanceStep;
      const ny = walker.container.y + vy * distanceStep;

      if (this.scene.canMoveWorld(nx, ny)) {
        walker.container.setPosition(nx, ny);
        walker.step += delta * 0.012;
      } else {
        walker.moving = false;
        walker.wait = 600;
      }

      walker.interaction.x = walker.container.x;
      walker.interaction.y = walker.container.y;

      this.drawWalker(walker);
    }
  }

  getWalkerDialogue(id) {
    const index = Number(id.replace("walker-", ""));

    return this.walkers[index] || null;
  }

  // =========================================
  // ANIMAÇÕES AMBIENTAIS
  // =========================================

  createParticles() {
    const s = this.scene;

    for (let i = 0; i < 24; i++) {
      const graphics = s.add.graphics();
      s.worldLayer.add(graphics);

      const night = i >= 12;

      const particle = {
        graphics,
        night,
        x: Phaser.Math.Between(40, s.worldWidth - 40),
        y: Phaser.Math.Between(60, s.worldHeight - 60),
        vx: Phaser.Math.FloatBetween(4, 14),
        vy: Phaser.Math.FloatBetween(-4, 4),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      };

      this.particles.push(particle);
    }
  }

  updateParticles(delta) {
    const s = this.scene;
    const dt = Math.min(delta, 50) / 1000;

    const hour = this.getHour();
    const night = hour >= 18 || hour < 6;

    for (const p of this.particles) {
      const g = p.graphics;
      g.clear();

      if (p.night !== night) continue;

      p.phase += dt * 2;
      p.x += p.vx * dt;
      p.y += p.vy * dt + Math.sin(p.phase) * dt * 5;

      if (p.x > s.worldWidth + 15) p.x = -15;
      if (p.y < -15) p.y = s.worldHeight + 15;
      if (p.y > s.worldHeight + 15) p.y = -15;

      if (night) {
        const alpha = 0.35 + (
          Math.sin(p.phase * 3) + 1
        ) * 0.25;

        g.fillStyle(0xfff6a1, alpha * 0.2);
        g.fillCircle(p.x, p.y, 8);

        g.fillStyle(0xfff8b0, alpha);
        g.fillCircle(p.x, p.y, 2);
      } else {
        g.fillStyle(0xa4c977, 0.8);
        g.fillRect(
          Math.round(p.x),
          Math.round(p.y),
          5,
          3
        );
      }
    }
  }

  // =========================================
  // ATUALIZAÇÃO PRINCIPAL
  // =========================================

  update(delta) {
    if (this.scene.interior) {
      this.refreshLighting();
      return;
    }

    this.elapsed += delta;

    const msPerMinute = this.secondsPerGameMinute * 1000;

    while (this.elapsed >= msPerMinute) {
      this.elapsed -= msPerMinute;
      this.minutes = (this.minutes + 1) % 1440;
    }

    const currentMinute = Math.floor(this.minutes);

    if (currentMinute !== this.lastClockMinute) {
      this.lastClockMinute = currentMinute;
      this.refreshClock();
      this.refreshLighting();
    }

    this.animationElapsed += delta;

    if (this.animationElapsed >= 50) {
      const elapsed = this.animationElapsed;
      this.animationElapsed = 0;

      this.updateWalkers(elapsed);
      this.updateParticles(elapsed);
    }
  }

  destroy() {
    this.walkers = [];
    this.particles = [];

    // Os objetos Phaser são removidos pela cena
    // durante seu desligamento.
  }
}
