import kaplayCtx from "../kaplayCtx";
import makePlayer from "../entities/player";

export default function mainMenu() {
  if (!kaplayCtx.getData("best-score")) kaplayCtx.setData("best-score", 0);
  kaplayCtx.onButtonPress("jump", () => kaplayCtx.go("game"));

  const bgPieceWidth = 1920;
  const bgPieces = [
    kaplayCtx.add([
      kaplayCtx.sprite("background"),
      kaplayCtx.pos(0, 0),
      // kaplayCtx.scale(2),
      kaplayCtx.opacity(0.8),
    ]),
    kaplayCtx.add([
      kaplayCtx.sprite("background"),
      kaplayCtx.pos(bgPieceWidth * 2, 0),
      // kaplayCtx.scale(2),
      kaplayCtx.opacity(0.8),
    ]),
  ];

  const platforms = [
    kaplayCtx.add([
      kaplayCtx.sprite("platforms"),
      kaplayCtx.pos(0, 450),
      kaplayCtx.scale(4),
    ]),
    kaplayCtx.add([
      kaplayCtx.sprite("platforms"),
      kaplayCtx.pos(384, 450),
      kaplayCtx.scale(4),
    ]),
  ];

  kaplayCtx.add([
    kaplayCtx.text("SLUG COIN RUN", { font: "mania", size: 96 }),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(kaplayCtx.center().x, 200),
  ]);

  kaplayCtx.add([
    kaplayCtx.text("Press Space/Click/Touch to Play", {
      font: "mania",
      size: 32,
    }),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(kaplayCtx.center().x, kaplayCtx.center().y - 200),
  ]);

  makePlayer(kaplayCtx.vec2(200, 745));
  const gameSpeed = 4000;
  kaplayCtx.onUpdate(() => {
    if (bgPieces[1].pos.x < 0) {
      bgPieces[0].moveTo(bgPieces[1].pos.x + bgPieceWidth, 0);
      bgPieces.push(bgPieces.shift());
    }

    bgPieces[0].move(-100, 0);
    bgPieces[1].moveTo(bgPieces[0].pos.x + bgPieceWidth, 0);

    if (platforms[1].pos.x < 0) {
      platforms[0].moveTo(platforms[1].pos.x + platforms[1].width * 4, 450);
      platforms.push(platforms.shift());
    }

    platforms[0].move(-gameSpeed, 0);
    platforms[1].moveTo(platforms[0].pos.x + platforms[1].width * 4, 450);
  });
}
