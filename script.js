"use strict";

const canvas = document.querySelector("#game-canvas");
const status = document.querySelector("#game-status");

if (!(canvas instanceof HTMLCanvasElement) || !canvas.getContext("2d")) {
  status.textContent = "Canvas is unavailable in this browser.";
}
