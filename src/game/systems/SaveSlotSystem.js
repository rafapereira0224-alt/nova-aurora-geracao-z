
/*
 * ==========================================
 * NOVA AURORA — GERAÇÃO Z
 * SAVE SLOT SYSTEM 1.0
 * ==========================================
 *
 * Sistema de múltiplas histórias.
 *
 * Recursos:
 * - Criar novas partidas
 * - Listar histórias
 * - Selecionar uma história
 * - Salvar progresso individual
 * - Salvar aparência individual
 * - Excluir partida
 * - Migrar salvamento antigo
 *
 * Armazenamento: localStorage
 * ==========================================
 */

const SLOTS_KEY =
  "nova-aurora-save-slots-v1";

const ACTIVE_KEY =
  "nova-aurora-active-slot-v1";

const LEGACY_SAVE_KEY =
  "geracao-z-novos-caminhos-v1";

const LEGACY_APPEARANCE_KEY =
  "nova-aurora-player-appearance-v1";

const MAX_SLOTS = 30;

const DEFAULT_PROGRESS = {
  level: 1,
  xp: 0,
  money: 0,
  mission: 0,
  career: null,
  finalChoice: null,
  position: {
    x: 800,
    y: 775,
  },
  skills: {
    comunicacao: 20,
    tecnologia: 20,
    criatividade: 20,
    organizacao: 20,
  },
  rewards: [],
};

const copy = (value) =>
  JSON.parse(JSON.stringify(value));

const readJSON = (key, fallback = null) => {
  try {
    const value = localStorage.getItem(key);

    return value
      ? JSON.parse(value)
      : fallback;
  } catch (error) {
    console.warn(
      "Nova Aurora: erro ao ler armazenamento.",
      error
    );

    return fallback;
  }
};

const writeJSON = (key, value) => {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;
  } catch (error) {
    console.warn(
      "Nova Aurora: erro ao salvar armazenamento.",
      error
    );

    return false;
  }
};

const safeName = (name) => {
  const cleaned = String(name || "")
    .trim()
    .slice(0, 24);

  return cleaned || "Jogador";
};

const validObject = (value) =>
  value !== null &&
  typeof value === "object" &&
  !Array.isArray(value);

const normalizeProgress = (progress) => {
  const source = validObject(progress)
    ? progress
    : {};

  const defaults = copy(DEFAULT_PROGRESS);

  return {
    ...defaults,
    ...source,

    position: {
      ...defaults.position,
      ...(validObject(source.position)
        ? source.position
        : {}),
    },

    skills: {
      ...defaults.skills,
      ...(validObject(source.skills)
        ? source.skills
        : {}),
    },

    rewards: Array.isArray(source.rewards)
      ? [...source.rewards]
      : [],
  };
};

const generateId = () => {
  const randomPart =
    Math.random().toString(36).slice(2, 10);

  return `slot-${Date.now()}-${randomPart}`;
};

export default class SaveSlotSystem {
  // ========================================
  // LISTAR HISTÓRIAS
  // ========================================

  static getSlots() {
    const slots = readJSON(SLOTS_KEY, []);

    if (!Array.isArray(slots)) {
      return [];
    }

    return slots
      .filter(
        (slot) =>
          validObject(slot) &&
          typeof slot.id === "string"
      )
      .map((slot) => copy(slot));
  }

  // ========================================
  // SALVAR A LISTA
  // ========================================

  static saveSlots(slots) {
    if (!Array.isArray(slots)) {
      return false;
    }

    return writeJSON(SLOTS_KEY, slots);
  }

  // ========================================
  // OBTENÇÃO DE UMA HISTÓRIA
  // ========================================

  static getSlot(id) {
    if (!id) return null;

    return (
      this.getSlots().find(
        (slot) => slot.id === id
      ) || null
    );
  }

  // ========================================
  // PARTIDA ATIVA
  // ========================================

  static getActiveId() {
    try {
      return localStorage.getItem(ACTIVE_KEY);
    } catch {
      return null;
    }
  }

  static getActiveSlot() {
    return this.getSlot(this.getActiveId());
  }

  static selectSlot(id) {
    const slot = this.getSlot(id);

    if (!slot) {
      return false;
    }

    try {
      localStorage.setItem(ACTIVE_KEY, id);

      return true;
    } catch {
      return false;
    }
  }

  static clearActiveSlot() {
    try {
      localStorage.removeItem(ACTIVE_KEY);

      return true;
    } catch {
      return false;
    }
  }

  // ========================================
  // CRIAR NOVA HISTÓRIA
  // ========================================

  static createSlot(
    name,
    appearance = null
  ) {
    const slots = this.getSlots();

    if (slots.length >= MAX_SLOTS) {
      return null;
    }

    const now = Date.now();

    const slot = {
      id: generateId(),

      name: safeName(name),

      createdAt: now,
      updatedAt: now,

      progress: copy(DEFAULT_PROGRESS),

      appearance: validObject(appearance)
        ? copy(appearance)
        : null,
    };

    slots.push(slot);

    if (!this.saveSlots(slots)) {
      return null;
    }

    return copy(slot);
  }

  // ========================================
  // RENOMEAR HISTÓRIA
  // ========================================

  static renameSlot(id, name) {
    const slots = this.getSlots();

    const slot = slots.find(
      (item) => item.id === id
    );

    if (!slot) {
      return false;
    }

    slot.name = safeName(name);
    slot.updatedAt = Date.now();

    return this.saveSlots(slots);
  }

  // ========================================
  // SALVAR PROGRESSO
  // ========================================

  static saveProgress(id, progress) {
    const slots = this.getSlots();

    const slot = slots.find(
      (item) => item.id === id
    );

    if (!slot) {
      return false;
    }

    slot.progress =
      normalizeProgress(progress);

    slot.updatedAt = Date.now();

    return this.saveSlots(slots);
  }

  // ========================================
  // SALVAR APARÊNCIA
  // ========================================

  static saveAppearance(id, appearance) {
    const slots = this.getSlots();

    const slot = slots.find(
      (item) => item.id === id
    );

    if (
      !slot ||
      !validObject(appearance)
    ) {
      return false;
    }

    slot.appearance = copy(appearance);
    slot.updatedAt = Date.now();

    return this.saveSlots(slots);
  }

  // ========================================
  // SALVAR A PARTIDA ATIVA
  // ========================================

  static saveActive(
    progress = null,
    appearance = null
  ) {
    const id = this.getActiveId();

    if (!id) {
      return false;
    }

    const slots = this.getSlots();

    const slot = slots.find(
      (item) => item.id === id
    );

    if (!slot) {
      return false;
    }

    if (progress !== null) {
      slot.progress =
        normalizeProgress(progress);
    }

    if (validObject(appearance)) {
      slot.appearance =
        copy(appearance);
    }

    slot.updatedAt = Date.now();

    return this.saveSlots(slots);
  }

  // ========================================
  // EXCLUIR PARTIDA
  // ========================================

  static deleteSlot(id) {
    const slots = this.getSlots();

    const filtered = slots.filter(
      (slot) => slot.id !== id
    );

    if (filtered.length === slots.length) {
      return false;
    }

    if (!this.saveSlots(filtered)) {
      return false;
    }

    if (this.getActiveId() === id) {
      this.clearActiveSlot();
    }

    return true;
  }

  // ========================================
  // MIGRAR SALVAMENTO ANTIGO
  // ========================================
  //
  // Importante:
  // - Não apaga o salvamento anterior.
  // - Não importa o mesmo progresso duas
  //   vezes se a migração já foi realizada.
  // ========================================

  static migrateLegacySave() {
    const slots = this.getSlots();

    const existing = slots.find(
      (slot) => slot.migratedFromLegacy
    );

    if (existing) {
      return existing;
    }

    const legacyProgress = readJSON(
      LEGACY_SAVE_KEY
    );

    if (!validObject(legacyProgress)) {
      return null;
    }

    if (slots.length >= MAX_SLOTS) {
      return null;
    }

    const legacyAppearance = readJSON(
      LEGACY_APPEARANCE_KEY
    );

    const now = Date.now();

    const migratedSlot = {
      id: generateId(),

      name: "Minha história",

      createdAt: now,
      updatedAt: now,

      migratedFromLegacy: true,

      progress: normalizeProgress(
        legacyProgress
      ),

      appearance: validObject(
        legacyAppearance
      )
        ? copy(legacyAppearance)
        : null,
    };

    slots.push(migratedSlot);

    if (!this.saveSlots(slots)) {
      return null;
    }

    return copy(migratedSlot);
  }

  // ========================================
  // OBTER RESUMO PARA A TELA INICIAL
  // ========================================

  static getSummary(slot) {
    if (!slot) {
      return null;
    }

    const progress =
      normalizeProgress(slot.progress);

    const mission = Math.max(
      0,
      Math.min(
        17,
        Number(progress.mission) || 0
      )
    );

    const chapter =
      mission >= 17
        ? "História concluída"
        : mission >= 12
          ? "Capítulo 3"
          : mission >= 7
            ? "Capítulo 2"
            : "Capítulo 1";

    return {
      id: slot.id,
      name: slot.name,

      level: progress.level,
      money: progress.money,

      mission,

      chapter,

      percent: Math.round(
        (mission / 17) * 100
      ),

      finished: mission >= 17,

      updatedAt: slot.updatedAt,
    };
  }

  // ========================================
  // LIMITE DE HISTÓRIAS
  // ========================================

  static getMaxSlots() {
    return MAX_SLOTS;
  }
}
