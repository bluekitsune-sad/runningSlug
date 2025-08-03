import kaplayCtx from "./kaplayCtx";
import mainMenu from "./scenes/main-menu";
import game from "./scenes/game";
import gameover from "./scenes/gameover";

kaplayCtx.loadSprite("background", "graphics/bg.png");
kaplayCtx.loadSprite("platforms", "graphics/platforms.png");
kaplayCtx.loadSprite("player", "graphics/player.png", {
  sliceX: 3,
  sliceY: 1,
  anims: {
    running: {
      from: 0,
      to: 2,
      loop: true,
      speed: 30,
    },
    jumping: {
      from: 0,
      to: 0,
      loop: false,
      speed: 30,
    },
  },
});

kaplayCtx.loadSprite("coin", "graphics/ring.png", {
  sliceX: 16,
  sliceY: 1,
  anims: {
    spinning: {
      from: 0,
      to: 15,
      loop: true,
      speed: 30,
    },
  },
});
kaplayCtx.loadSprite("motobug", "graphics/motobug.png", {
  sliceX: 5,
  sliceY: 1,
  anims: {
    running: {
      from: 0,
      to: 4,
      loop: true,
      speed: 8,
    },
  },
});

kaplayCtx.loadFont("font", "fonts/mania.ttf");

kaplayCtx.loadSound("destroy", "sounds/Destroy.wav");
kaplayCtx.loadSound("jump", "sounds/Jump.wav");
kaplayCtx.loadSound("hurt", "sounds/Hurt.wav");
kaplayCtx.loadSound("hyper-ring", "sounds/HyperRing.wav");
kaplayCtx.loadSound("coin", "sounds/coin.wav");
kaplayCtx.loadSound("city", "sounds/City.wav");

kaplayCtx.scene("main-menu", mainMenu);

kaplayCtx.scene("game", game);

kaplayCtx.scene("gameover", gameover);

kaplayCtx.go("main-menu");
