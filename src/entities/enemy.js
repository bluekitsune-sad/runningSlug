import kaplayCtx from "../kaplayCtx";

export default function makeEnemy(pos) {
  return kaplayCtx.add([
    kaplayCtx.sprite("motobug", { anim: "running" }),
    kaplayCtx.area({
      shape: new kaplayCtx.Rect(kaplayCtx.vec2(-5, 0), 32, 32),
    }),
    kaplayCtx.scale(4),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(pos),
    kaplayCtx.offscreen(),
    "enemy",
  ]);
}
