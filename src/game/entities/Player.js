import Phaser from "phaser";
import SaveSlotSystem from "../systems/SaveSlotSystem";

// ==========================================
// NOVA AURORA — GERAÇÃO Z
// PERSONAGEM PERSONALIZÁVEL 1.0
// ==========================================

const APPEARANCE_STORAGE_KEY = "nova-aurora-player-appearance-v1";

// ==========================================
// OPÇÕES DE PERSONALIZAÇÃO
// ==========================================

export const PLAYER_CUSTOMIZATION = {
  skin: [
    {
      id: "clara",
      name: "Pele clara",
      color: 0xf4c9a9,
      shadow: 0xd79a78,
    },
    {
      id: "media-clara",
      name: "Pele média clara",
      color: 0xe6af85,
      shadow: 0xb77c60,
    },
    {
      id: "media",
      name: "Pele média",
      color: 0xc98b61,
      shadow: 0x975d43,
    },
    {
      id: "morena",
      name: "Pele morena",
      color: 0xa96c48,
      shadow: 0x784830,
    },
    {
      id: "escura",
      name: "Pele escura",
      color: 0x794b36,
      shadow: 0x523023,
    },
    {
      id: "retinta",
      name: "Pele retinta",
      color: 0x513327,
      shadow: 0x352019,
    },
  ],

  hairColor: [
    {
      id: "preto",
      name: "Preto",
      color: 0x25232a,
    },
    {
      id: "castanho",
      name: "Castanho",
      color: 0x49342e,
    },
    {
      id: "castanho-claro",
      name: "Castanho claro",
      color: 0x79533a,
    },
    {
      id: "loiro",
      name: "Loiro",
      color: 0xd9b46e,
    },
    {
      id: "ruivo",
      name: "Ruivo",
      color: 0xb9633c,
    },
    {
      id: "branco",
      name: "Branco",
      color: 0xdce5e7,
    },
    {
      id: "azul",
      name: "Azul",
      color: 0x547dce,
    },
    {
      id: "rosa",
      name: "Rosa",
      color: 0xd77bac,
    },
  ],

  hairStyle: [
    {
      id: "curto",
      name: "Curto",
    },
    {
      id: "medio",
      name: "Médio",
    },
    {
      id: "longo",
      name: "Longo",
    },
    {
      id: "cacheado",
      name: "Cacheado",
    },
    {
      id: "crespo",
      name: "Crespo",
    },
    {
      id: "espetado",
      name: "Espetado",
    },
    {
      id: "raspado",
      name: "Raspado",
    },
  ],

  shirt: [
    {
      id: "azul",
      name: "Azul",
      color: 0x3b80e8,
      shadow: 0x2455a6,
    },
    {
      id: "verde",
      name: "Verde",
      color: 0x39a879,
      shadow: 0x227454,
    },
    {
      id: "vermelho",
      name: "Vermelho",
      color: 0xd75d58,
      shadow: 0x9c3b40,
    },
    {
      id: "preto",
      name: "Preto",
      color: 0x343a45,
      shadow: 0x20242e,
    },
    {
      id: "branco",
      name: "Branco",
      color: 0xe7e9e8,
      shadow: 0xa4b1b8,
    },
    {
      id: "roxo",
      name: "Roxo",
      color: 0x8d67bd,
      shadow: 0x63458e,
    },
    {
      id: "amarelo",
      name: "Amarelo",
      color: 0xe3b957,
      shadow: 0xa77b35,
    },
  ],

  pants: [
    {
      id: "jeans",
      name: "Jeans azul",
      color: 0x283d62,
    },
    {
      id: "preta",
      name: "Calça preta",
      color: 0x292d38,
    },
    {
      id: "cinza",
      name: "Calça cinza",
      color: 0x626b76,
    },
    {
      id: "bege",
      name: "Calça bege",
      color: 0xa98c6c,
    },
    {
      id: "verde",
      name: "Calça verde",
      color: 0x4b6958,
    },
  ],

  accessory: [
    {
      id: "nenhum",
      name: "Sem acessório",
    },
    {
      id: "oculos",
      name: "Óculos",
    },
    {
      id: "bone",
      name: "Boné",
    },
  ],

  backpack: [
    {
      id: "sim",
      name: "Com mochila",
    },
    {
      id: "nao",
      name: "Sem mochila",
    },
  ],
};

// ==========================================
// APARÊNCIA PADRÃO
// ==========================================

export const DEFAULT_PLAYER_APPEARANCE = {
  skin: "media-clara",
  hairColor: "preto",
  hairStyle: "curto",
  shirt: "azul",
  pants: "jeans",
  accessory: "nenhum",
  backpack: "sim",
};

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function getOption(category, id) {
  const options = PLAYER_CUSTOMIZATION[category] || [];

  return options.find((option) => option.id === id) || options[0] || null;
}

function normalizeAppearance(appearance = {}) {
  const source =
    appearance && typeof appearance === "object" && !Array.isArray(appearance)
      ? appearance
      : {};

  const result = {};

  for (const category of Object.keys(DEFAULT_PLAYER_APPEARANCE)) {
    const selected = source[category] || DEFAULT_PLAYER_APPEARANCE[category];

    result[category] =
      getOption(category, selected)?.id || DEFAULT_PLAYER_APPEARANCE[category];
  }

  return result;
}

// ==========================================
// CLASSE PRINCIPAL DO PERSONAGEM
// ==========================================

export default class Player extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);

    scene.add.existing(this);

    this.setDepth(30);

    // ========================================
    // MOVIMENTAÇÃO ORIGINAL
    // ========================================

    this.direction = "down";
    this.walking = false;
    this.walkTime = 0;
    this.frame = 0;

    // ========================================
    // GRÁFICOS DO PERSONAGEM
    // ========================================

    this.graphics = scene.add.graphics();

    this.add(this.graphics);

    // ========================================
    // CARREGAR PERSONALIZAÇÃO
    // ========================================

    this.appearance = Player.loadAppearance();

    this.updateColors();

    this.draw();
  }

 
  // ==========================================
  // CARREGAR APARÊNCIA — POR HISTÓRIA
  // ==========================================

  static loadAppearance() {
    try {
      // Primeiro procura a aparência da
      // história selecionada no menu.
      const activeSlot =
        SaveSlotSystem.getActiveSlot();

      if (activeSlot) {
        // Se o perfil ainda não tiver aparência,
        // usa o visual padrão, nunca o de outro
        // jogador.
        return normalizeAppearance(
          activeSlot.appearance ||
          DEFAULT_PLAYER_APPEARANCE
        );
      }

      // Compatibilidade com a partida antiga.
      const saved = localStorage.getItem(
        APPEARANCE_STORAGE_KEY
      );

      if (!saved) {
        return {
          ...DEFAULT_PLAYER_APPEARANCE,
        };
      }

      return normalizeAppearance(
        JSON.parse(saved)
      );
    } catch (error) {
      console.warn(
        "Nova Aurora: erro ao carregar aparência.",
        error
      );

      return {
        ...DEFAULT_PLAYER_APPEARANCE,
      };
    }
  }


 
  // ==========================================
  // SALVAR APARÊNCIA — POR HISTÓRIA
  // ==========================================

  static saveAppearance(appearance) {
    const normalized =
      normalizeAppearance(appearance);

    try {
      const activeSlot =
        SaveSlotSystem.getActiveSlot();

      if (activeSlot) {
        // Salva no perfil selecionado.
        const success =
          SaveSlotSystem.saveAppearance(
            activeSlot.id,
            normalized
          );

        if (!success) {
          console.warn(
            "Nova Aurora: aparência do perfil não foi salva."
          );
        }

        return normalized;
      }

      // Compatibilidade com salvamentos
      // anteriores ao sistema de perfis.
      localStorage.setItem(
        APPEARANCE_STORAGE_KEY,
        JSON.stringify(normalized)
      );
    } catch (error) {
      console.warn(
        "Nova Aurora: erro ao salvar aparência.",
        error
      );
    }

    return normalized;
  }

  // ==========================================
  // ALTERAR A APARÊNCIA DO PERSONAGEM
  // ==========================================

  setAppearance(appearance, save = true) {
    this.appearance = normalizeAppearance({
      ...this.appearance,
      ...appearance,
    });

    this.updateColors();

    this.draw();

    if (save) {
      Player.saveAppearance(this.appearance);
    }
  }

  // ==========================================
  // OBTER APARÊNCIA ATUAL
  // ==========================================

  getAppearance() {
    return {
      ...this.appearance,
    };
  }

  // ==========================================
  // RESTAURAR APARÊNCIA PADRÃO
  // ==========================================

  resetAppearance() {
    this.setAppearance({
      ...DEFAULT_PLAYER_APPEARANCE,
    });
  }

  // ==========================================
  // ATUALIZAR CORES
  // ==========================================

  updateColors() {
    const appearance = this.appearance;

    const skin = getOption("skin", appearance.skin);

    const hair = getOption("hairColor", appearance.hairColor);

    const shirt = getOption("shirt", appearance.shirt);

    const pants = getOption("pants", appearance.pants);

    this.colors = {
      skin: skin.color,
      skinShadow: skin.shadow,

      hair: hair.color,

      shirt: shirt.color,
      shirtShadow: shirt.shadow,

      pants: pants.color,

      shoes: 0x262831,
      backpack: 0x856348,
      backpackLight: 0xa9815c,

      eyes: 0x20232b,
    };
  }

  // ==========================================
  // DESENHAR PIXEL
  // ==========================================

  pixel(x, y, width, height, color) {
    this.graphics.fillStyle(color);

    this.graphics.fillRect(Math.round(x), Math.round(y), width, height);
  }

  // ==========================================
  // ANIMAÇÃO ORIGINAL DE CAMINHADA
  // ==========================================

  setMovement(dx, dy, delta) {
    this.walking = dx !== 0 || dy !== 0;

    const previousDirection = this.direction;

    if (this.walking) {
      if (Math.abs(dx) > Math.abs(dy)) {
        this.direction = dx > 0 ? "right" : "left";
      } else {
        this.direction = dy > 0 ? "down" : "up";
      }

      this.walkTime += delta;

      if (this.walkTime >= 130) {
        this.walkTime %= 130;

        this.frame = (this.frame + 1) % 4;

        this.draw();
      }

      // Atualiza imediatamente ao virar.
      else if (this.direction !== previousDirection) {
        this.draw();
      }
    } else {
      if (this.frame !== 0) {
        this.frame = 0;
        this.walkTime = 0;

        this.draw();
      }
    }
  }

  // ==========================================
  // DESENHO PRINCIPAL
  // ==========================================

  draw() {
    const g = this.graphics;
    const c = this.colors;

    g.clear();

    const moving = this.walking;

    const step = moving ? [0, 3, 0, -3][this.frame] : 0;

    const armStep = moving ? [0, -3, 0, 3][this.frame] : 0;

    // ========================================
    // 1. SOMBRA NO CHÃO
    // ========================================

    g.fillStyle(0x000000, 0.2);
    g.fillEllipse(0, 1, 26, 8);

    // ========================================
    // 2. PERNAS
    // ========================================

    this.pixel(-9, -15 + step, 8, 13, c.pants);

    this.pixel(2, -15 - step, 8, 13, c.pants);

    // ========================================
    // 3. SAPATOS
    // ========================================

    this.pixel(-10, -4 + step, 9, 5, c.shoes);

    this.pixel(2, -4 - step, 9, 5, c.shoes);

    // ========================================
    // 4. MOCHILA
    // ========================================

    if (this.appearance.backpack === "sim") {
      this.drawBackpack();
    }

    // ========================================
    // 5. BRAÇOS
    // ========================================

    this.pixel(-16, -32 + armStep, 6, 17, c.skin);

    this.pixel(10, -32 - armStep, 6, 17, c.skin);

    // Sombras nos braços.
    this.pixel(-16, -19 + armStep, 6, 4, c.skinShadow);

    this.pixel(10, -19 - armStep, 6, 4, c.skinShadow);

    // ========================================
    // 6. CAMISETA
    // ========================================

    this.pixel(-12, -35, 24, 23, c.shirt);

    this.pixel(-12, -17, 24, 5, c.shirtShadow);

    // Detalhe central da roupa.
    this.pixel(-3, -33, 6, 5, 0xffffff);

    // Pequenas sombras laterais.
    this.pixel(-12, -31, 3, 14, c.shirtShadow);

    this.pixel(9, -31, 3, 14, c.shirtShadow);

    // ========================================
    // 7. PESCOÇO
    // ========================================

    this.pixel(-5, -39, 10, 8, c.skinShadow);

    // ========================================
    // 8. CABEÇA
    // ========================================

    this.pixel(-11, -53, 22, 18, c.skin);

    this.pixel(-11, -41, 22, 6, c.skinShadow);

    // ========================================
    // 9. CABELO PERSONALIZADO
    // ========================================

    this.drawHair();

    // ========================================
    // 10. ROSTO
    // ========================================

    this.drawFace();

    // ========================================
    // 11. ACESSÓRIOS
    // ========================================

    this.drawAccessories();
  }

  // ==========================================
  // MOCHILA
  // ==========================================

  drawBackpack() {
    const c = this.colors;

    // Visível principalmente de costas.
    if (this.direction === "up") {
      this.pixel(-13, -37, 26, 27, c.backpack);

      this.pixel(-9, -32, 18, 16, c.backpackLight);

      this.pixel(-5, -29, 10, 5, c.backpack);
    }

    // Alças laterais.
    if (this.direction === "left" || this.direction === "right") {
      const offset = this.direction === "left" ? 8 : -13;

      this.pixel(offset, -32, 5, 20, c.backpack);
    }
  }

  // ==========================================
  // CABELO PERSONALIZADO
  // ==========================================

  drawHair() {
    const c = this.colors;

    const style = this.appearance.hairStyle;

    const direction = this.direction;

    // ========================================
    // CABELO RASPADO
    // ========================================

    if (style === "raspado") {
      this.pixel(-11, -54, 22, 5, c.hair);

      this.pixel(-10, -49, 20, 2, c.hair);

      return;
    }

    // ========================================
    // CABELO CURTO
    // ========================================

    if (style === "curto") {
      this.pixel(-12, -57, 24, 10, c.hair);

      this.pixel(-12, -52, 5, 9, c.hair);

      this.pixel(8, -52, 5, 9, c.hair);

      if (direction === "down") {
        this.pixel(-5, -49, 8, 3, c.hair);
      }
    }

    // ========================================
    // CABELO MÉDIO
    // ========================================

    if (style === "medio") {
      this.pixel(-13, -58, 26, 12, c.hair);

      this.pixel(-14, -52, 6, 17, c.hair);

      this.pixel(8, -52, 6, 17, c.hair);

      this.pixel(-7, -55, 14, 5, c.hair);
    }

    // ========================================
    // CABELO LONGO
    // ========================================

    if (style === "longo") {
      // Parte de trás.
      this.pixel(-14, -56, 28, 31, c.hair);

      // Recria rosto para ficar visível.
      if (direction !== "up") {
        this.pixel(-10, -52, 20, 16, c.skin);

        this.pixel(-10, -40, 20, 4, c.skinShadow);
      }

      // Franja.
      this.pixel(-13, -59, 26, 10, c.hair);

      // Laterais.
      this.pixel(-14, -52, 5, 26, c.hair);

      this.pixel(9, -52, 5, 26, c.hair);
    }

    // ========================================
    // CABELO CACHEADO
    // ========================================

    if (style === "cacheado") {
      const curls = [
        [-12, -58],
        [-6, -61],
        [1, -62],
        [8, -59],
        [-14, -52],
        [-7, -54],
        [1, -55],
        [9, -52],
      ];

      for (const [x, y] of curls) {
        this.pixel(x, y, 8, 8, c.hair);
      }

      this.pixel(-14, -48, 5, 11, c.hair);

      this.pixel(9, -48, 5, 11, c.hair);
    }

    // ========================================
    // CABELO CRESPO
    // ========================================

    if (style === "crespo") {
      this.pixel(-15, -63, 30, 15, c.hair);

      this.pixel(-18, -57, 36, 11, c.hair);

      this.pixel(-14, -47, 6, 9, c.hair);

      this.pixel(8, -47, 6, 9, c.hair);

      // Textura pixelada.
      for (let i = 0; i < 5; i++) {
        const x = -12 + i * 6;

        this.pixel(x, -64 - (i % 2) * 3, 5, 5, c.hair);
      }
    }

    // ========================================
    // CABELO ESPETADO
    // ========================================

    if (style === "espetado") {
      this.pixel(-12, -55, 24, 9, c.hair);

      const spikes = [
        [-12, -62],
        [-5, -67],
        [3, -64],
        [9, -61],
      ];

      for (const [x, y] of spikes) {
        this.pixel(x, y, 6, 12, c.hair);
      }

      this.pixel(-12, -50, 5, 8, c.hair);

      this.pixel(8, -50, 5, 8, c.hair);
    }

    // ========================================
    // VISÃO DE COSTAS
    // ========================================

    if (direction === "up") {
      if (style !== "longo") {
        this.pixel(-10, -50, 20, 13, c.hair);
      }

      return;
    }

    // ========================================
    // VISÕES LATERAIS
    // ========================================

    if (direction === "right") {
      this.pixel(-11, -51, 5, 13, c.hair);
    }

    if (direction === "left") {
      this.pixel(6, -51, 5, 13, c.hair);
    }
  }

  // ==========================================
  // ROSTO
  // ==========================================

  drawFace() {
    const c = this.colors;

    if (this.direction === "down") {
      // Olhos.
      this.pixel(-7, -44, 3, 3, c.eyes);

      this.pixel(4, -44, 3, 3, c.eyes);

      // Boca discreta.
      this.pixel(-2, -38, 4, 2, c.skinShadow);
    }

    if (this.direction === "right") {
      this.pixel(9, -45, 3, 4, c.eyes);
    }

    if (this.direction === "left") {
      this.pixel(-12, -45, 3, 4, c.eyes);
    }
  }

  // ==========================================
  // ACESSÓRIOS
  // ==========================================

  drawAccessories() {
    const accessory = this.appearance.accessory;

    if (accessory === "oculos") {
      this.drawGlasses();
    }

    if (accessory === "bone") {
      this.drawCap();
    }
  }

  // ==========================================
  // ÓCULOS
  // ==========================================

  drawGlasses() {
    const frameColor = 0x252936;
    const lensColor = 0x92d4df;

    if (this.direction === "down") {
      // Lente esquerda.
      this.pixel(-10, -46, 8, 7, frameColor);

      this.pixel(-8, -44, 4, 3, lensColor);

      // Lente direita.
      this.pixel(2, -46, 8, 7, frameColor);

      this.pixel(4, -44, 4, 3, lensColor);

      // Ponte central.
      this.pixel(-2, -44, 4, 2, frameColor);
    }

    if (this.direction === "right") {
      this.pixel(6, -46, 7, 7, frameColor);

      this.pixel(8, -44, 3, 3, lensColor);
    }

    if (this.direction === "left") {
      this.pixel(-13, -46, 7, 7, frameColor);

      this.pixel(-11, -44, 3, 3, lensColor);
    }
  }

  // ==========================================
  // BONÉ
  // ==========================================

  drawCap() {
    const capColor = this.colors.shirt;
    const capShadow = this.colors.shirtShadow;

    // Parte superior.
    this.pixel(-13, -62, 26, 9, capColor);

    this.pixel(-10, -65, 20, 5, capColor);

    this.pixel(-13, -55, 26, 4, capShadow);

    // Aba conforme a direção.
    if (this.direction === "down") {
      this.pixel(-15, -54, 30, 5, capColor);
    }

    if (this.direction === "right") {
      this.pixel(5, -54, 14, 5, capColor);
    }

    if (this.direction === "left") {
      this.pixel(-19, -54, 14, 5, capColor);
    }
  }
}
