
import { useEffect, useRef } from "react";
import Phaser from "phaser";

import MenuScene from "../game/scenes/MenuScene";
import SaveSelectScene from "../game/scenes/SaveSelectScene";
import BootScene from "../game/scenes/BootScene";

export default function PhaserGame() {
  const containerRef = useRef(null);
  const gameRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) {
      return;
    }

    const deviceResolution = Math.min(
      Math.max(window.devicePixelRatio || 1, 1),
      2
    );

    const config = {
      type: Phaser.AUTO,
      parent: containerRef.current,

      width: 800,
      height: 600,

      backgroundColor: "#08131b",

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
        mode: Phaser.Scale.NONE,
        width: 800,
        height: 600,
        autoCenter: Phaser.Scale.NO_CENTER,
      },

      // ======================================
      // CENAS DO JOGO
      // ======================================
      //
      // A primeira cena inicia automaticamente.
      // A seleção de histórias será a entrada.
      //
      // MenuScene permanece registrada para
      // preservar o menu que já construímos.
      //
      // ======================================

      scene: [
        SaveSelectScene,
        MenuScene,
        BootScene,
      ],

      input: {
        keyboard: true,
        mouse: true,
        touch: true,
      },
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="phaser-game"
      className="phaser-stage"
      aria-label="Geração Z: Novos Caminhos"
    />
  );
}
