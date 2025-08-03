import kaplayCtx from "../kaplayCtx";

export default function makeCoin(pos) {
  return kaplayCtx.add([
    kaplayCtx.sprite("coin", { anim: "spinning" }),
    kaplayCtx.area(),
    kaplayCtx.scale(4),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(pos),
    kaplayCtx.offscreen(),
    "coin",
  ]);
}
