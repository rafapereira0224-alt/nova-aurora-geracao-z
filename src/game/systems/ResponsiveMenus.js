
import Phaser from "phaser";

// ==========================================
// NOVA AURORA — GERAÇÃO Z
// MENUS RESPONSIVOS V1.1
// ==========================================

const BASE_WIDTH = 800;
const BASE_HEIGHT = 600;

export default class ResponsiveMenus {
  static getSize(scene) {
    const width = scene.scale.width;
    const height = scene.scale.height;

    return {
      width,
      height,
      scaleX: width / BASE_WIDTH,
      scaleY: height / BASE_HEIGHT,
    };
  }

  // Converte toques da tela para
  // as coordenadas originais dos menus.
  static toLocal(scene, pointer) {
    const { scaleX, scaleY } =
      ResponsiveMenus.getSize(scene);

    return {
      x: pointer.x / scaleX,
      y: pointer.y / scaleY,
    };
  }

  // ========================================
  // REDIMENSIONAR UM OBJETO
  // ========================================

  static transform(object, scaleX, scaleY, cache) {
    if (!object?.active) return;

    let original = cache.get(object);

    if (!original) {
      original = {
        x: object.x,
        y: object.y,
        scaleX: object.scaleX,
        scaleY: object.scaleY,
      };

      cache.set(object, original);
    }

    object.setPosition(
      original.x * scaleX,
      original.y * scaleY
    );

    // Textos mantêm proporção.
    // Elementos gráficos se adaptam
    // à largura e altura da janela.
    const isText =
      object instanceof Phaser.GameObjects.Text;

    const uniform = Math.min(scaleX, scaleY);

    object.setScale(
      original.scaleX * (isText ? uniform : scaleX),
      original.scaleY * (isText ? uniform : scaleY)
    );
  }

  // ========================================
  // MENU DE PERSONAGEM E MISSÕES
  // ========================================

  static applyRPG(scene, cache) {
    const ui = scene.rpgUI;

    if (!ui?.isOpen) return;

    const { scaleX, scaleY } =
      ResponsiveMenus.getSize(scene);

    for (const object of ui.objects) {
      ResponsiveMenus.transform(
        object,
        scaleX,
        scaleY,
        cache
      );
    }
  }

  // ========================================
  // MAPA DA CIDADE
  // ========================================

  static applyMap(scene, cache) {
    const map = scene.worldMap;

    if (!map?.container) return;

    const { scaleX, scaleY } =
      ResponsiveMenus.getSize(scene);

    for (const object of map.container.list) {
      ResponsiveMenus.transform(
        object,
        scaleX,
        scaleY,
        cache
      );
    }
  }

  // ========================================
  // INICIALIZAÇÃO
  // ========================================

  static attach(scene) {
    const cache = new WeakMap();

    const update = () => {
      ResponsiveMenus.applyRPG(scene, cache);
      ResponsiveMenus.applyMap(scene, cache);
    };

    // O RPGInterface redesenha os objetos
    // sempre que muda de aba.
    const ui = scene.rpgUI;

    let originalToggle = null;

    if (ui) {
      originalToggle = ui.toggle;

      ui.toggle = function (...args) {
        const result = originalToggle.apply(this, args);

        update();

        return result;
      };
    }

    scene.scale.on("resize", update);

    scene.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      () => {
        scene.scale.off("resize", update);

        if (ui && originalToggle) {
          ui.toggle = originalToggle;
        }
      }
    );

    update();
  }
}
