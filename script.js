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
    objective: "Calibrate both bridges and the coupled gear train, then guide the marble to the exit.",
    timeLimit: 45,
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
    objective: "Synchronize the gear train and guide both marbles through separate routes.",
    timeLimit: 50,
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
    objective: "Calibrate six narrow bridges and two gear trains; guide all three marbles through the draft-filled maze.",
    timeLimit: 60,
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
    objective: "Synchronize three gear systems and rotating bridges; time three routes past moving gates and drafts.",
    timeLimit: 65,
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
    objective: "Calibrate five linked gear systems and eleven bridges, then guide four marbles through five puzzle nodes.",
    timeLimit: 75,
    nodes: [
      { id: "start", x: 62, y: 438, label: "START" },
      { id: "a", x: 205, y: 350, label: "NODE I" },
      { id: "b", x: 355, y: 205, label: "NODE II" },
      { id: "c", x: 500, y: 375, label: "NODE III" },
      { id: "d", x: 650, y: 205, label: "NODE IV" },
      { id: "e", x: 790, y: 355, label: "NODE V" },
      { id: "exit", x: 910, y: 175, label: "EXIT" }
    ],
    bridges: [
      { id: "b1", from: "start", to: "a", start: -15 },
      { id: "b2", from: "a", to: "b", start: 10 },
      { id: "b3", from: "b", to: "c", start: -20 },
      { id: "b4", from: "c", to: "d", start: 15 },
      { id: "b5", from: "d", to: "e", start: -10 },
      { id: "b6", from: "e", to: "exit", start: 20 },
      { id: "b7", from: "a", to: "c", start: -15 },
      { id: "b8", from: "b", to: "d", start: 10 },
      { id: "b9", from: "c", to: "e", start: -20 },
      { id: "b10", from: "b", to: "exit", start: 15 },
      { id: "b11", from: "d", to: "exit", start: -10 }
    ],
    gears: [
      { id: "g1", x: 280, y: 240, gears: 3, start: 15, ratios: [1, -0.75, 0.5] },
      { id: "g2", x: 430, y: 285, gears: 3, start: -15, ratios: [1, -0.75, 0.5] },
      { id: "g3", x: 585, y: 250, gears: 3, start: 10, ratios: [1, -0.75, 0.5] },
      { id: "g4", x: 760, y: 435, gears: 2, start: -10, ratios: [1, -1] }
    ],
    masterMechanism: { id: "master", x: 490, y: 92, gears: 3, start: 20, ratios: [1, -0.75, 0.5] },
    rotatingBridgeIds: ["b3", "b5", "b8", "b11"],
    routes: [
      ["b1", "b2", "b3", "b4", "b5", "b6"],
      ["b1", "b7", "b9", "b6"],
      ["b1", "b2", "b8", "b11"],
      ["b1", "b7", "b4", "b11"]
    ],
    marbles: 4,
    obstacles: [
      { edge: "b3", period: 7, duration: 1.8, offset: 0.4 },
      { edge: "b6", period: 7.8, duration: 1.9, offset: 2.0 },
      { edge: "b10", period: 6.6, duration: 1.7, offset: 1.2 }
    ],
    tolerance: 0.25,
    draft: { cycle: 5.8, warning: 1.4, duration: 2.4, exposed: ["b2", "b3", "b4", "b5", "b7", "b8", "b9", "b10"] }
  }

];

const COLORS = ["#f1bd62", "#87c8d0", "#d99acb", "#9fd08a"];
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
let animationTime = 0;
let audioContext = null;
let masterAudioGain = null;
let musicGain = null;
let musicTimer = null;
let musicStep = 0;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
    const unlocked = Math.max(1, Math.min(LEVELS.length, Number(saved.unlocked) || 1));
    return {
      unlocked,
      completed: Array.isArray(saved.completed)
        ? [...new Set(saved.completed.filter((number) => Number.isInteger(number) && number >= 1 && number <= LEVELS.length))]
        : Array.from({ length: unlocked - 1 }, (_, index) => index + 1),
      best: saved.best && typeof saved.best === "object" ? saved.best : {},
      muted: saved.muted === true
    };
  } catch (error) {
    console.warn("Could not read saved forge progress.", error);
    return { unlocked: 1, completed: [], best: {}, muted: false };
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
    visualAngle: gear.start,
    name: `Gear train ${gearIndex + 1}`
  }));
  if (definition.masterMechanism) {
    gears.push({
      ...definition.masterMechanism,
      type: "gear",
      target: 0,
      angle: definition.masterMechanism.start,
      visualAngle: definition.masterMechanism.start,
      master: true,
      name: "Final master mechanism"
    });
  }
  bridges.forEach((bridge) => { bridge.visualAngle = bridge.start; });
  const routes = definition.routes.slice(0, definition.marbles).map((edgeIds, index) => ({
    edges: edgeIds.slice(),
    color: COLORS[index % COLORS.length],
    progress: 0,
    velocity: 0,
    spin: 0,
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
  document.getElementById("level-objective").textContent = activeLevel.objective;
  showScreen("game-screen");
  buildMechanismPicker();
  updateHud();
  draw();
  gameStatus.textContent = `${activeLevel.name} ready. Calibrate every bridge and gear train.`;
  document.getElementById("stage-caption").textContent = "Calibrate every mechanism before releasing the marbles.";
  updateAudioButton();
  startMusic();
  animationFrame = requestAnimationFrame(loop);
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
  return Math.abs(mechanism.angle - mechanism.target) <= (activeLevel.tolerance || TOLERANCE);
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
  playSound("turn");
}

function releaseMarbles() {
  if (!activeLevel || paused || phase !== "calibration") return;
  if (!allCalibrated()) {
    gameStatus.textContent = "Release locked: calibrate every bridge and synchronize every gear train.";
    document.getElementById("calibration-feedback").textContent = `Every system must be within ±${activeLevel.tolerance || TOLERANCE}° before release.`;
    return;
  }
  phase = "rolling";
  elapsed = 0;
  activeLevel.marbles.forEach((marble) => {
    marble.progress = 0;
    marble.velocity = 0.4;
    marble.edgeIndex = 0;
    marble.done = false;
    marble.blockedBy = null;
  });
  document.getElementById("stage-caption").textContent = "All marbles are moving. Watch the drafts and moving gates.";
  gameStatus.textContent = "Marbles released. Guide every one to the exit.";
  playSound("release");
  updateHud();
}

function updateHud() {
  if (!activeLevel) return;
  const calibratedCount = activeLevel.mechanisms.filter(isCalibrated).length;
  const selected = getMechanism(selectedId);
  document.getElementById("phase-value").textContent = phase === "rolling" ? "In motion" : phase === "complete" ? "Complete" : phase === "failed" ? "Timed out" : "Calibration";
  document.getElementById("score-value").textContent = String(Math.max(0, Math.round(5000 - elapsed * 35)));
  document.getElementById("timer-value").textContent = formatTime(Math.max(0, activeLevel.timeLimit - elapsed));
  document.getElementById("marble-status").textContent = phase === "rolling" || phase === "complete" || phase === "failed"
    ? `${activeLevel.marbles.filter((marble) => marble.done).length}/${activeLevel.marbles.length} home`
    : `${activeLevel.marbles.length} waiting`;
  document.getElementById("calibration-progress").textContent = `${Math.round(calibratedCount / activeLevel.mechanisms.length * 100)}%`;
  const gearSystems = activeLevel.mechanisms.filter((item) => item.type === "gear");
  const syncedSystems = gearSystems.filter(isCalibrated).length;
  document.getElementById("gear-status").textContent = syncedSystems === gearSystems.length ? "Synchronized" : `${syncedSystems}/${gearSystems.length} synced`;
  document.querySelector(".micrometer-zero").textContent = `±${(activeLevel.tolerance || TOLERANCE).toFixed(2).replace(/0+$/, "").replace(/\.$/, "")}° tolerance`;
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
    feedback.textContent = `${Math.abs(selected.angle - selected.target).toFixed(1)}° from target — tolerance ±${activeLevel.tolerance || TOLERANCE}°.`;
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

function getAudioContext() {
  if (!audioContext) {
    const AudioConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioConstructor) {
      gameStatus.textContent = "This browser does not support forge audio.";
      return null;
    }
    audioContext = new AudioConstructor();
    masterAudioGain = audioContext.createGain();
    masterAudioGain.gain.value = progress.muted ? 0 : 0.55;
    masterAudioGain.connect(audioContext.destination);
  }
  if (audioContext.state === "suspended") {
    audioContext.resume().catch((error) => {
      console.warn("Could not resume forge audio.", error);
    });
  }
  return audioContext;
}

function startMusic() {
  const audio = getAudioContext();
  if (!audio || musicTimer) return;
  musicGain = audio.createGain();
  musicGain.gain.value = 0.12;
  musicGain.connect(masterAudioGain);
  const drone = audio.createOscillator();
  const droneGain = audio.createGain();
  drone.type = "sine";
  drone.frequency.value = 55;
  droneGain.gain.value = 0.18;
  drone.connect(droneGain);
  droneGain.connect(musicGain);
  drone.start();
  const notes = [110, 164.81, 196, 146.83, 130.81, 174.61, 220, 164.81];
  musicTimer = window.setInterval(() => {
    if (!audioContext || !musicGain) return;
    const oscillator = audioContext.createOscillator();
    const noteGain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(notes[musicStep % notes.length], now);
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.13, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
    oscillator.connect(noteGain);
    noteGain.connect(musicGain);
    oscillator.start(now);
    oscillator.stop(now + 0.74);
    musicStep += 1;
  }, 780);
}

function playSound(kind) {
  if (progress.muted) return;
  const audio = getAudioContext();
  if (!audio) return;
  const sounds = {
    turn: { frequency: 420, end: 620, duration: 0.07, wave: "square" },
    release: { frequency: 180, end: 440, duration: 0.28, wave: "triangle" },
    impact: { frequency: 130, end: 70, duration: 0.12, wave: "sawtooth" },
    complete: { frequency: 440, end: 880, duration: 0.48, wave: "triangle" },
    fail: { frequency: 220, end: 82, duration: 0.5, wave: "sawtooth" }
  };
  const sound = sounds[kind];
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;
  oscillator.type = sound.wave;
  oscillator.frequency.setValueAtTime(sound.frequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(sound.end, now + sound.duration);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.14, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + sound.duration);
  oscillator.connect(gain);
  gain.connect(masterAudioGain);
  oscillator.start(now);
  oscillator.stop(now + sound.duration);
}

function updateAudioButton() {
  const button = document.getElementById("audio-button");
  button.textContent = progress.muted ? "Sound: Off" : "Sound: On";
  button.setAttribute("aria-pressed", String(progress.muted));
  button.setAttribute("aria-label", progress.muted ? "Turn music and sound effects on" : "Mute music and sound effects");
  if (masterAudioGain && audioContext) {
    masterAudioGain.gain.setTargetAtTime(progress.muted ? 0 : 0.55, audioContext.currentTime, 0.04);
  }
}

function toggleAudio() {
  progress.muted = !progress.muted;
  saveProgress();
  updateAudioButton();
  if (!progress.muted) {
    startMusic();
    playSound("turn");
  }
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
  if (elapsed >= activeLevel.timeLimit) {
    failLevel(`The ${formatTime(activeLevel.timeLimit)} time limit expired. Calibrate and release again.`);
    return;
  }
  const draftActive = isDraftActive();
  activeLevel.marbles.forEach((marble) => {
    if (marble.done || elapsed < marble.delay) return;
    const edgeId = marble.edges[marble.edgeIndex];
    const obstacle = (activeLevel.obstacles || []).find((item) => item.edge === edgeId && isObstacleBlocking(item));
    if (obstacle) {
      if (marble.blockedBy !== edgeId) playSound("impact");
      marble.blockedBy = edgeId;
      marble.velocity = 0;
      return;
    }
    marble.blockedBy = null;
    const { from, to } = routeEdge(edgeId);
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    const downhill = (to.y - from.y) / length;
    const inDraft = draftActive && activeLevel.draft.exposed.includes(edgeId);
    const substeps = Math.max(1, Math.ceil(delta / 0.01));
    const step = delta / substeps;
    for (let index = 0; index < substeps; index += 1) {
      const gravity = 0.95 + downhill * 0.25;
      const acceleration = inDraft && marble.progress > 0 ? gravity - 1.7 : gravity;
      marble.velocity = Math.max(-0.9, Math.min(0.9, marble.velocity + acceleration * step));
      marble.velocity *= Math.max(0, 1 - step * 0.16);
      const nextProgress = marble.progress + marble.velocity * step;
      if (nextProgress < 0) {
        marble.progress = 0;
        marble.velocity = 0;
      } else if (nextProgress >= 1) {
        marble.progress = 0;
        marble.edgeIndex += 1;
        marble.velocity *= 0.45;
        if (marble.edgeIndex >= marble.edges.length) marble.done = true;
        break;
      } else {
        marble.progress = nextProgress;
      }
      marble.spin += marble.velocity * step * 9;
    }
  });
  if (activeLevel.marbles.every((marble) => marble.done)) finishLevel();
}

function updateVisuals(delta) {
  activeLevel.mechanisms.forEach((mechanism) => {
    const difference = mechanism.angle - mechanism.visualAngle;
    mechanism.visualAngle += difference * Math.min(1, delta * 12);
    if (Math.abs(difference) < 0.03) mechanism.visualAngle = mechanism.angle;
  });
}

function failLevel(message) {
  if (phase !== "rolling") return;
  phase = "failed";
  paused = true;
  document.getElementById("game-over-summary").textContent = message;
  document.getElementById("stage-caption").textContent = "The run has ended. Restart to try another calibration.";
  gameStatus.textContent = message;
  playSound("fail");
  updateHud();
  gameOverDialog.showModal();
}

function finishLevel() {
  if (phase !== "rolling") return;
  phase = "complete";
  document.getElementById("stage-caption").textContent = "Every marble reached the exit. Chamber complete.";
  const score = Math.max(0, Math.round(5000 - elapsed * 35));
  const key = String(levelIndex + 1);
  if (!progress.completed.includes(levelIndex + 1)) progress.completed.push(levelIndex + 1);
  progress.best[key] = Math.max(score, Number(progress.best[key]) || 0);
  progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, levelIndex + 2));
  gameStatus.textContent = `All ${activeLevel.marbles.length} marbles reached the exit. Chamber complete.`;
  saveProgress();
  updateHud();
  refreshLevelButtons();
  updateMenuProgress();
  playSound("complete");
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
  if (paused || pauseDialog.open || completionDialog.open || gameOverDialog.open || victoryDialog.open) {
    draw();
    return;
  }
  const delta = previousFrame ? Math.min((timestamp - previousFrame) / 1000, 0.05) : 0;
  previousFrame = timestamp;
  animationTime += delta;
  if (phase === "rolling") elapsed += delta;
  updateVisuals(delta);
  updateMarbles(delta);
  updateHud();
  draw();
  if (paused || completionDialog.open || gameOverDialog.open || victoryDialog.open) return;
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
  const hearths = [{ x: 34, y: 505 }, { x: 926, y: 35 }];
  hearths.forEach((hearth, index) => {
    const flicker = 0.82 + Math.sin(animationTime * 8 + index * 2) * 0.12;
    const glow = context.createRadialGradient(hearth.x, hearth.y, 4, hearth.x, hearth.y, 118);
    glow.addColorStop(0, `rgba(234, 103, 39, ${0.22 * flicker})`);
    glow.addColorStop(1, "rgba(234, 103, 39, 0)");
    context.fillStyle = glow;
    context.fillRect(hearth.x - 120, hearth.y - 120, 240, 240);
    context.fillStyle = "#39291f";
    context.strokeStyle = "#8b5d37";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(hearth.x, hearth.y, 22, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.fillStyle = `rgba(255, ${Math.round(115 + flicker * 45)}, 45, 0.88)`;
    context.beginPath();
    context.moveTo(hearth.x - 11, hearth.y + 8);
    context.quadraticCurveTo(hearth.x - 17, hearth.y - 10 - flicker * 7, hearth.x, hearth.y - 14);
    context.quadraticCurveTo(hearth.x + 14, hearth.y - 3, hearth.x + 11, hearth.y + 8);
    context.fill();
    for (let puff = 0; puff < 4; puff += 1) {
      const rise = (animationTime * 16 + puff * 22) % 100;
      const drift = Math.sin(animationTime * 1.8 + puff + index) * 9;
      context.fillStyle = `rgba(180, 160, 143, ${0.12 * (1 - rise / 100)})`;
      context.beginPath();
      context.arc(hearth.x + drift, hearth.y - 35 - rise, 4 + rise * 0.07, 0, Math.PI * 2);
      context.fill();
    }
  });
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
    const angle = baseAngle + (mechanism.visualAngle - mechanism.target) * Math.PI / 180;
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
      const rotation = train.visualAngle * ratio * Math.PI / 180 + animationTime * (train.master ? 0.6 : 0.38) * ratio;
      const selected = train.id === selectedId;
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.fillStyle = train.master ? "#987139" : selected ? "#9a6337" : "#65452d";
      context.strokeStyle = isCalibrated(train) ? "#8eaa76" : train.master ? "#f0c16f" : "#c28b4d";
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
    context.fillStyle = train.master ? "#f0c16f" : "#c9a477";
    context.font = "10px Georgia";
    context.textAlign = "center";
    context.fillText(train.master ? "MASTER KEY" : train.name, train.x, train.y + 38);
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
    context.translate(position.x, position.y);
    context.rotate(marble.spin);
    context.fillStyle = marble.color;
    context.shadowBlur = 15;
    context.shadowColor = marble.color;
    context.beginPath();
    context.arc(0, 0, 9, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.fillStyle = "rgba(255,255,255,.75)";
    context.arc(-3, -3, 2.2, 0, Math.PI * 2);
    context.fill();
    context.restore();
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
document.getElementById("game-over-menu-button").addEventListener("click", () => showScreen("main-menu"));
document.getElementById("audio-button").addEventListener("click", toggleAudio);
document.getElementById("pause-button").addEventListener("click", () => {
  if (phase === "complete") return;
  paused = true;
  pauseDialog.showModal();
});
document.getElementById("resume-button").addEventListener("click", () => {
  paused = false;
  previousFrame = 0;
  pauseDialog.close();
  animationFrame = requestAnimationFrame(loop);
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
    const completed = progress.completed.includes(number);
    const best = Number(progress.best[number]) || 0;
    button.disabled = locked;
    button.classList.toggle("locked", locked);
    button.classList.toggle("completed", completed);
    button.querySelector(".level-lock").textContent = locked ? "LOCKED" : completed ? `COMPLETE · ${best}` : "OPEN";
    button.setAttribute("aria-label", `Level ${number}: ${LEVELS[number - 1].name}, ${locked ? "locked" : completed ? `complete, best score ${best}` : "unlocked"}`);
  });
}

function updateMenuProgress() {
  const completed = progress.completed.length;
  document.getElementById("menu-progress").textContent = completed
    ? `${completed} of ${LEVELS.length} chambers completed.`
    : "Your forge is waiting.";
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && pauseDialog.open) {
    paused = false;
    previousFrame = 0;
    pauseDialog.close();
    animationFrame = requestAnimationFrame(loop);
    return;
  }
  if (event.key === "Escape" && !document.getElementById("game-screen").hidden && !completionDialog.open && !gameOverDialog.open && !victoryDialog.open) {
    paused = true;
    pauseDialog.showModal();
    return;
  }
  if (document.getElementById("game-screen").hidden || pauseDialog.open || completionDialog.open || gameOverDialog.open || victoryDialog.open) return;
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
updateAudioButton();
draw();
