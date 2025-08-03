import kaplayCtx from "../kaplayCtx";

export default function gameover(citySfx) {
  citySfx.paused = true;
  let bestScore = kaplayCtx.getData("best-score");
  const currentScore = kaplayCtx.getData("current-score");

  const rankGrades = ["F", "E", "D", "C", "B", "A", "S"];
  const rankValues = [50, 80, 100, 200, 300, 400, 500];

  let currentRank = "F";
  let bestRank = "F";
  for (let i = 0; i < rankValues.length; i++) {
    if (rankValues[i] < currentScore) {
      currentRank = rankGrades[i];
    }

    if (rankValues[i] < bestScore) {
      bestRank = rankGrades[i];
    }
  }

  if (bestScore < currentScore) {
    kaplayCtx.setData("best-score", currentScore);
    bestScore = currentScore;
    bestRank = currentRank;
  }

  kaplayCtx.add([
    kaplayCtx.text("GAME OVER", { font: "mania", size: 96 }),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(kaplayCtx.center().x, kaplayCtx.center().y - 300),
  ]);
  kaplayCtx.add([
    kaplayCtx.text(`BEST SCORE : ${bestScore}`, {
      font: "mania",
      size: 64,
    }),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(kaplayCtx.center().x - 400, kaplayCtx.center().y - 200),
  ]);
  kaplayCtx.add([
    kaplayCtx.text(`CURRENT SCORE : ${currentScore}`, {
      font: "mania",
      size: 64,
    }),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(kaplayCtx.center().x + 400, kaplayCtx.center().y - 200),
  ]);

  const bestRankBox = kaplayCtx.add([
    kaplayCtx.rect(400, 400, { radius: 4 }),
    kaplayCtx.color(0, 0, 0),
    kaplayCtx.area(),
    kaplayCtx.anchor("center"),
    kaplayCtx.outline(6, kaplayCtx.Color.fromArray([255, 255, 255])),
    kaplayCtx.pos(kaplayCtx.center().x - 400, kaplayCtx.center().y + 50),
  ]);

  bestRankBox.add([
    kaplayCtx.text(bestRank, { font: "mania", size: 100 }),
    kaplayCtx.anchor("center"),
  ]);

  const currentRankBox = kaplayCtx.add([
    kaplayCtx.rect(400, 400, { radius: 4 }),
    kaplayCtx.color(0, 0, 0),
    kaplayCtx.area(),
    kaplayCtx.anchor("center"),
    kaplayCtx.outline(6, kaplayCtx.Color.fromArray([255, 255, 255])),
    kaplayCtx.pos(kaplayCtx.center().x + 400, kaplayCtx.center().y + 50),
  ]);

  currentRankBox.add([
    kaplayCtx.text(currentRank, { font: "mania", size: 100 }),
    kaplayCtx.anchor("center"),
  ]);

  kaplayCtx.wait(1, () => {
    kaplayCtx.add([
      kaplayCtx.text("Press Space/Click/Touch to Play Again", {
        font: "mania",
        size: 64,
      }),
      kaplayCtx.anchor("center"),
      kaplayCtx.pos(kaplayCtx.center().x, kaplayCtx.center().y + 350),
    ]);
    kaplayCtx.onButtonPress("jump", () => kaplayCtx.go("main-menu"));
  });
}
