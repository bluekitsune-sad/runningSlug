import kaplay from "kaplay";

const kaplayCtx = kaplay({
  width: 1920,
  height: 1080,
  fps: 60,
  letterbox: true,
  background: "#000000",
  touchToMouse: true,
  global: true,
  buttons: {
    jump: {
      key: ["space"],
      mouse: ["left"],
      gamepad: ["A"],
    },
  },
  debugKey: "d",
  debug: true,
});

export default kaplayCtx;
