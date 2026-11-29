
export default class HudHoverSystem {
  constructor(scene) {
    this.scene = scene;
    this.canvas = scene.game.canvas;

    this.targets = [];
    this.activeTarget = null;
    this.enabled = true;

    this.onPointerMove = this.onPointerMove.bind(this);
    this.onPointerLeave = this.onPointerLeave.bind(this);
    this.onPointerDown = this.onPointerDown.bind(this);

    if (this.canvas) {
      this.canvas.addEventListener(
        "pointermove",
        this.onPointerMove
      );

      this.canvas.addEventListener(
        "pointerleave",
        this.onPointerLeave
      );

      this.canvas.addEventListener(
        "pointerdown",
        this.onPointerDown
      );
    }

    scene.events.once("shutdown", () => {
      this.destroy();
    });
  }

  getPosition(event) {
    if (!this.canvas) return null;

    const bounds = this.canvas.getBoundingClientRect();

    if (bounds.width === 0 || bounds.height === 0) {
      return null;
    }

    return {
      x:
        ((event.clientX - bounds.left) / bounds.width) *
        this.scene.scale.width,

      y:
        ((event.clientY - bounds.top) / bounds.height) *
        this.scene.scale.height,
    };
  }

  register({
    id,
    x,
    y,
    width,
    height,
    priority = 0,
    isEnabled = () => true,
    onEnter = () => {},
    onLeave = () => {},
    onClick = null,
  }) {
    const target = {
      id,
      x,
      y,
      width,
      height,
      priority,
      isEnabled,
      onEnter,
      onLeave,
      onClick,
    };

    this.targets.push(target);

    this.targets.sort(
      (a, b) => b.priority - a.priority
    );

    return target;
  }

  isTargetEnabled(target) {
    if (!this.enabled) return false;

    try {
      return Boolean(target.isEnabled());
    } catch {
      return false;
    }
  }

  findTarget(position) {
    if (!position) return null;

    for (const target of this.targets) {
      if (!this.isTargetEnabled(target)) continue;

      const inside =
        position.x >= target.x &&
        position.x <= target.x + target.width &&
        position.y >= target.y &&
        position.y <= target.y + target.height;

      if (inside) {
        return target;
      }
    }

    return null;
  }

  activate(target) {
    if (this.activeTarget === target) return;

    const previous = this.activeTarget;
    this.activeTarget = target;

    if (previous) {
      previous.onLeave();
    }

    if (target) {
      target.onEnter();
    }

    if (this.canvas) {
      this.canvas.style.cursor =
        target?.onClick ? "pointer" : "default";
    }
  }

  onPointerMove(event) {
    const position = this.getPosition(event);

    this.activate(
      this.findTarget(position)
    );
  }

  onPointerLeave() {
    this.activate(null);
  }

  onPointerDown(event) {
    const position = this.getPosition(event);
    const target = this.findTarget(position);

    if (target?.onClick) {
      target.onClick();
    }
  }

  refresh() {
    if (
      this.activeTarget &&
      !this.isTargetEnabled(this.activeTarget)
    ) {
      this.activate(null);
    }
  }

  destroy() {
    if (this.canvas) {
      this.canvas.removeEventListener(
        "pointermove",
        this.onPointerMove
      );

      this.canvas.removeEventListener(
        "pointerleave",
        this.onPointerLeave
      );

      this.canvas.removeEventListener(
        "pointerdown",
        this.onPointerDown
      );

      this.canvas.style.cursor = "default";
    }

    this.activate(null);
    this.targets = [];
    this.enabled = false;
  }
}
