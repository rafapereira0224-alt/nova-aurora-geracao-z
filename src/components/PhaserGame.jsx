
import { useEffect, useRef, useState } from "react";
import Phaser from "phaser";

import MenuScene from "../game/scenes/MenuScene";
import SaveSelectScene from "../game/scenes/SaveSelectScene";
import BootScene from "../game/scenes/BootScene";

// ==========================================
// NOVA AURORA — GERAÇÃO Z
// PHASER + CONTROLES MOBILE V1.1
// ==========================================

const COLORS = {
  background: "#08131b",
  button: "rgba(18, 49, 65, 0.86)",
  pressed: "rgba(45, 124, 99, 0.96)",
  border: "#79d6b1",
  gold: "#ffe1a3",
  text: "#f4faf8",
};

const buttonBase = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: COLORS.button,
  border: `2px solid ${COLORS.border}`,
  color: COLORS.text,
  borderRadius: "10px",
  fontFamily: "Arial, sans-serif",
  fontWeight: 800,
  cursor: "pointer",
  touchAction: "none",
  userSelect: "none",
  WebkitUserSelect: "none",
  WebkitTapHighlightColor: "transparent",
  boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
};

// ==========================================
// BOTÃO COM SUPORTE A TOQUE CONTÍNUO
// ==========================================

function TouchButton({
  label,
  title,
  onPress,
  onRelease,
  style = {},
}) {
  const [pressed, setPressed] = useState(false);
  const pointerRef = useRef(null);

  const release = () => {
    if (pointerRef.current === null) return;

    pointerRef.current = null;
    setPressed(false);
    onRelease?.();
  };

  return (
    <button
      type="button"
      aria-label={title || label}
      style={{
        ...buttonBase,
        ...style,
        background: pressed
          ? COLORS.pressed
          : COLORS.button,
        transform: pressed
          ? "scale(0.95)"
          : "scale(1)",
        transition:
          "background 80ms, transform 80ms",
      }}
      onPointerDown={(event) => {
        if (pointerRef.current !== null) return;

        event.preventDefault();
        event.stopPropagation();

        pointerRef.current = event.pointerId;

        try {
          event.currentTarget.setPointerCapture(
            event.pointerId
          );
        } catch {
          // O controle continua utilizável.
        }

        setPressed(true);
        onPress?.();
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={(event) => {
        event.preventDefault();
      }}
    >
      {label}
    </button>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function PhaserGame() {
  const containerRef = useRef(null);
  const gameRef = useRef(null);

  const [touchDevice, setTouchDevice] =
    useState(false);

  const [showControls, setShowControls] =
    useState(false);

  // ========================================
  // IDENTIFICAR CELULAR OU TABLET
  // ========================================

  useEffect(() => {
    const detectTouch = () => {
      const coarse =
        window.matchMedia?.(
          "(pointer: coarse)"
        ).matches ?? false;

      const touchPoints =
        navigator.maxTouchPoints || 0;

      setTouchDevice(
        coarse || touchPoints > 0
      );
    };

    detectTouch();

    window.addEventListener(
      "resize",
      detectTouch
    );

    return () => {
      window.removeEventListener(
        "resize",
        detectTouch
      );
    };
  }, []);

  // ========================================
  // ACESSAR CENA DO JOGO
  // ========================================

  const getBootScene = () => {
    const game = gameRef.current;

    if (!game) return null;

    try {
      const scene =
        game.scene.getScene("BootScene");

      if (!scene?.sys?.isActive()) {
        return null;
      }

      return scene;
    } catch {
      return null;
    }
  };

  // ========================================
  // TAMANHO DA JANELA
  // ========================================

  const getViewportSize = () => {
    const width =
      window.visualViewport?.width ||
      window.innerWidth ||
      800;

    const height =
      window.visualViewport?.height ||
      window.innerHeight ||
      600;

    return {
      width: Math.max(
        320,
        Math.floor(width)
      ),
      height: Math.max(
        240,
        Math.floor(height)
      ),
    };
  };

  // ========================================
  // INICIALIZAR PHASER
  // ========================================

  useEffect(() => {
    if (
      !containerRef.current ||
      gameRef.current
    ) {
      return;
    }

    const { width, height } =
      getViewportSize();

    const deviceResolution = Math.min(
      Math.max(
        window.devicePixelRatio || 1,
        1
      ),
      2
    );

    const config = {
      type: Phaser.AUTO,
      parent: containerRef.current,

      width,
      height,

      backgroundColor: COLORS.background,

      pixelArt: true,
      roundPixels: true,
      autoRound: true,
      resolution: deviceResolution,
      banner: false,

      render: {
        antialias: false,
        antialiasGL: false,
        pixelArt: true,
        roundPixels: true,
        clearBeforeRender: true,
      },

      scale: {
        mode: Phaser.Scale.RESIZE,
        width,
        height,
        autoCenter: Phaser.Scale.NO_CENTER,
      },

      scene: [
        SaveSelectScene,
        MenuScene,
        BootScene,
      ],

      input: {
        keyboard: true,
        mouse: true,
        touch: true,
        activePointers: 3,
      },
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    // ======================================
    // REDIMENSIONAMENTO
    // ======================================

    const handleResize = () => {
      if (!gameRef.current) return;

      const size = getViewportSize();

      gameRef.current.scale.resize(
        size.width,
        size.height
      );
    };

    // ======================================
    // MOSTRAR CONTROLES SOMENTE NO JOGO
    // ======================================

    const syncControls = () => {
      const scene = getBootScene();

      const landscape =
        window.innerWidth >=
        window.innerHeight;

      const blocked =
        !scene ||
        scene.characterCreator?.visible ||
        scene.storyEndingOpen ||
        scene.storyChoiceOpen ||
        scene.progression?.choiceOpen;

      const visible =
        !blocked && landscape;

      setShowControls((previous) =>
        previous === visible
          ? previous
          : visible
      );
    };

    game.events.on(
      "step",
      syncControls
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    window.addEventListener(
      "orientationchange",
      handleResize
    );

    window.visualViewport?.addEventListener(
      "resize",
      handleResize
    );

    handleResize();

    return () => {
      game.events.off(
        "step",
        syncControls
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "orientationchange",
        handleResize
      );

      window.visualViewport?.removeEventListener(
        "resize",
        handleResize
      );

      const scene = getBootScene();
      scene?.mobileControls?.reset();

      game.destroy(true);
      gameRef.current = null;
    };
  }, []);

  // ========================================
  // MOVIMENTO VIRTUAL
  // ========================================

  const setDirection = (
    direction,
    pressed
  ) => {
    const scene = getBootScene();

    if (!scene?.mobileControls) {
      return;
    }

    scene.mobileControls.setDirection(
      direction,
      pressed
    );
  };

  // ========================================
  // INTERAÇÃO — E
  // ========================================

  const interact = () => {
    const scene = getBootScene();

    if (!scene) return;

    if (
      scene.characterCreator?.visible ||
      scene.storyEndingOpen ||
      scene.storyChoiceOpen ||
      scene.progression?.choiceOpen
    ) {
      return;
    }

    // Avança diálogos.
    if (scene.dialogueOpen) {
      scene.advanceDialogue();
      return;
    }

    // Não interage por trás dos menus.
    if (
      scene.rpgUI?.isOpen ||
      scene.worldMap?.visible ||
      scene.storyTransitionActive ||
      scene.isStoryInteractionBlocked?.()
    ) {
      return;
    }

    // Reutiliza o sistema original
    // de interação do personagem.
    scene.handleNearbyInteraction(true);
  };

  // ========================================
  // SAIR / VOLTAR
  // ========================================

  const exit = () => {
    const scene = getBootScene();

    if (!scene) return;

    if (scene.worldMap?.visible) {
      scene.worldMap.close();
      return;
    }

    if (scene.rpgUI?.isOpen) {
      scene.rpgUI.close();
      return;
    }

    if (
      scene.interior &&
      !scene.dialogueOpen &&
      !scene.storyTransitionActive
    ) {
      scene.exitBuilding();
    }
  };

  // ========================================
  // PERSONAGEM / MISSÕES / MAPA
  // ========================================

  const openMenu = (tab) => {
    const scene = getBootScene();

    if (!scene) return;

    if (
      scene.dialogueOpen ||
      scene.characterCreator?.visible ||
      scene.progression?.choiceOpen ||
      scene.storyTransitionActive ||
      scene.storyChoiceOpen ||
      scene.storyEndingOpen
    ) {
      return;
    }

    if (tab === "worldmap") {
      if (scene.rpgUI?.isOpen) {
        scene.rpgUI.close();
      }

      scene.worldMap?.toggle();
      return;
    }

    if (tab === "hud") {
      scene.toggleHudPanels();
      return;
    }

    if (scene.worldMap?.visible) {
      scene.worldMap.close();
    }

    scene.rpgUI?.toggle(tab);
  };

  // ========================================
  // INTERFACE
  // ========================================

  const visible = touchDevice && showControls;

  const directionSize = 43;

  const directions = [
    {
      direction: "up",
      label: "▲",
      left: 48,
      top: 0,
    },
    {
      direction: "left",
      label: "◀",
      left: 0,
      top: 48,
    },
    {
      direction: "right",
      label: "▶",
      left: 96,
      top: 48,
    },
    {
      direction: "down",
      label: "▼",
      left: 48,
      top: 96,
    },
  ];

  return (
    <div
      ref={containerRef}
      id="phaser-game"
      className="phaser-stage"
      aria-label="Nova Aurora — Geração Z"
      style={{
        width: "100%",
        height: "100dvh",
        position: "relative",
        overflow: "hidden",
        background: COLORS.background,
        touchAction: "none",
      }}
    >
      {visible && (
        <div
          aria-label="Controles touchscreen"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 50,
            pointerEvents: "none",
            touchAction: "none",
          }}
        >
          {/* ============================
              MENU SUPERIOR
          ============================ */}

          <div
            style={{
              position: "absolute",
              top: "max(57px, env(safe-area-inset-top))",
              right: 12,
              display: "flex",
              gap: 6,
              pointerEvents: "none",
            }}
          >
            {[
              {
                label: "I",
                title: "Personagem",
                tab: "character",
              },
              {
                label: "J",
                title: "Missões",
                tab: "journal",
              },
              {
                label: "N",
                title: "Mapa",
                tab: "worldmap",
              },
              {
                label: "H",
                title: "Painéis",
                tab: "hud",
              },
            ].map((item) => (
              <TouchButton
                key={item.tab}
                label={item.label}
                title={item.title}
                onPress={() =>
                  openMenu(item.tab)
                }
                style={{
                  width: 38,
                  height: 34,
                  fontSize: 12,
                  pointerEvents: "auto",
                }}
              />
            ))}
          </div>

          {/* ============================
              DIRECIONAL
          ============================ */}

          <div
            style={{
              position: "absolute",
              left:
                "max(12px, env(safe-area-inset-left))",
              bottom:
                "max(12px, env(safe-area-inset-bottom))",
              width: 139,
              height: 139,
              pointerEvents: "none",
            }}
          >
            {directions.map((item) => (
              <div
                key={item.direction}
                style={{
                  position: "absolute",
                  left: item.left,
                  top: item.top,
                  pointerEvents: "auto",
                }}
              >
                <TouchButton
                  label={item.label}
                  title={`Mover ${item.direction}`}
                  onPress={() =>
                    setDirection(
                      item.direction,
                      true
                    )
                  }
                  onRelease={() =>
                    setDirection(
                      item.direction,
                      false
                    )
                  }
                  style={{
                    width: directionSize,
                    height: directionSize,
                    fontSize: 18,
                  }}
                />
              </div>
            ))}
          </div>

          {/* ============================
              AÇÕES
          ============================ */}

          <div
            style={{
              position: "absolute",
              right:
                "max(14px, env(safe-area-inset-right))",
              bottom:
                "max(17px, env(safe-area-inset-bottom))",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              pointerEvents: "auto",
            }}
          >
            <TouchButton
              label="E"
              title="Interagir ou continuar diálogo"
              onPress={interact}
              style={{
                width: 65,
                height: 65,
                borderRadius: "50%",
                borderColor: COLORS.gold,
                background: "#28765c",
                fontSize: 24,
              }}
            />

            <TouchButton
              label="SAIR"
              title="Voltar ou sair do prédio"
              onPress={exit}
              style={{
                width: 76,
                height: 36,
                fontSize: 11,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
