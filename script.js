"use strict";

const STORAGE_KEY = "blacksmith-bellows-progress-v1";
const WIDTH = 960;
const HEIGHT = 540;
const STEP = Math.PI / 36;
const LEVELS = [
  {
    title: "The First Forge",
    route: [
      { from: [78, 380], to: [300, 380] },
      { id: "bridge-1", from: [300, 380], to: [458, 380] },
      { from: [458, 380], to: [870, 380] }
    ],
    bridges: [{ id: "bridge-1", name: "Bridge 1", offset: 25 }],
    gears: []
  },
  {
    title: "Coupled Gear Chamber",
    route: [
      { from: [78, 390], to: [230, 390] },
      { id: "bridge-1", from: [230, 390], to: [382, 348] },
      { from: [382, 348], to: [510, 348] },
      { id: "bridge-2", from: [510, 348], to: [670, 390] },
      { from: [670, 390], to: [870, 390] }
    ],
    bridges: [
      { id: "bridge-1", name: "Bridge 1", offset: -20 },
      { id: "bridge-2", name: "Bridge 2", offset: 25 }
    ],
    gears: [{ id: "gear-1", name: "Coupled gears", x: 492, y: 475, offset: 35 }]
  },
  {
    title: "The Cinder Maze",
    route: [
      { from: [78, 400], to: [200, 400] },
      { id: "bridge-1", from: [200, 400], to: [345, 360] },
      { from: [345, 360], to: [426, 360] },
      { id: "bridge-2", from: [426, 360], to: [570, 405] },
      { from: [570, 405], to: [650, 405] },
      { id: "bridge-3", from: [650, 405], to: [805, 345] },
      { from: [805, 345], to: [870, 345] }
    ],
    bridges: [
      { id: "bridge-1", name: "Bridge 1", offset: 20 },
      { id: "bridge-2", name: "Bridge 2", offset: -25 },
      { id: "bridge-3", name: "Bridge 3", offset: 20 }
    ],
    gears: [{ id: "gear-1", name: "Coupled gears", x: 492, y: 475, offset: -40 }]
  },
  {
    title: "The Ironworks Challenge",
    route: [
      { from: [78, 405], to: [205, 405] },
      { id: "bridge-1", from: [205, 405], to: [350, 365] },
      { from: [350, 365], to: [447, 365] },
      { id: "bridge-2", from: [447, 365], to: [598, 410] },
      { from: [598, 410], to: [702, 410] },
      { id: "bridge-3", from: [702, 410], to: [836, 365] },
      { from: [836, 365], to: [870, 365] }
    ],
    bridges: [
      { id: "bridge-1", name: "Bridge 1", offset: -25 },
      { id: "bridge-2", name: "Bridge 2", offset: 20 },
      { id: "bridge-3", name: "Bridge 3", offset: -20 }
    ],
    gears: [
      { id: "gear-1", name: "Gear pair 1", x: 390, y: 475, offset: 30 },
      { id: "gear-2", name: "Gear pair 2", x: 590, y: 475, offset: -35 }
    ]
  },
  {
    title: "The Master Blacksmith",
    route: [
      { from: [78, 410], to: [186, 410] },
      { id: "bridge-1", from: [186, 410], to: [321, 365] },
      { from: [321, 365], to: [400, 365] },
      { id: "bridge-2", from: [400, 365], to: [538, 405] },
      { from: [538, 405], to: [618, 405] },
      { id: "bridge-3", from: [618, 405], to: [757, 350] },
      { from: [757, 350], to: [870, 350] }
    ],
    bridges: [
      { id: "bridge-1", name: "Bridge 1", offset: 25 },
      { id: "bridge-2", name: "Bridge 2", offset: -20 },
      { id: "bridge-3", name: "Bridge 3", offset: 25 }
    ],
    gears: [
      { id: "gear-1", name: "Gear pair 1", x: 390, y: 475, offset: -30 },
      { id: "gear-2", name: "Gear pair 2", x: 590, y: 475, offset: 35 }
    ]
  }
];

class Mechanism {
  constructor(config, type) {
    this.id = config.id;
    this.name = config.name;
    this.type = type;
    this.offset = config.offset;
    if (type === "gear") {
      this.x = config.x;
      this.y = config.y;
    } else {
      this.from = config.from;
      this.to = config.to;
      this.x = (config.from[0] + config.to[0]) / 2;
      this.y = (config.from[1] + config.to[1]) / 2;
      this.length = Math.hypot(config.to[0] - config.from[0], config.to[1] - config.from[1]);
    }
    this.angle = this.targetAngle() + this.offset * Math.PI / 180;
  }

  targetAngle() {
    if (this.type === "gear") return 0;
    return Math.atan2(this.to[1] - this.from[1], this.to[0] - this.from[0]);
  }

  rotate(direction) {
    this.angle += direction * STEP;
  }

  isCalibrated() {
    const difference = this.type === "gear"
      ? this.angle
      : this.angle - this.targetAngle();
    return Math.abs(difference) < STEP / 2;
  }

  endpoints() {
    const half = this.length / 2;
    const dx = Math.cos(this.angle) * half;
    const dy = Math.sin(this.angle) * half;
    return [[this.x - dx, this.y - dy], [this.x + dx, this.y + dy]];
  }
}

class Marble {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 11;
    this.speed = 270;
    this.segmentIndex = 0;
    this.distanceAlong = 24;
    this.rotation = 0;
  }

  update(dt, segments) {
    if (!segments.length) return;
    const active = segments[Math.min(this.segmentIndex, segments.length - 1)];
    const dx = active[2] - active[0];
    const dy = active[3] - active[1];
    const length = Math.hypot(dx, dy);
    if (!length) return;

    this.speed = Math.max(190, Math.min(400, this.speed + 460 * (dy / length) * dt));
    this.distanceAlong += this.speed * dt;
    while (this.distanceAlong >= Math.hypot(
      segments[this.segmentIndex][2] - segments[this.segmentIndex][0],
      segments[this.segmentIndex][3] - segments[this.segmentIndex][1]
    ) && this.segmentIndex < segments.length - 1) {
      const current = segments[this.segmentIndex];
      this.distanceAlong -= Math.hypot(current[2] - current[0], current[3] - current[1]);
      this.segmentIndex += 1;
    }

    const segment = segments[this.segmentIndex];
    const segmentX = segment[2] - segment[0];
    const segmentY = segment[3] - segment[1];
    const segmentLength = Math.hypot(segmentX, segmentY);
    const tangentX = segmentX / segmentLength;
    const tangentY = segmentY / segmentLength;
    const normalX = tangentY;
    const normalY = -tangentX;
    this.x = segment[0] + tangentX * this.distanceAlong + normalX * this.radius;
    this.y = segment[1] + tangentY * this.distanceAlong + normalY * this.radius;
    this.rotation += this.speed * dt / this.radius;

    const projection = Math.max(0, Math.min(segmentLength,
      (this.x - segment[0]) * tangentX + (this.y - segment[1]) * tangentY
    ));
    const closestX = segment[0] + tangentX * projection;
    const closestY = segment[1] + tangentY * projection;
    const signedDistance = (this.x - closestX) * normalX + (this.y - closestY) * normalY;
    if (signedDistance < this.radius) {
      const correction = this.radius - signedDistance;
      this.x += normalX * correction;
      this.y += normalY * correction;
    }
  }

  draw(ctx) {
    const shine = ctx.createRadialGradient(
      this.x - this.radius * 0.35, this.y - this.radius * 0.4, 1,
      this.x, this.y, this.radius * 1.2
    );
    shine.addColorStop(0, "#fff0ce");
    shine.addColorStop(0.35, "#e8b86d");
    shine.addColorStop(1, "#9d5639");
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.shadowColor = "rgba(235, 174, 94, 0.75)";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = shine;
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(this.x - 3.5, this.y - 4, 2.1, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 235, 0.8)";
    ctx.fill();
  }
}

class Game {
  constructor() {
    this.canvas = document.querySelector("#game-canvas");
    this.ctx = this.canvas.getContext("2d");
    this.status = document.querySelector("#game-status");
    this.progress = this.loadProgress();
    this.levelIndex = 0;
    this.selectedId = null;
    this.mechanisms = [];
    this.marble = null;
    this.state = "menu";
    this.elapsed = 0;
    this.moves = 0;
    this.lastTime = 0;
    this.dragMechanism = null;
    this.resizeCanvas();
    this.bindEvents();
    this.renderLevelList();
    this.updateMenuProgress();
    requestAnimationFrame((time) => this.frame(time));
  }

  loadProgress() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return { unlocked: 1, bestScores: {} };
      const parsed = JSON.parse(saved);
      const unlocked = Number.isInteger(parsed.unlocked) ? parsed.unlocked : 1;
      return {
        unlocked: Math.max(1, Math.min(LEVELS.length, unlocked)),
        bestScores: parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {}
      };
    } catch (error) {
      this.status.textContent = "Saved progress could not be read. You can still play; progress may not persist.";
      return { unlocked: 1, bestScores: {} };
    }
  }

  saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch (error) {
      this.status.textContent = "Progress could not be saved in this browser. Your current run is unaffected.";
    }
  }

  resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = WIDTH * ratio;
    this.canvas.height = HEIGHT * ratio;
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  bindEvents() {
    window.addEventListener("resize", () => this.resizeCanvas());
    document.querySelector(".brand").addEventListener("click", (event) => {
      event.preventDefault();
      this.closeAllDialogs();
      this.showScreen("main-menu");
    });
    document.querySelector("#play-button").addEventListener("click", () => {
      this.startLevel(Math.min(this.progress.unlocked, LEVELS.length) - 1);
    });
    document.querySelector("#level-select-button").addEventListener("click", () => this.showScreen("level-select"));
    document.querySelector("#instructions-button").addEventListener("click", () => this.showScreen("instructions-screen"));
    document.querySelector("#exit-button").addEventListener("click", () => this.showScreen("exit-screen"));
    document.querySelector("#back-to-menu").addEventListener("click", () => this.showScreen("main-menu"));
    document.querySelector("#back-from-instructions").addEventListener("click", () => this.showScreen("main-menu"));
    document.querySelector("#back-from-exit").addEventListener("click", () => this.showScreen("main-menu"));
    document.querySelectorAll(".level-list [data-level]").forEach((button) => {
      button.addEventListener("click", () => this.startLevel(Number(button.dataset.level) - 1));
    });
    document.querySelectorAll("[data-action='rotate-counterclockwise']").forEach((button) => {
      button.addEventListener("click", () => this.rotateSelected(-1));
    });
    document.querySelectorAll("[data-action='rotate-clockwise']").forEach((button) => {
      button.addEventListener("click", () => this.rotateSelected(1));
    });
    document.querySelector("#release-button").addEventListener("click", () => this.releaseMarble());
    document.querySelector("#pause-button").addEventListener("click", () => this.pause());
    document.querySelector("#restart-button").addEventListener("click", () => this.restart());
    document.querySelector("#resume-button").addEventListener("click", () => this.resume());
    document.querySelector("#pause-restart-button").addEventListener("click", () => {
      this.closeDialog("pause-dialog");
      this.restart();
    });
    document.querySelector("#retry-button").addEventListener("click", () => {
      this.closeDialog("game-over-dialog");
      this.restart();
    });
    document.querySelectorAll("#completion-menu-button, #game-over-menu-button, #victory-menu-button")
      .forEach((button) => button.addEventListener("click", () => {
        this.closeAllDialogs();
        this.showScreen("main-menu");
      }));
    document.querySelector("#next-level-button").addEventListener("click", () => {
      this.closeDialog("completion-dialog");
      this.startLevel(this.levelIndex + 1);
    });
    this.canvas.addEventListener("pointerdown", (event) => this.beginCanvasDrag(event));
    this.canvas.addEventListener("pointermove", (event) => this.moveCanvasDrag(event));
    this.canvas.addEventListener("pointerup", () => this.endCanvasDrag());
    this.canvas.addEventListener("pointercancel", () => this.endCanvasDrag());
    document.addEventListener("keydown", (event) => this.onKeyDown(event));
  }

  onKeyDown(event) {
    if (this.state === "menu" || this.anyDialogOpen()) return;
    if (event.key.toLowerCase() === "a" || event.key === "ArrowLeft") {
      event.preventDefault();
      this.rotateSelected(-1);
    } else if (event.key.toLowerCase() === "d" || event.key === "ArrowRight") {
      event.preventDefault();
      this.rotateSelected(1);
    } else if (event.code === "Space") {
      event.preventDefault();
      this.releaseMarble();
    } else if (event.key.toLowerCase() === "r") {
      this.restart();
    } else if (event.key === "Escape") {
      this.pause();
    }
  }

  anyDialogOpen() {
    return Array.from(document.querySelectorAll("dialog")).some((dialog) => dialog.open);
  }

  openDialog(id) {
    const dialog = document.getElementById(id);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  closeDialog(id) {
    const dialog = document.getElementById(id);
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  closeAllDialogs() {
    document.querySelectorAll("dialog[open]").forEach((dialog) => {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    });
  }

  showScreen(id) {
    ["main-menu", "instructions-screen", "level-select", "exit-screen", "game-screen"].forEach((screenId) => {
      document.getElementById(screenId).hidden = screenId !== id;
    });
    if (id === "main-menu") {
      this.state = "menu";
      this.updateMenuProgress();
    } else if (id === "level-select") {
      this.state = "menu";
      this.renderLevelList();
    } else if (id === "instructions-screen" || id === "exit-screen") {
      this.state = "menu";
    }
  }

  startLevel(index) {
    if (index < 0 || index >= this.progress.unlocked) return;
    this.closeAllDialogs();
    this.levelIndex = index;
    const level = LEVELS[index];
    this.mechanisms = [
      ...level.bridges.map((bridge) => new Mechanism({
        ...bridge,
        from: level.route.find((step) => step.id === bridge.id).from,
        to: level.route.find((step) => step.id === bridge.id).to
      }, "bridge")),
      ...level.gears.map((gear) => new Mechanism(gear, "gear"))
    ];
    this.selectedId = this.mechanisms[0].id;
    this.marble = null;
    this.elapsed = 0;
    this.moves = 0;
    this.state = "calibrating";
    document.querySelector("#level-title").textContent = level.title;
    document.querySelector("#stage-caption").textContent = "Align every bridge and synchronize the coupled gears.";
    this.status.textContent = `${level.title}: calibrate the route before releasing the marble.`;
    this.showScreen("game-screen");
    this.renderMechanismList();
    this.updateHud();
  }

  restart() {
    if (this.state === "menu") return;
    this.startLevel(this.levelIndex);
  }

  getSelectedMechanism() {
    return this.mechanisms.find((mechanism) => mechanism.id === this.selectedId);
  }

  selectMechanism(id) {
    const mechanism = this.mechanisms.find((item) => item.id === id);
    if (!mechanism) return;
    this.selectedId = id;
    this.renderMechanismList();
    this.updateHud();
  }

  rotateSelected(direction) {
    const mechanism = this.getSelectedMechanism();
    if (!mechanism || this.state === "playing" || this.state === "complete" || this.state === "failed") return;
    mechanism.rotate(direction);
    this.moves += 1;
    this.renderMechanismList();
    this.updateHud();
    if (this.allCalibrated()) {
      document.querySelector("#stage-caption").textContent = "All mechanisms aligned. Release the marble!";
      this.status.textContent = "Safe route calibrated. Release the marble when ready.";
    }
  }

  allCalibrated() {
    return this.mechanisms.every((mechanism) => mechanism.isCalibrated());
  }

  releaseMarble() {
    if (this.state === "playing" || this.state === "complete" || this.state === "failed") return;
    if (!this.allCalibrated()) {
      this.status.textContent = "The route is not safe yet. Calibrate every bridge and synchronize the gears first.";
      return;
    }
    const start = LEVELS[this.levelIndex].route[0].from;
    this.marble = new Marble(start[0] + 24, start[1] - 12);
    this.state = "playing";
    this.status.textContent = "Marble released. Watch it roll through the chamber.";
    document.querySelector("#stage-caption").textContent = "Marble in motion — the route is holding.";
    this.updateHud();
  }

  getSegments() {
    const segments = [];
    for (const step of LEVELS[this.levelIndex].route) {
      if (step.id) {
        const bridge = this.mechanisms.find((mechanism) => mechanism.id === step.id);
        const [from, to] = bridge.endpoints();
        segments.push([from[0], from[1], to[0], to[1]]);
      } else {
        segments.push([step.from[0], step.from[1], step.to[0], step.to[1]]);
      }
    }
    return segments;
  }

  beginCanvasDrag(event) {
    if (this.state === "playing" || this.state === "menu") return;
    const point = this.canvasPoint(event);
    const mechanism = this.mechanismAt(point.x, point.y);
    if (!mechanism) return;
    this.selectMechanism(mechanism.id);
    this.dragMechanism = mechanism;
    this.canvas.setPointerCapture(event.pointerId);
  }

  moveCanvasDrag(event) {
    if (!this.dragMechanism || this.state === "playing") return;
    const point = this.canvasPoint(event);
    const mechanism = this.dragMechanism;
    if (mechanism.type === "bridge") {
      const angle = Math.atan2(point.y - mechanism.y, point.x - mechanism.x);
      let difference = angle - mechanism.angle;
      while (difference > Math.PI) difference -= Math.PI * 2;
      while (difference < -Math.PI) difference += Math.PI * 2;
      const snapped = Math.round(difference / STEP);
      if (snapped) {
        mechanism.rotate(snapped);
        this.moves += Math.abs(snapped);
      }
    } else {
      const initialAngle = Math.atan2(point.y - mechanism.y, point.x - mechanism.x);
      if (!Number.isFinite(this.dragStartAngle)) this.dragStartAngle = initialAngle;
      let difference = initialAngle - this.dragStartAngle;
      while (difference > Math.PI) difference -= Math.PI * 2;
      while (difference < -Math.PI) difference += Math.PI * 2;
      const snapped = Math.round(difference / STEP);
      if (snapped) {
        mechanism.rotate(snapped);
        this.moves += Math.abs(snapped);
        this.dragStartAngle = initialAngle;
      }
    }
    this.renderMechanismList();
    this.updateHud();
  }

  endCanvasDrag() {
    this.dragMechanism = null;
    this.dragStartAngle = NaN;
  }

  canvasPoint(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * WIDTH / rect.width,
      y: (event.clientY - rect.top) * HEIGHT / rect.height
    };
  }

  mechanismAt(x, y) {
    let nearest = null;
    let nearestDistance = Infinity;
    for (const mechanism of this.mechanisms) {
      let distance;
      if (mechanism.type === "gear") {
        distance = Math.hypot(x - mechanism.x, y - mechanism.y);
      } else {
        const [from, to] = mechanism.endpoints();
        const dx = to[0] - from[0];
        const dy = to[1] - from[1];
        const projection = Math.max(0, Math.min(1,
          ((x - from[0]) * dx + (y - from[1]) * dy) / (dx * dx + dy * dy)
        ));
        distance = Math.hypot(x - from[0] - projection * dx, y - from[1] - projection * dy);
      }
      const threshold = mechanism.type === "gear" ? 48 : 34;
      if (distance < threshold && distance < nearestDistance) {
        nearest = mechanism;
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  update(dt) {
    if (this.state !== "playing" || !this.marble) return;
    this.elapsed += dt;
    this.marble.update(dt, this.getSegments());
    const last = LEVELS[this.levelIndex].route[LEVELS[this.levelIndex].route.length - 1].to;
    if (this.marble.x >= last[0] - 4 && Math.abs(this.marble.y - last[1] + this.marble.radius) < 70) {
      this.completeLevel();
    } else if (this.marble.y > HEIGHT + 30 || this.marble.x > WIDTH + 30 || this.marble.x < -30) {
      this.failLevel();
    }
    this.updateHud();
  }

  completeLevel() {
    this.state = "complete";
    const score = Math.max(100, 1000 - Math.floor(this.elapsed * 5) - this.moves * 8);
    const key = String(this.levelIndex + 1);
    this.progress.bestScores[key] = Math.max(this.progress.bestScores[key] || 0, score);
    this.progress.unlocked = Math.max(this.progress.unlocked, Math.min(LEVELS.length, this.levelIndex + 2));
    this.saveProgress();
    this.renderLevelList();
    this.updateMenuProgress();
    document.querySelector("#stage-caption").textContent = "The marble reached its destination.";
    document.querySelector("#completion-summary").textContent =
      `Chamber cleared in ${this.formatTime(this.elapsed)} with a score of ${score}.`;
    const nextButton = document.querySelector("#next-level-button");
    nextButton.hidden = this.levelIndex === LEVELS.length - 1;
    document.querySelector("#completion-menu-button").focus();
    this.status.textContent = `${LEVELS[this.levelIndex].title} complete. Best score: ${this.progress.bestScores[key]}.`;
    this.openDialog("completion-dialog");
  }

  failLevel() {
    this.state = "failed";
    document.querySelector("#stage-caption").textContent = "The marble left the safe route.";
    document.querySelector("#game-over-summary").textContent =
      "The marble left the safe route. Realign the mechanisms and try again.";
    this.status.textContent = "The marble missed the route. Restart the chamber to try again.";
    this.openDialog("game-over-dialog");
  }

  pause() {
    if (this.state !== "playing" && this.state !== "calibrating") return;
    this.pausedState = this.state;
    this.state = "paused";
    this.openDialog("pause-dialog");
  }

  resume() {
    this.closeDialog("pause-dialog");
    this.state = this.pausedState || "calibrating";
    this.lastTime = performance.now();
  }

  formatTime(seconds) {
    const total = Math.floor(seconds);
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  }

  updateHud() {
    const calibrationCount = this.mechanisms.filter((item) => item.isCalibrated()).length;
    const bridgeCount = this.mechanisms.filter((item) => item.type === "bridge").length;
    const calibratedBridges = this.mechanisms.filter((item) => item.type === "bridge" && item.isCalibrated()).length;
    const gearCount = this.mechanisms.filter((item) => item.type === "gear").length;
    const syncedGears = this.mechanisms.filter((item) => item.type === "gear" && item.isCalibrated()).length;
    const score = this.marble ? Math.max(0, 1000 - Math.floor(this.elapsed * 5) - this.moves * 8) : "—";
    document.querySelector("#phase-value").textContent =
      this.state === "playing" ? "In motion" : this.state === "complete" ? "Complete" :
        this.state === "failed" ? "Missed route" : "Calibration";
    document.querySelector("#score-value").textContent = String(score);
    document.querySelector("#timer-value").textContent = this.formatTime(this.elapsed);
    document.querySelector("#marble-status").textContent =
      this.marble ? (this.state === "playing" ? "Rolling" : this.state === "complete" ? "Home" :
        this.state === "failed" ? "Lost" : "Ready") : "Waiting";
    document.querySelector("#calibration-progress").textContent =
      `${this.mechanisms.length ? Math.round(calibrationCount / this.mechanisms.length * 100) : 100}%`;
    document.querySelector("#gear-status").textContent =
      gearCount ? `${syncedGears}/${gearCount} synced` : "No gears";
    const selected = this.getSelectedMechanism();
    document.querySelector("#selected-mechanism-name").textContent = selected ? selected.name : "—";
    const canAdjust = !["playing", "complete", "failed"].includes(this.state);
    document.querySelectorAll("[data-action^='rotate-']").forEach((button) => {
      button.disabled = !canAdjust;
    });
    document.querySelectorAll(".mechanism-chip").forEach((button) => {
      button.disabled = !canAdjust;
    });
    document.querySelector("#release-button").disabled = !this.allCalibrated() || !canAdjust;
  }

  renderMechanismList() {
    const list = document.querySelector("#mechanism-list");
    const focusedId = document.activeElement && document.activeElement.dataset.mechanismId;
    list.replaceChildren();
    for (const mechanism of this.mechanisms) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `mechanism-chip${mechanism.isCalibrated() ? " is-calibrated" : ""}`;
      button.dataset.mechanismId = mechanism.id;
      button.disabled = ["playing", "complete", "failed"].includes(this.state);
      button.setAttribute("aria-pressed", String(mechanism.id === this.selectedId));
      button.textContent = `${mechanism.name}${mechanism.isCalibrated() ? " ✓" : ""}`;
      button.addEventListener("click", () => this.selectMechanism(mechanism.id));
      list.append(button);
    }
    if (focusedId) {
      const focusedButton = list.querySelector(`[data-mechanism-id="${focusedId}"]`);
      if (focusedButton) focusedButton.focus();
    }
  }

  renderLevelList() {
    document.querySelectorAll(".level-list [data-level]").forEach((button) => {
      const level = Number(button.dataset.level);
      button.disabled = level > this.progress.unlocked;
      const score = this.progress.bestScores[String(level)];
      const lock = button.querySelector(".level-lock");
      if (score) {
        lock.textContent = `BEST ${score}`;
        lock.setAttribute("aria-label", `Best score ${score}`);
      } else {
        lock.textContent = "";
        lock.removeAttribute("aria-label");
      }
    });
  }

  updateMenuProgress() {
    const completed = Object.keys(this.progress.bestScores).length;
    document.querySelector("#menu-progress").textContent =
      completed ? `${completed} of ${LEVELS.length} chambers cleared · ${this.progress.unlocked} unlocked` : "Your forge is waiting.";
  }

  frame(time) {
    const dt = this.lastTime ? Math.min((time - this.lastTime) / 1000, 0.032) : 0;
    this.lastTime = time;
    this.update(dt);
    this.draw();
    requestAnimationFrame((nextTime) => this.frame(nextTime));
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    this.drawRoom(ctx);
    if (this.state === "menu") return;
    this.drawGoal(ctx);
    for (const segment of LEVELS[this.levelIndex].route) {
      if (segment.id) {
        const bridge = this.mechanisms.find((item) => item.id === segment.id);
        this.drawBridge(ctx, bridge);
      } else {
        this.drawRail(ctx, segment.from[0], segment.from[1], segment.to[0], segment.to[1], false);
      }
    }
    this.drawMechanisms(ctx);
    if (this.marble) this.marble.draw(ctx);
  }

  drawRoom(ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    gradient.addColorStop(0, "#28211d");
    gradient.addColorStop(0.58, "#211b17");
    gradient.addColorStop(1, "#171412");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.strokeStyle = "rgba(215, 173, 104, 0.075)";
    ctx.lineWidth = 1;
    for (let y = 42; y < 300; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WIDTH, y);
      ctx.stroke();
    }
    for (let y = 23; y < 300; y += 76) {
      for (let x = (y % 76 ? 0 : 32); x < WIDTH; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 38);
        ctx.stroke();
      }
    }
    const glow = ctx.createRadialGradient(490, 255, 30, 490, 255, 490);
    glow.addColorStop(0, "rgba(174, 93, 48, 0.12)");
    glow.addColorStop(1, "rgba(174, 93, 48, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.fillStyle = "#342920";
    ctx.fillRect(0, 0, 16, HEIGHT);
    ctx.fillRect(WIDTH - 16, 0, 16, HEIGHT);
    ctx.fillStyle = "rgba(215, 173, 104, 0.15)";
    ctx.fillRect(16, 0, 2, HEIGHT);
    ctx.fillRect(WIDTH - 18, 0, 2, HEIGHT);
    ctx.fillStyle = "#3b2b20";
    ctx.fillRect(16, HEIGHT - 23, WIDTH - 32, 23);
    ctx.fillStyle = "rgba(215, 173, 104, 0.28)";
    ctx.fillRect(16, HEIGHT - 24, WIDTH - 32, 1);

    ctx.globalAlpha = 0.65;
    for (let i = 0; i < 22; i += 1) {
      const x = (i * 83 + 27) % WIDTH;
      const y = 310 + (i * 47) % 205;
      ctx.fillStyle = i % 3 === 0 ? "#bd8053" : "#7f5a3d";
      ctx.beginPath();
      ctx.arc(x, y, (i % 3) + 1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = "rgba(234, 217, 197, 0.35)";
    ctx.font = "11px Segoe UI, sans-serif";
    ctx.letterSpacing = "2px";
    ctx.fillText("THE FOUNDRY", 30, 30);
  }

  drawRail(ctx, x1, y1, x2, y2, selected) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1 + 6);
    ctx.lineTo(x2, y2 + 6);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.42)";
    ctx.lineWidth = 18;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = selected ? "#e4b46e" : "#79583b";
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1 - 2);
    ctx.lineTo(x2, y2 - 2);
    ctx.strokeStyle = selected ? "#ffe0a2" : "#bd8053";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = "#d7ad68";
    for (const [x, y] of [[x1, y1], [x2, y2]]) {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#715038";
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d7ad68";
    }
    ctx.restore();
  }

  drawBridge(ctx, bridge) {
    const selected = this.selectedId === bridge.id;
    const [from, to] = bridge.endpoints();
    this.drawRail(ctx, from[0], from[1], to[0], to[1], selected);
    ctx.save();
    ctx.translate(bridge.x, bridge.y);
    ctx.rotate(bridge.angle);
    ctx.fillStyle = selected ? "#f0c77e" : "#bd8053";
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    this.drawSelectionTag(ctx, bridge.x, bridge.y - 24, bridge.name.replace("Bridge ", "B"));
  }

  drawSelectionTag(ctx, x, y, text) {
    ctx.save();
    ctx.font = "bold 9px Segoe UI, sans-serif";
    const width = ctx.measureText(text).width + 13;
    ctx.fillStyle = this.selectedId === text ? "rgba(215,173,104,0.3)" : "rgba(17,14,12,0.78)";
    ctx.fillStyle = "rgba(17,14,12,0.78)";
    ctx.beginPath();
    ctx.roundRect(x - width / 2, y - 9, width, 18, 3);
    ctx.fill();
    ctx.strokeStyle = "rgba(215,173,104,0.4)";
    ctx.stroke();
    ctx.fillStyle = "#e3c28d";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  drawGoal(ctx) {
    const last = LEVELS[this.levelIndex].route[LEVELS[this.levelIndex].route.length - 1].to;
    const x = last[0] - 16;
    const y = last[1] - 35;
    ctx.save();
    ctx.strokeStyle = "rgba(142, 164, 120, 0.75)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(142, 164, 120, 0.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, 27, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#adc096";
    ctx.font = "bold 9px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("HOME", x, y + 3);
    ctx.restore();
  }

  drawMechanisms(ctx) {
    for (const mechanism of this.mechanisms) {
      if (mechanism.type === "gear") this.drawGearPair(ctx, mechanism);
    }
  }

  drawGearPair(ctx, mechanism) {
    const selected = this.selectedId === mechanism.id;
    const calibrated = mechanism.isCalibrated();
    const radius = 23;
    const gap = 22;
    for (let index = 0; index < 2; index += 1) {
      const x = mechanism.x + (index === 0 ? -gap : gap);
      const phase = index === 0 ? mechanism.angle : -mechanism.angle;
      this.drawGear(ctx, x, mechanism.y, radius, phase, selected, calibrated);
    }
    ctx.save();
    ctx.fillStyle = selected ? "#f1cc86" : "#c6975e";
    ctx.font = "bold 9px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(mechanism.name.toUpperCase(), mechanism.x, mechanism.y + 42);
    if (selected) {
      ctx.strokeStyle = "rgba(215, 173, 104, 0.55)";
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.arc(mechanism.x, mechanism.y, 54, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawGear(ctx, x, y, radius, phase, selected, calibrated) {
    const teeth = 12;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(phase);
    ctx.shadowColor = selected ? "rgba(215, 173, 104, 0.34)" : "transparent";
    ctx.shadowBlur = selected ? 13 : 0;
    ctx.beginPath();
    for (let point = 0; point < teeth * 4; point += 1) {
      const angle = point / (teeth * 4) * Math.PI * 2;
      const radiusAtPoint = point % 4 === 0 || point % 4 === 1 ? radius : radius - 5;
      const px = Math.cos(angle) * radiusAtPoint;
      const py = Math.sin(angle) * radiusAtPoint;
      if (point === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = calibrated ? "#72815f" : "#90623f";
    ctx.fill();
    ctx.strokeStyle = selected ? "#e3bd78" : "#c18a57";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = "#2a211b";
    ctx.fill();
    ctx.strokeStyle = "rgba(215, 173, 104, 0.55)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(radius * 0.43, 0);
    ctx.strokeStyle = calibrated ? "#c4d2a7" : "#e7c386";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#d5b477";
    ctx.fill();
    ctx.restore();
  }
}

if (!(document.querySelector("#game-canvas") instanceof HTMLCanvasElement)) {
  document.querySelector("#game-status").textContent = "Canvas is unavailable in this browser.";
} else {
  new Game();
}
