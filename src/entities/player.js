import kaplayCtx from "../kaplayCtx";

export default function makePlayer(pos) {
  const player = kaplayCtx.add([
    kaplayCtx.sprite("player", { anim: "running" }),
    kaplayCtx.scale(6),
    kaplayCtx.area(),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(pos),
    kaplayCtx.body({ jumpForce: 1700 }),
    {
      coinCollectUI: null,
      setControls() {
        kaplayCtx.onButtonPress("jump", () => {
          if (this.isGrounded()) {
            this.play("jumping");
            this.jump();
            kaplayCtx.play("jump", { volume: 0.5 });
          }
        });
      },
      setEvents() {
        this.onGround(() => {
          this.play("running");
        });
      },
    },
  ]);

  player.coinCollectUI = player.add([
    kaplayCtx.text("", { font: "mania", size: 24 }),
    kaplayCtx.color(255, 255, 0),
    kaplayCtx.anchor("center"),
    kaplayCtx.pos(30, -10),
  ]);

  return player;
}
