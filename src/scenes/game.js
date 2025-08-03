import kaplayCtx from "../kaplayCtx";
import makePlayer from "../entities/player";
import makeEnemy from "../entities/enemy";
import makeCoin from "../entities/coin";

export default function game() {
  const citySfx = kaplayCtx.play("city", { volume: 0.2, loop: true });
  kaplayCtx.setGravity(3100);
  const bgPieceWidth = 1920;
  const bgPieces = [
    kaplayCtx.add([
      kaplayCtx.sprite("background"),
      kaplayCtx.pos(0, 0),
      kaplayCtx.scale(2),
      kaplayCtx.opacity(0.8),
    ]),
    kaplayCtx.add([
      kaplayCtx.sprite("background"),
      kaplayCtx.pos(bgPieceWidth, 0),
      kaplayCtx.scale(2),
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

  const player = makePlayer(kaplayCtx.vec2(200, 745));
  player.setControls();
  player.setEvents();

  const controlsText = kaplayCtx.add([
    kaplayCtx.text("Press Space/Click/Touch to Jump!", {
      font: "mania",
      size: 64,
    }),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(kaplayCtx.center()),
  ]);

  const dismissControlsAction = kaplayCtx.onButtonPress("jump", () => {
    kaplayCtx.destroy(controlsText);
    dismissControlsAction.cancel();
  });

  const scoreText = kaplayCtx.add([
    kaplayCtx.text("SCORE : 0", { font: "mania", size: 72 }),
    kaplayCtx.pos(20, 20),
  ]);
  let score = 0;
  let scoreMultiplier = 0;
  player.onCollide("coin", (coin) => {
    kaplayCtx.play("coin", { volume: 0.5 });
    kaplayCtx.destroy(coin);
    score++;
    scoreText.text = `SCORE : ${score}`;
    player.coinCollectUI.text = "+1";
    kaplayCtx.wait(1, () => {
      player.coinCollectUI.text = "";
    });
  });
  player.onCollide("enemy", (enemy) => {
    if (!player.isGrounded()) {
      kaplayCtx.play("destroy", { volume: 0.5 });
      kaplayCtx.play("hyper-ring", { volume: 0.5 });
      kaplayCtx.destroy(enemy);
      player.play("jumping");
      player.jump();
      scoreMultiplier += 1;
      score += 10 * scoreMultiplier;
      scoreText.text = `SCORE : ${score}`;
      if (scoreMultiplier === 1)
        player.coinCollectUI.text = `+${10 * scoreMultiplier}`;
      if (scoreMultiplier > 1)
        player.coinCollectUI.text = `x${scoreMultiplier}`;
      kaplayCtx.wait(1, () => {
        player.coinCollectUI.text = "";
      });
      return;
    }

    kaplayCtx.play("hurt", { volume: 0.5 });
    kaplayCtx.setData("current-score", score);
    kaplayCtx.go("gameover", citySfx);
  });

  let gameSpeed = 300;
  kaplayCtx.loop(1, () => {
    gameSpeed += 50;
  });

  const spawnEnemy = () => {
    const enemy = makeEnemy(kaplayCtx.vec2(1950, 773));
    enemy.onUpdate(() => {
      if (gameSpeed < 3000) {
        enemy.move(-(gameSpeed + 300), 0);
        return;
      }
      enemy.move(-gameSpeed, 0);
    });

    enemy.onExitScreen(() => {
      if (enemy.pos.x < 0) kaplayCtx.destroy(enemy);
    });

    const waitTime = kaplayCtx.rand(0.5, 2.5);

    kaplayCtx.wait(waitTime, spawnEnemy);
  };

  spawnEnemy();

  const spawnCoin = () => {
    const coin = makeCoin(kaplayCtx.vec2(1950, 745));
    coin.onUpdate(() => {
      coin.move(-gameSpeed, 0);
    });
    coin.onExitScreen(() => {
      if (coin.pos.x < 0) kaplayCtx.destroy(coin);
    });

    const waitTime = kaplayCtx.rand(0.5, 3);

    kaplayCtx.wait(waitTime, spawnCoin);
  };

  spawnCoin();

  kaplayCtx.add([
    kaplayCtx.rect(1920, 300),
    kaplayCtx.opacity(0),
    kaplayCtx.area(),
    kaplayCtx.pos(0, 832),
    kaplayCtx.body({ isStatic: true }),
    "platform",
  ]);

  kaplayCtx.onUpdate(() => {
    if (player.isGrounded()) scoreMultiplier = 0;

    if (bgPieces[1].pos.x < 0) {
      bgPieces[0].moveTo(bgPieces[1].pos.x + bgPieceWidth * 2, 0);
      bgPieces.push(bgPieces.shift());
    }

    bgPieces[0].move(-100, 0);
    bgPieces[1].moveTo(bgPieces[0].pos.x + bgPieceWidth * 2, 0);

    // for jump effect
    bgPieces[0].moveTo(bgPieces[0].pos.x, -player.pos.y / 10 - 50);
    bgPieces[1].moveTo(bgPieces[1].pos.x, -player.pos.y / 10 - 50);

    if (platforms[1].pos.x < 0) {
      platforms[0].moveTo(platforms[1].pos.x + platforms[1].width * 4, 450);
      platforms.push(platforms.shift());
    }

    platforms[0].move(-gameSpeed, 0);
    platforms[1].moveTo(platforms[0].pos.x + platforms[1].width * 4, 450);
  });
}
