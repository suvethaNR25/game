"use strict";

const canvas = document.getElementById("game-canvas");
canvas.width = 960;
canvas.height = 540;
const context = canvas.getContext("2d");
const screens = document.querySelectorAll(".screen");
const levelTitle = document.getElementById("level-title");
const mechanismList = document.getElementById("mechanism-list");
const gameStatus = document.getElementById("game-status");
const completionDialog = document.getElementById("completion-dialog");
const gameOverDialog = document.getElementById("game-over-dialog");
const victoryDialog = document.getElementById("victory-dialog");
const pauseDialog = document.getElementById("pause-dialog");

const LEVELS = [
  {
    name: "The First Forge",
    nodes: [
      { id: "start", x: 100, y: 390, label: "START" },
      { id: "anvil", x: 420, y: 300, label: "ANVIL" },
      { id: "exit", x: 820, y: 210, label: "EXIT" }
    ],
    bridges: [
      { id: "b1", from: "start", to: "anvil", start: -10 },
      { id: "b2", from: "anvil", to: "exit", start: 10 }
    ],
    gears: [{ id: "g1", x: 620, y: 355, gears: 2, start: 10, ratios: [1, -1] }],
    routes: [["b1", "b2"]],
    marbles: 1
  },
  {
    name: "Coupled Gear Chamber",
    nodes: [
      { id: "start", x: 90, y: 410, label: "START" },
      { id: "a", x: 310, y: 300, label: "NODE I" },
      { id: "b", x: 590, y: 385, label: "NODE II" },
      { id: "exit", x: 860, y: 205, label: "EXIT" }
    ],
    bridges: [
      { id: "b1", from: "start", to: "a", start: 10 },
      { id: "b2", from: "a", to: "b", start: -10 },
      { id: "b3", from: "b", to: "exit", start: 15 },
      { id: "b4", from: "a", to: "exit", start: -5 }
    ],
    gears: [
      { id: "g1", x: 445, y: 205, gears: 2, start: -15, ratios: [1, -1] }
    ],
    routes: [["b1", "b2", "b3"], ["b1", "b4"]],
    marbles: 2
  },
  {
    name: "The Cinder Maze",
    nodes: [
      { id: "start", x: 86, y: 420, label: "START" },
      { id: "a", x: 275, y: 350, label: "NODE I" },
      { id: "b", x: 480, y: 225, label: "NODE II" },
      { id: "c", x: 700, y: 365, label: "NODE III" },
      { id: "exit", x: 885, y: 190, label: "EXIT" }
    ],
    bridges: [
      { id: "b1", from: "start", to: "a", start: 10 },
      { id: "b2", from: "a", to: "b", start: -15 },
      { id: "b3", from: "b", to: "c", start: 10 },
      { id: "b4", from: "c", to: "exit", start: -10 },
      { id: "b5", from: "a", to: "c", start: 15 },
      { id: "b6", from: "b", to: "exit", start: -5 }
    ],
    gears: [
      { id: "g1", x: 365, y: 175, gears: 3, start: 15, ratios: [1, -0.75, 0.5] },
      { id: "g2", x: 600, y: 245, gears: 2, start: -10, ratios: [1, -1] }
    ],
    routes: [["b1", "b2", "b3", "b4"], ["b1", "b5", "b4"], ["b1", "b2", "b6"]],
    marbles: 3,
    draft: { cycle: 7.5, warning: 1.7, duration: 2.2, exposed: ["b2", "b3", "b5", "b6"] }
  },
  {
    name: "The Ironworks Challenge",
    nodes: [
      { id: "start", x: 75, y: 425, label: "START" },
      { id: "a", x: 255, y: 355, label: "NODE I" },
      { id: "b", x: 435, y: 205, label: "NODE II" },
      { id: "c", x: 625, y: 365, label: "NODE III" },
      { id: "d", x: 790, y: 230, label: "NODE IV" },
      { id: "exit", x: 910, y: 405, label: "EXIT" }
    ],
    bridges: [
      { id: "b1", from: "start", to: "a", start: -10 },
      { id: "b2", from: "a", to: "b", start: 15 },
      { id: "b3", from: "b", to: "c", start: -10 },
      { id: "b4", from: "c", to: "d", start: 10 },
      { id: "b5", from: "d", to: "exit", start: -15 },
      { id: "b6", from: "a", to: "c", start: 10 },
      { id: "b7", from: "b", to: "d", start: -15 },
      { id: "b8", from: "c", to: "exit", start: 15 }
    ],
    gears: [
      { id: "g1", x: 340, y: 245, gears: 3, start: -15, ratios: [1, -0.75, 0.5] },
      { id: "g2", x: 535, y: 275, gears: 2, start: 10, ratios: [1, -1] },
      { id: "g3", x: 770, y: 390, gears: 3, start: 15, ratios: [1, -0.75, 0.5] }
    ],
    rotatingBridgeIds: ["b3", "b5"],
    routes: [
      ["b1", "b2", "b3", "b4", "b5"],
      ["b1", "b6", "b8"],
      ["b1", "b2", "b7", "b5"]
    ],
    marbles: 3,
    obstacles: [
      { edge: "b3", period: 5.8, duration: 1.7, offset: 0.5 },
      { edge: "b5", period: 6.6, duration: 1.8, offset: 2.1 }
    ],
    draft: { cycle: 6.4, warning: 1.2, duration: 2.4, exposed: ["b2", "b3", "b4", "b7"] }
  },
  {
    name: "The Master Blacksmith",
    nodes: [
      { id: "start", x: 70, y: 420, label: "START" },
      { id: "a", x: 245, y: 355, label: "NODE I" },
      { id: "b", x: 420, y: 205, label: "NODE II" },
      { id: "c", x: 590, y: 365, label: "NODE III" },
      { id: "d", x: 760, y: 220, label: "NODE IV" },
      { id: "exit", x: 900, y: 405, label: "EXIT" }
    ],
    bridges: [
      { id: "b1", from: "start", to: "a", start: 15 },
      { id: "b2", from: "a", to: "b", start: -10 },
      { id: "b3", from: "b", to: "c", start: 15 },
      { id: "b4", from: "c", to: "d", start: -15 },
      { id: "b5", from: "d", to: "exit", start: 10 },
      { id: "b6", from: "a", to: "c", start: -15 },
      { id: "b7", from: "b", to: "d", start: 10 },
      { id: "b8", from: "c", to: "exit", start: -10 }
    ],
    gears: [
      { id: "g1", x: 320, y: 250, gears: 3, start: 15, ratios: [1, -0.75, 0.5] },
      { id: "g2", x: 505, y: 280, gears: 3, start: -15, ratios: [1, -0.75, 0.5] },
      { id: "g3", x: 745, y: 390, gears: 2, start: 10, ratios: [1, -1] }
    ],
    rotatingBridgeIds: ["b3", "b5"],
    routes: [
      ["b1", "b2", "b3", "b4", "b5"],
      ["b1", "b6", "b8"],
      ["b1", "b2", "b7", "b5"]
    ],
    marbles: 3,
    obstacles: [
      { edge: "b3", period: 5.4, duration: 1.8, offset: 0.4 },
      { edge: "b5", period: 6.1, duration: 1.9, offset: 2.0 }
    ],
    draft: { cycle: 6, warning: 1.1, duration: 2.5, exposed: ["b2", "b3", "b4", "b7"] }
  }
];

const COLORS = ["#f1bd62", "#87c8d0", "#d99acb"];
const NODE_RADIUS = 29;
const TOLERANCE = 0.5;
const SAVE_KEY = "blacksmith-bellows-progress";
let progress = loadProgress();
let activeLevel = null;
let levelIndex = 0;
let selectedId = null;
let elapsed = 0;
let phase = "calibration";
let paused = false;
let previousFrame = 0;
let pointerDrag = null;
let animationFrame = 0;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
    return {
      unlocked: Math.max(1, Math.min(LEVELS.length, Number(saved.unlocked) || 1)),
      best: saved.best && typeof saved.best === "object" ? saved.best : {}
    };
  } catch (error) {
    console.warn("Could not read saved forge progress.", error);
    return { unlocked: 1, best: {} };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn("Could not save forge progress.", error);
    gameStatus.textContent = "Progress could not be saved in this browser.";
  }
}

function makeLevel(index) {
  const definition = LEVELS[index];
  const bridges = definition.bridges.map((bridge) => ({
    ...bridge,
    type: "bridge",
    target: 0,
    angle: bridge.start,
    name: `Bridge ${bridge.id.slice(1)}`
  }));
  const gears = definition.gears.map((gear, gearIndex) => ({
    ...gear,
    type: "gear",
    target: 0,
    angle: gear.start,
    name: `Gear train ${gearIndex + 1}`
  }));
  const routes = definition.routes.slice(0, definition.marbles).map((edgeIds, index) => ({
    edges: edgeIds.slice(),
    color: COLORS[index % COLORS.length],
    progress: 0,
    edgeIndex: 0,
    done: false,
    delay: index * 0.85
  }));
  return {
    ...definition,
    nodes: definition.nodes.map((node) => ({ ...node })),
    mechanisms: [...bridges, ...gears],
    marbles: routes
  };
}

function showScreen(id) {
  screens.forEach((screen) => { screen.hidden = screen.id !== id; });
  if (id === "main-menu") updateMenuProgress();
  if (id === "level-select") refreshLevelButtons();
  if (id !== "game-screen") {
    cancelAnimationFrame(animationFrame);
    pauseDialog.close();
    completionDialog.close();
    gameOverDialog.close();
    victoryDialog.close();
  }
}

function startLevel(index) {
  if (index < 0 || index >= progress.unlocked || index >= LEVELS.length) return;
  cancelAnimationFrame(animationFrame);
  levelIndex = index;
  activeLevel = makeLevel(index);
  levelTitle.textContent = activeLevel.name;
  selectedId = activeLevel.mechanisms[0].id;
  elapsed = 0;
  phase = "calibration";
  paused = false;
  previousFrame = 0;
  showScreen("game-screen");
  buildMechanismPicker();
  updateHud();
  draw();
  gameStatus.textContent = `${activeLevel.name} ready. Calibrate every bridge and gear train.`;
  document.getElementById("stage-caption").textContent = "Calibrate every mechanism before releasing the marbles.";
  requestAnimationFrame(loop);
}

function buildMechanismPicker() {
  mechanismList.replaceChildren();
  activeLevel.mechanisms.forEach((mechanism) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.mechanism = mechanism.id;
    button.textContent = mechanism.name;
    button.addEventListener("click", () => selectMechanism(mechanism.id));
    mechanismList.append(button);
  });
  updateMechanismPicker();
}

function getMechanism(id) {
  return activeLevel && activeLevel.mechanisms.find((mechanism) => mechanism.id === id);
}

function selectMechanism(id) {
  if (!getMechanism(id)) return;
  selectedId = id;
  updateMechanismPicker();
  updateHud();
}

function updateMechanismPicker() {
  if (!activeLevel) return;
  mechanismList.querySelectorAll("button").forEach((button) => {
    const mechanism = getMechanism(button.dataset.mechanism);
    button.classList.toggle("selected", mechanism.id === selectedId);
    button.classList.toggle("calibrated", isCalibrated(mechanism));
    button.setAttribute("aria-pressed", String(mechanism.id === selectedId));
  });
}

function isCalibrated(mechanism) {
  return Math.abs(mechanism.angle - mechanism.target) <= TOLERANCE;
}

function allCalibrated() {
  return activeLevel.mechanisms.every(isCalibrated);
}

function rotateSelected(amount) {
  if (!activeLevel || phase !== "calibration" || paused) return;
  const mechanism = getMechanism(selectedId);
  if (!mechanism) return;
  mechanism.angle = Math.max(-35, Math.min(35, mechanism.angle + amount));
  updateHud();
  draw();
}

function releaseMarbles() {
  if (!activeLevel || paused || phase !== "calibration") return;
  if (!allCalibrated()) {
    gameStatus.textContent = "Release locked: calibrate every bridge and synchronize every gear train.";
    document.getElementById("calibration-feedback").textContent = "Every bridge and gear train must be within ±0.5°.";
    return;
  }
  phase = "rolling";
  elapsed = 0;
  activeLevel.marbles.forEach((marble) => {
    marble.progress = 0;
    marble.edgeIndex = 0;
    marble.done = false;
  });
  document.getElementById("stage-caption").textContent = "All marbles are moving. Watch the drafts and moving gates.";
  gameStatus.textContent = "Marbles released. Guide every one to the exit.";
  updateHud();
}

function updateHud() {
  if (!activeLevel) return;
  const calibratedCount = activeLevel.mechanisms.filter(isCalibrated).length;
  const selected = getMechanism(selectedId);
  document.getElementById("phase-value").textContent = phase === "rolling" ? "In motion" : phase === "complete" ? "Complete" : "Calibration";
  document.getElementById("score-value").textContent = progress.best[levelIndex + 1] ? String(progress.best[levelIndex + 1]) : "—";
  document.getElementById("timer-value").textContent = formatTime(elapsed);
  document.getElementById("marble-status").textContent = phase === "rolling" || phase === "complete"
    ? `${activeLevel.marbles.filter((marble) => marble.done).length}/${activeLevel.marbles.length} home`
    : `${activeLevel.marbles.length} waiting`;
  document.getElementById("calibration-progress").textContent = `${Math.round(calibratedCount / activeLevel.mechanisms.length * 100)}%`;
  document.getElementById("gear-status").textContent = activeLevel.mechanisms.filter((item) => item.type === "gear").every(isCalibrated) ? "Synchronized" : "Needs tuning";
  document.getElementById("selected-mechanism-name").textContent = selected ? selected.name : "None";
  document.getElementById("micrometer-value").textContent = selected ? `${selected.angle >= 0 ? "+" : ""}${selected.angle.toFixed(1)}°` : "—";
  const feedback = document.getElementById("calibration-feedback");
  if (!selected) {
    feedback.textContent = "Select a mechanism to calibrate.";
    feedback.className = "calibration-feedback needs-adjustment";
  } else if (isCalibrated(selected)) {
    feedback.textContent = selected.type === "gear" ? "Gear train synchronized." : "Bridge calibrated.";
    feedback.className = "calibration-feedback calibrated";
  } else {
    feedback.textContent = `${Math.abs(selected.angle - selected.target).toFixed(1)}° from target — tolerance ±0.5°.`;
    feedback.className = "calibration-feedback needs-adjustment";
  }
  document.getElementById("release-button").disabled = phase !== "calibration" || !allCalibrated();
  updateMechanismPicker();
  updateDraftStatus();
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function updateDraftStatus() {
  const draftStatus = document.getElementById("draft-status");
  if (!activeLevel.draft || phase !== "rolling") {
    draftStatus.hidden = true;
    return;
  }
  const cycleTime = elapsed % activeLevel.draft.cycle;
  const activeAt = activeLevel.draft.cycle - activeLevel.draft.duration;
  if (cycleTime < activeLevel.draft.warning) {
    draftStatus.textContent = `Charcoal draft in ${Math.ceil(activeLevel.draft.warning - cycleTime)}s`;
    draftStatus.className = "draft-status warning";
  } else if (cycleTime >= activeAt) {
    draftStatus.textContent = "Charcoal draft active";
    draftStatus.className = "draft-status active";
  } else {
    draftStatus.textContent = "Drafts clear";
    draftStatus.className = "draft-status";
  }
  draftStatus.hidden = false;
}

function isDraftActive() {
  if (!activeLevel.draft) return false;
  const cycleTime = elapsed % activeLevel.draft.cycle;
  return cycleTime >= activeLevel.draft.cycle - activeLevel.draft.duration;
}

function isObstacleBlocking(obstacle) {
  const time = (elapsed + obstacle.offset) % obstacle.period;
  return time >= obstacle.period * 0.36 && time <= obstacle.period * 0.36 + obstacle.duration;
}

function updateMarbles(delta) {
  if (phase !== "rolling") return;
  const draftActive = isDraftActive();
  activeLevel.marbles.forEach((marble) => {
    if (marble.done || elapsed < marble.delay) return;
    const edgeId = marble.edges[marble.edgeIndex];
    const obstacle = (activeLevel.obstacles || []).find((item) => item.edge === edgeId && isObstacleBlocking(item));
    if (obstacle) return;
    if (draftActive && activeLevel.draft.exposed.includes(edgeId)) {
      marble.progress = Math.max(0.08, marble.progress - delta * 0.24);
      return;
    }
    marble.progress += delta / 1.65;
    if (marble.progress >= 1) {
      marble.progress = 0;
      marble.edgeIndex += 1;
      if (marble.edgeIndex >= marble.edges.length) {
        marble.done = true;
      }
    }
  });
  if (activeLevel.marbles.every((marble) => marble.done)) finishLevel();
}

function finishLevel() {
  if (phase !== "rolling") return;
  phase = "complete";
  document.getElementById("stage-caption").textContent = "Every marble reached the exit. Chamber complete.";
  const score = Math.max(100, Math.round(5000 - elapsed * 35));
  const key = String(levelIndex + 1);
  progress.best[key] = Math.max(score, Number(progress.best[key]) || 0);
  progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, levelIndex + 2));
  saveProgress();
  updateHud();
  if (levelIndex === LEVELS.length - 1) {
    victoryDialog.showModal();
  } else {
    document.getElementById("completion-summary").textContent = `All ${activeLevel.marbles.length} marbles reached the exit in ${formatTime(elapsed)}. Score: ${score}.`;
    completionDialog.showModal();
  }
}

function restartLevel() {
  if (activeLevel) startLevel(levelIndex);
}

function getNode(id) {
  return activeLevel.nodes.find((node) => node.id === id);
}

function getBridge(id) {
  return activeLevel.mechanisms.find((mechanism) => mechanism.id === id && mechanism.type === "bridge");
}

function routeEdge(edgeId) {
  const bridge = getBridge(edgeId);
  return { bridge, from: getNode(bridge.from), to: getNode(bridge.to) };
}

function loop(timestamp) {
  if (!activeLevel || document.getElementById("game-screen").hidden) return;
  const delta = previousFrame ? Math.min((timestamp - previousFrame) / 1000, 0.05) : 0;
  previousFrame = timestamp;
  if (!paused && !completionDialog.open && !gameOverDialog.open && !victoryDialog.open) {
    if (phase === "rolling") elapsed += delta;
    updateMarbles(delta);
    updateHud();
  }
  draw();
  animationFrame = requestAnimationFrame(loop);
}

function draw() {
  if (!activeLevel) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  const background = context.createLinearGradient(0, 0, 0, canvas.height);
  background.addColorStop(0, "#241b17");
  background.addColorStop(1, "#100e0d");
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  drawFoundry();
  drawBridges();
  drawNodes();
  drawGearTrains();
  drawObstacles();
  drawMarbles();
  drawDraftEffects();
}

function drawFoundry() {
  context.save();
  context.strokeStyle = "rgba(209, 157, 99, 0.09)";
  context.lineWidth = 1;
  for (let x = 35; x < canvas.width; x += 55) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, canvas.height);
    context.stroke();
  }
  for (let y = 28; y < canvas.height; y += 55) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(canvas.width, y);
    context.stroke();
  }
  context.fillStyle = "#4d3827";
  for (let x = 16; x < canvas.width; x += 70) {
    for (let y = 16; y < canvas.height; y += 70) {
      context.beginPath();
      context.arc(x, y, 2, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.restore();
}

function drawBridges() {
  activeLevel.bridges.forEach((bridge) => {
    const mechanism = getMechanism(bridge.id);
    const a = getNode(bridge.from);
    const b = getNode(bridge.to);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const baseAngle = Math.atan2(dy, dx);
    const angle = baseAngle + (mechanism.angle - mechanism.target) * Math.PI / 180;
    const length = Math.hypot(dx, dy) - NODE_RADIUS * 1.25;
    const middleX = (a.x + b.x) / 2;
    const middleY = (a.y + b.y) / 2;
    const x1 = middleX - Math.cos(angle) * length / 2;
    const y1 = middleY - Math.sin(angle) * length / 2;
    const x2 = middleX + Math.cos(angle) * length / 2;
    const y2 = middleY + Math.sin(angle) * length / 2;
    const calibrated = isCalibrated(mechanism);
    context.save();
    context.lineCap = "round";
    context.strokeStyle = mechanism.id === selectedId ? "#e4bd7d" : calibrated ? "#738f6b" : "#80593b";
    context.lineWidth = mechanism.id === selectedId ? 13 : 10;
    context.shadowBlur = mechanism.id === selectedId ? 16 : 7;
    context.shadowColor = calibrated ? "#8ec07b" : "#bf713a";
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
    context.shadowBlur = 0;
    context.strokeStyle = "#d6b98b";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
    if (activeLevel.rotatingBridgeIds && activeLevel.rotatingBridgeIds.includes(bridge.id)) {
      context.strokeStyle = "#c79450";
      context.lineWidth = 1;
      context.beginPath();
      context.arc(middleX, middleY, 20, baseAngle - 0.6, baseAngle + 0.6);
      context.stroke();
      context.fillStyle = "#f4d18c";
      context.beginPath();
      context.arc(middleX, middleY, 5, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  });
}

function drawNodes() {
  activeLevel.nodes.forEach((node) => {
    const isEndpoint = node.id === "start" || node.id === "exit";
    context.save();
    context.fillStyle = isEndpoint ? "#493321" : "#302722";
    context.strokeStyle = isEndpoint ? "#d29a53" : "#96714e";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(node.x, node.y, NODE_RADIUS, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = "#ead9c5";
    context.font = "bold 9px Georgia";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(node.label, node.x, node.y);
    context.restore();
  });
}

function drawGearTrains() {
  activeLevel.mechanisms.filter((item) => item.type === "gear").forEach((train) => {
    const spacing = train.gears === 3 ? 39 : 48;
    const startX = train.x - spacing * (train.gears - 1) / 2;
    train.ratios.forEach((ratio, index) => {
      const x = startX + index * spacing;
      const y = train.y;
      const radius = train.gears === 3 ? 19 : 23;
      const rotation = (train.angle - train.target) * ratio * Math.PI / 180;
      const selected = train.id === selectedId;
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.fillStyle = selected ? "#9a6337" : "#65452d";
      context.strokeStyle = isCalibrated(train) ? "#8eaa76" : "#c28b4d";
      context.lineWidth = selected ? 3 : 2;
      context.beginPath();
      for (let tooth = 0; tooth < 16; tooth += 1) {
        const angle = tooth * Math.PI / 8;
        const r = tooth % 2 === 0 ? radius : radius * 0.83;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (tooth === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
      context.fill();
      context.stroke();
      context.strokeStyle = "#d6b98b";
      context.lineWidth = 1;
      context.beginPath();
      context.arc(0, 0, radius * 0.48, 0, Math.PI * 2);
      context.moveTo(-radius * 0.38, 0);
      context.lineTo(radius * 0.38, 0);
      context.moveTo(0, -radius * 0.38);
      context.lineTo(0, radius * 0.38);
      context.stroke();
      context.restore();
    });
    context.save();
    context.fillStyle = "#c9a477";
    context.font = "10px Georgia";
    context.textAlign = "center";
    context.fillText(train.name, train.x, train.y + 38);
    context.restore();
  });
}

function drawObstacles() {
  (activeLevel.obstacles || []).forEach((obstacle) => {
    const { from, to } = routeEdge(obstacle.edge);
    const phasePosition = ((elapsed + obstacle.offset) % obstacle.period) / obstacle.period;
    const x = from.x + (to.x - from.x) * phasePosition;
    const y = from.y + (to.y - from.y) * phasePosition;
    const blocking = isObstacleBlocking(obstacle);
    context.save();
    context.translate(x, y);
    context.rotate(Math.atan2(to.y - from.y, to.x - from.x) + Math.PI / 2);
    context.fillStyle = blocking ? "#dc6b4c" : "#876343";
    context.strokeStyle = "#edc18a";
    context.lineWidth = 2;
    context.fillRect(-21, -5, 42, 10);
    context.strokeRect(-21, -5, 42, 10);
    context.restore();
  });
}

function getMarblePosition(marble) {
  const edgeId = marble.edges[Math.min(marble.edgeIndex, marble.edges.length - 1)];
  const { from, to } = routeEdge(edgeId);
  const reversed = marble.edgeIndex > 0 && activeLevel.bridges.find((edge) => edge.id === edgeId).to !== from.id;
  const start = reversed ? to : from;
  const end = reversed ? from : to;
  return {
    x: start.x + (end.x - start.x) * marble.progress,
    y: start.y + (end.y - start.y) * marble.progress - 13
  };
}

function drawMarbles() {
  activeLevel.marbles.forEach((marble, index) => {
    const start = getNode("start");
    const position = marble.done
      ? getNode("exit")
      : phase === "calibration"
        ? { x: start.x - 12 + index * 12, y: start.y - 12 }
        : getMarblePosition(marble);
    if (!marble.done && elapsed < marble.delay && phase === "rolling") return;
    context.save();
    context.fillStyle = marble.color;
    context.shadowBlur = 15;
    context.shadowColor = marble.color;
    context.beginPath();
    context.arc(position.x, position.y, 9, 0, Math.PI * 2);
    context.fill();
    context.restore();
    context.fillStyle = "rgba(255,255,255,.55)";
    context.beginPath();
    context.arc(position.x - 3, position.y - 3, 2.2, 0, Math.PI * 2);
    context.fill();
  });
}

function drawDraftEffects() {
  if (!activeLevel.draft || phase !== "rolling") return;
  const cycleTime = elapsed % activeLevel.draft.cycle;
  const warning = cycleTime < activeLevel.draft.warning;
  const active = isDraftActive();
  if (!warning && !active) return;
  const color = active ? "#ff8d4e" : "#e4c078";
  activeLevel.draft.exposed.forEach((edgeId, index) => {
    const { from, to } = routeEdge(edgeId);
    const x = (from.x + to.x) / 2;
    const y = (from.y + to.y) / 2;
    context.save();
    context.strokeStyle = color;
    context.fillStyle = color;
    context.globalAlpha = active ? 0.9 : 0.48 + Math.sin(elapsed * 8 + index) * 0.2;
    context.lineWidth = active ? 3 : 2;
    for (let arrow = 0; arrow < 3; arrow += 1) {
      const rise = (arrow - 1) * 13 + Math.sin(elapsed * 6 + arrow) * 3;
      context.beginPath();
      context.moveTo(x + (active ? 12 : -12), y + rise + 7);
      context.lineTo(x + (active ? -4 : 4), y + rise - 7);
      context.lineTo(x + (active ? 4 : -4), y + rise - 5);
      context.stroke();
    }
    context.restore();
  });
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height
  };
}

function hitMechanism(point) {
  let closest = null;
  let distance = 48;
  activeLevel.bridges.forEach((bridge) => {
    const a = getNode(bridge.from);
    const b = getNode(bridge.to);
    const d = Math.hypot((a.x + b.x) / 2 - point.x, (a.y + b.y) / 2 - point.y);
    if (d < distance) {
      closest = bridge.id;
      distance = d;
    }
  });
  activeLevel.mechanisms.filter((item) => item.type === "gear").forEach((train) => {
    const d = Math.hypot(train.x - point.x, train.y - point.y);
    if (d < distance) {
      closest = train.id;
      distance = d;
    }
  });
  return closest;
}

canvas.addEventListener("pointerdown", (event) => {
  if (!activeLevel || phase !== "calibration") return;
  const point = canvasPoint(event);
  const id = hitMechanism(point);
  if (!id) return;
  selectMechanism(id);
  pointerDrag = { x: point.x, id };
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", (event) => {
  if (!pointerDrag || phase !== "calibration") return;
  const point = canvasPoint(event);
  const delta = point.x - pointerDrag.x;
  if (Math.abs(delta) >= 3) {
    const mechanism = getMechanism(pointerDrag.id);
    mechanism.angle = Math.max(-35, Math.min(35, mechanism.angle + Math.trunc(delta / 3)));
    pointerDrag.x = point.x;
    updateHud();
  }
});

canvas.addEventListener("pointerup", () => { pointerDrag = null; });
canvas.addEventListener("pointercancel", () => { pointerDrag = null; });

document.getElementById("play-button").addEventListener("click", () => startLevel(0));
document.getElementById("level-select-button").addEventListener("click", () => {
  refreshLevelButtons();
  showScreen("level-select");
});
document.getElementById("instructions-button").addEventListener("click", () => showScreen("instructions-screen"));
document.getElementById("exit-button").addEventListener("click", () => showScreen("exit-screen"));
document.getElementById("back-to-menu").addEventListener("click", () => showScreen("main-menu"));
document.getElementById("back-from-instructions").addEventListener("click", () => showScreen("main-menu"));
document.getElementById("back-from-exit").addEventListener("click", () => showScreen("main-menu"));
document.getElementById("restart-button").addEventListener("click", restartLevel);
document.getElementById("pause-restart-button").addEventListener("click", () => {
  pauseDialog.close();
  restartLevel();
});
document.getElementById("retry-button").addEventListener("click", () => {
  gameOverDialog.close();
  restartLevel();
});
document.getElementById("pause-button").addEventListener("click", () => {
  if (phase === "complete") return;
  paused = true;
  pauseDialog.showModal();
});
document.getElementById("resume-button").addEventListener("click", () => {
  paused = false;
  previousFrame = 0;
  pauseDialog.close();
});
document.getElementById("release-button").addEventListener("click", releaseMarbles);
document.getElementById("next-level-button").addEventListener("click", () => {
  completionDialog.close();
  startLevel(levelIndex + 1);
});
document.getElementById("completion-menu-button").addEventListener("click", () => showScreen("main-menu"));
document.getElementById("victory-menu-button").addEventListener("click", () => showScreen("main-menu"));
document.querySelectorAll(".level-list [data-level]").forEach((button) => {
  button.addEventListener("click", () => startLevel(Number(button.dataset.level) - 1));
});
document.querySelectorAll("[data-action]").forEach((button) => {
  const action = button.dataset.action;
  if (action === "micrometer-clockwise") button.addEventListener("click", () => rotateSelected(1));
  if (action === "micrometer-counterclockwise") button.addEventListener("click", () => rotateSelected(-1));
  if (action === "rotate-clockwise") button.addEventListener("click", () => rotateSelected(5));
  if (action === "rotate-counterclockwise") button.addEventListener("click", () => rotateSelected(-5));
});

function refreshLevelButtons() {
  document.querySelectorAll(".level-list [data-level]").forEach((button) => {
    const number = Number(button.dataset.level);
    const locked = number > progress.unlocked || number > LEVELS.length;
    button.disabled = locked;
    button.classList.toggle("locked", locked);
    button.querySelector(".level-lock").textContent = locked ? "LOCKED" : progress.best[number] ? `BEST ${progress.best[number]}` : "OPEN";
  });
}

function updateMenuProgress() {
  const completed = Math.max(0, progress.unlocked - 1);
  document.getElementById("menu-progress").textContent = completed
    ? `${completed} of ${LEVELS.length} chambers forged.`
    : "Your forge is waiting.";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && pauseDialog.open) {
    paused = false;
    previousFrame = 0;
    pauseDialog.close();
    return;
  }
  if (event.key === "Escape" && !document.getElementById("game-screen").hidden && !completionDialog.open && !victoryDialog.open) {
    paused = true;
    pauseDialog.showModal();
    return;
  }
  if (document.getElementById("game-screen").hidden || pauseDialog.open || completionDialog.open || victoryDialog.open) return;
  if (event.key.toLowerCase() === "a" || event.key === "ArrowLeft") {
    event.preventDefault();
    rotateSelected(-5);
  } else if (event.key.toLowerCase() === "d" || event.key === "ArrowRight") {
    event.preventDefault();
    rotateSelected(5);
  } else if (event.code === "Space") {
    event.preventDefault();
    releaseMarbles();
  } else if (event.key.toLowerCase() === "r") {
    restartLevel();
  }
});

refreshLevelButtons();
updateMenuProgress();
draw();
