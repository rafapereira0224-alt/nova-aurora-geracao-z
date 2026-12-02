
/* ==========================================
   NOVA AURORA — GERAÇÃO Z
   RESPONSIVE INTERIORS V1.1

   Adaptação dos ambientes internos
   para computadores, tablets e celulares.

   Mantém as coordenadas originais:
   - 800 x 600
   - Colisões
   - NPCs
   - Móveis
   - Interações
========================================== */

const BASE_WIDTH = 800;
const BASE_HEIGHT = 600;

export default class ResponsiveInteriors {
  // ========================================
  // APLICAR RESPONSIVIDADE
  // ========================================

  static apply(scene) {
    if (!scene?.roomLayer || !scene.interior) {
      return;
    }

    const width = scene.scale.width;
    const height = scene.scale.height;

    if (
      !Number.isFinite(width) ||
      !Number.isFinite(height) ||
      width <= 0 ||
      height <= 0
    ) {
      return;
    }

    // ======================================
    // ESCALA DO AMBIENTE
    // ======================================

    const scaleX = width / BASE_WIDTH;
    const scaleY = height / BASE_HEIGHT;

    // ======================================
    // CAMADA DOS INTERIORES
    // ======================================

    scene.roomLayer
      .setPosition(0, 0)
      .setScale(scaleX, scaleY);

    // ======================================
    // MANTER CÂMERA ESTÁVEL
    // ======================================

    scene.cameras.main.setScroll(0, 0);

    // Não alteramos as coordenadas do jogador.
    // A escala é aplicada apenas visualmente
    // à camada de objetos do interior.
  }

  // ========================================
  // ATIVAR SISTEMA
  // ========================================

  static attach(scene) {
    if (!scene) return;

    // Evita registrar o evento mais de uma vez.
    if (!scene.responsiveInteriorsHandler) {
      const update = () => {
        ResponsiveInteriors.apply(scene);
      };

      scene.responsiveInteriorsHandler = update;

      scene.scale.on("resize", update);

      scene.events.once("shutdown", () => {
        scene.scale.off("resize", update);
        scene.responsiveInteriorsHandler = null;
      });
    }

    ResponsiveInteriors.apply(scene);
  }
}
