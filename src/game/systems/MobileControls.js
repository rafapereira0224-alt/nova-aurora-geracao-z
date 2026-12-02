
/* =========================================
   NOVA AURORA — GERAÇÃO Z
   MOBILE CONTROLS V1.1
   ESTADO DOS CONTROLES VIRTUAIS
========================================= */

export default class MobileControls {
  constructor() {
    this.directions = {
      up: false,
      down: false,
      left: false,
      right: false,
    };

    this.actions = {
      interact: false,
      menu: false,
      exit: false,
    };

    this.pendingActions = new Set();
  }

  // ======================================
  // ATIVAR OU SOLTAR UMA DIREÇÃO
  // ======================================

  setDirection(direction, pressed) {
    if (!(direction in this.directions)) {
      return;
    }

    this.directions[direction] = Boolean(pressed);
  }

  // ======================================
  // MOVIMENTO
  // ======================================

  getMovementDirection() {
    let dx = 0;
    let dy = 0;

    if (this.directions.left) dx -= 1;
    if (this.directions.right) dx += 1;

    if (this.directions.up) dy -= 1;
    if (this.directions.down) dy += 1;

    const length = Math.hypot(dx, dy);

    if (length > 0) {
      dx /= length;
      dy /= length;
    }

    return { dx, dy };
  }

  // ======================================
  // BOTÕES DE AÇÃO
  // ======================================

  pressAction(action) {
    if (!(action in this.actions)) {
      return;
    }

    if (!this.actions[action]) {
      this.pendingActions.add(action);
    }

    this.actions[action] = true;
  }

  releaseAction(action) {
    if (!(action in this.actions)) {
      return;
    }

    this.actions[action] = false;
  }

  // Retorna true uma única vez por toque.
  consumeAction(action) {
    if (!this.pendingActions.has(action)) {
      return false;
    }

    this.pendingActions.delete(action);
    return true;
  }

  // ======================================
  // PARAR TODOS OS CONTROLES
  // ======================================

  reset() {
    for (const direction of Object.keys(this.directions)) {
      this.directions[direction] = false;
    }

    for (const action of Object.keys(this.actions)) {
      this.actions[action] = false;
    }

    this.pendingActions.clear();
  }

  // ======================================
  // LIMPEZA
  // ======================================

  destroy() {
    this.reset();
  }
}
