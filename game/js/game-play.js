// Lantern Lane game flow: state, markers, timer, hints and input.
// Scenes are painted once into off-screen pictures; each frame only
// copies them and draws rings, so both panels stay perfectly still.
import { PICTURE_HEIGHT, PICTURE_WIDTH, SCENES } from "./scene-catalog.js";
import {
  paintDuskLane, paintGreenhouseNoon, paintHarborMorning,
} from "./paint-lane-harbor-greenhouse.js";
import {
  paintAlpineStation, paintNightMarket, paintOrreryObservatory,
} from "./paint-market-station-observatory.js";
import {
  isMuted, playClear, playFound, playHint, playMiss, playTick, playTimeUp, setMuted,
} from "./sound-effects.js";

const PAINTERS = [
  paintDuskLane, paintHarborMorning, paintGreenhouseNoon,
  paintNightMarket, paintAlpineStation, paintOrreryObservatory,
];
const HINTS_PER_SCENE = 3;
const HINT_SCORE_COST = 150;
const HINT_TIME_COST = 5;
const MISS_TIME_COST = 3;

const elements = {
  sceneLabel: document.getElementById("sceneLabel"),
  counter: document.getElementById("counterNumber"),
  score: document.getElementById("scoreValue"),
  combo: document.getElementById("comboValue"),
  time: document.getElementById("timeValue"),
  timeBar: document.getElementById("timeBar"),
  message: document.getElementById("message"),
  hintButton: document.getElementById("hintButton"),
  pauseButton: document.getElementById("pauseButton"),
  restartButton: document.getElementById("restartButton"),
  soundButton: document.getElementById("soundButton"),
  overlay: document.getElementById("overlay"),
  overlayTitle: document.getElementById("overlayTitle"),
  overlayText: document.getElementById("overlayText"),
  overlayButton: document.getElementById("overlayButton"),
  canvases: [document.getElementById("panelA"), document.getElementById("panelB")],
};

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  sceneStartScore: 0,
  combo: 0,
  bestCombo: 0,
  misses: 0,
  hintsLeft: HINTS_PER_SCENE,
  timeLeft: SCENES[0].seconds,
  mode: "playing",
  cursor: { panel: 0, x: PICTURE_WIDTH / 2, y: PICTURE_HEIGHT / 2, visible: false },
  hintId: null,
  hintUntil: 0,
  missFlash: null,
  popStarted: new Map(),
  lastTickSecond: -1,
  pictures: [null, null],
};

function currentScene() {
  return SCENES[state.sceneIndex];
}

function remainingCount() {
  return currentScene().differences.length - state.found.size;
}

function paintPicture(changedIds) {
  const picture = document.createElement("canvas");
  picture.width = PICTURE_WIDTH * 2;
  picture.height = PICTURE_HEIGHT * 2;
  const ctx = picture.getContext("2d");
  ctx.scale(2, 2);
  PAINTERS[state.sceneIndex](ctx, changedIds);
  return picture;
}

function startScene(index, keepScore) {
  state.sceneIndex = index;
  state.found = new Set();
  state.combo = 0;
  state.hintsLeft = HINTS_PER_SCENE;
  state.timeLeft = currentScene().seconds;
  state.mode = "playing";
  state.hintId = null;
  state.missFlash = null;
  state.popStarted = new Map();
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  state.sceneStartScore = state.score;
  const changedIds = new Set(currentScene().differences.map((diff) => diff.id));
  state.pictures = [paintPicture(new Set()), paintPicture(changedIds)];
  elements.overlay.hidden = true;
  elements.pauseButton.textContent = "Pause";
  setMessage(`${currentScene().subtitle}. Find ${currentScene().differences.length} differences!`);
  updateHud();
}

function setMessage(text) {
  elements.message.textContent = text;
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function updateHud() {
  const scene = currentScene();
  elements.sceneLabel.textContent =
    `Scene ${state.sceneIndex + 1} of ${SCENES.length} · ${scene.name}`;
  elements.counter.textContent = String(remainingCount());
  elements.score.textContent = String(state.score);
  elements.combo.textContent = `×${state.combo}`;
  elements.time.textContent = formatTime(state.timeLeft);
  elements.time.classList.toggle("danger", state.timeLeft <= 20 && state.mode === "playing");
  const fraction = Math.max(0, Math.min(1, state.timeLeft / scene.seconds));
  elements.timeBar.style.width = `${fraction * 100}%`;
  elements.timeBar.classList.toggle("low", state.timeLeft <= 20);
  elements.hintButton.textContent = `Hint · ${state.hintsLeft}`;
  elements.hintButton.disabled =
    state.hintsLeft <= 0 || state.mode !== "playing" || remainingCount() === 0;
}

function drawMarker(ctx, diff, now) {
  const started = state.popStarted.get(diff.id) || 0;
  const age = Math.min(1, (now - started) / 320);
  const pop = 1 + Math.sin(age * Math.PI) * 0.35;
  const radius = (diff.radius + 8) * pop;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#e6007e";
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#e6007e";
  ctx.beginPath();
  ctx.arc(diff.x, diff.y - radius, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(diff.x - 4, diff.y - radius);
  ctx.lineTo(diff.x - 1, diff.y - radius + 3.4);
  ctx.lineTo(diff.x + 4.6, diff.y - radius - 3.6);
  ctx.stroke();
}

function drawHintRing(ctx, diff, now) {
  const pulse = 1 + Math.sin(now / 160) * 0.12;
  ctx.save();
  ctx.strokeStyle = "#00c8e6";
  ctx.lineWidth = 6;
  ctx.setLineDash([14, 10]);
  ctx.lineDashOffset = -now / 40;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, (diff.radius + 16) * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawCursorRing(ctx) {
  const { x, y } = state.cursor;
  ctx.strokeStyle = "#241547";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#ffd94d";
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ffd94d";
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawMissFlash(ctx, panel, now) {
  const flash = state.missFlash;
  if (!flash || flash.panel !== panel || now - flash.started > 650) return;
  const fade = 1 - (now - flash.started) / 650;
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.strokeStyle = "#ff3b30";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(flash.x - 17, flash.y - 17);
  ctx.lineTo(flash.x + 17, flash.y + 17);
  ctx.moveTo(flash.x + 17, flash.y - 17);
  ctx.lineTo(flash.x - 17, flash.y + 17);
  ctx.stroke();
  ctx.restore();
}

function drawPanels(now) {
  elements.canvases.forEach((canvas, panel) => {
    const ctx = canvas.getContext("2d");
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.drawImage(state.pictures[panel], 0, 0, PICTURE_WIDTH, PICTURE_HEIGHT);
    for (const diff of currentScene().differences) {
      if (state.found.has(diff.id)) drawMarker(ctx, diff, now);
    }
    if (state.hintId && now < state.hintUntil) {
      const hinted = currentScene().differences.find((diff) => diff.id === state.hintId);
      if (hinted && !state.found.has(hinted.id)) drawHintRing(ctx, hinted, now);
    }
    drawMissFlash(ctx, panel, now);
    if (state.cursor.visible && state.cursor.panel === panel && state.mode === "playing") {
      drawCursorRing(ctx);
    }
    if (state.mode === "paused") {
      ctx.fillStyle = "rgba(18,12,44,0.62)";
      ctx.fillRect(0, 0, PICTURE_WIDTH, PICTURE_HEIGHT);
      ctx.fillStyle = "#ffd94d";
      ctx.font = "900 52px \"Trebuchet MS\", Verdana, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("PAUSED", PICTURE_WIDTH / 2, PICTURE_HEIGHT / 2);
    }
  });
}

function showOverlay(title, text, buttonText) {
  elements.overlayTitle.textContent = title;
  elements.overlayText.textContent = text;
  elements.overlayButton.textContent = buttonText;
  elements.overlay.hidden = false;
  elements.overlayButton.focus();
}

function finishScene() {
  const timeBonus = Math.ceil(state.timeLeft) * 5;
  state.score += timeBonus;
  playClear();
  if (state.sceneIndex === SCENES.length - 1) {
    state.mode = "finished";
    showOverlay("Lantern Lane complete!",
      `Every scene cleared. Final score ${state.score}, best combo ×${state.bestCombo}, ${state.misses} misses.`,
      "Play again");
  } else {
    state.mode = "clear";
    showOverlay("Scene clear!",
      `${currentScene().name} done with ${formatTime(state.timeLeft)} to spare (+${timeBonus}). Score ${state.score}.`,
      "Next scene");
  }
  updateHud();
}

function timeUp() {
  state.mode = "timeup";
  state.timeLeft = 0;
  playTimeUp();
  showOverlay("Time up!",
    `${remainingCount()} differences were still hiding in ${currentScene().name}. Score ${state.score}.`,
    "Try this scene again");
  updateHud();
}

function guess(x, y, panel) {
  if (state.mode !== "playing") return;
  const scene = currentScene();
  const nearest = scene.differences
    .map((diff) => ({ diff, distance: Math.hypot(diff.x - x, diff.y - y) }))
    .sort((a, b) => a.distance - b.distance)[0];
  if (nearest && nearest.distance <= Math.max(nearest.diff.radius, 27)) {
    if (state.found.has(nearest.diff.id)) {
      setMessage("Already circled — keep hunting!");
      return;
    }
    state.found.add(nearest.diff.id);
    state.popStarted.set(nearest.diff.id, performance.now());
    if (state.hintId === nearest.diff.id) state.hintId = null;
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    playFound(state.combo);
    if (remainingCount() === 0) {
      setMessage(`Last one! +${gained} points.`);
      updateHud();
      finishScene();
      return;
    }
    setMessage(`Found it! +${gained} · combo ×${state.combo} · ${remainingCount()} left.`);
  } else {
    state.combo = 0;
    state.misses += 1;
    state.score = Math.max(state.sceneStartScore, state.score - 50);
    state.timeLeft = Math.max(0, state.timeLeft - MISS_TIME_COST);
    state.missFlash = { x, y, panel, started: performance.now() };
    playMiss();
    setMessage(`Not there — minus ${MISS_TIME_COST} seconds. ${remainingCount()} still hiding.`);
    if (state.timeLeft <= 0) {
      updateHud();
      timeUp();
      return;
    }
  }
  updateHud();
}

function useHint() {
  if (state.mode !== "playing" || state.hintsLeft <= 0) return;
  const unfound = currentScene().differences.filter((diff) => !state.found.has(diff.id));
  if (unfound.length === 0) return;
  state.hintsLeft -= 1;
  state.score = Math.max(state.sceneStartScore, state.score - HINT_SCORE_COST);
  state.timeLeft = Math.max(1, state.timeLeft - HINT_TIME_COST);
  state.combo = 0;
  state.hintId = unfound[0].id;
  state.hintUntil = performance.now() + 3200;
  playHint();
  setMessage(`Hint ring shown (−${HINT_SCORE_COST} points, −${HINT_TIME_COST} seconds).`);
  updateHud();
}

function togglePause() {
  if (state.mode === "playing") {
    state.mode = "paused";
    elements.pauseButton.textContent = "Resume";
    setMessage("Paused. The lanterns wait for you.");
  } else if (state.mode === "paused") {
    state.mode = "playing";
    elements.pauseButton.textContent = "Pause";
    setMessage("Back to the hunt!");
  }
  updateHud();
}

function panelPoint(event, canvas) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - bounds.left) / bounds.width) * PICTURE_WIDTH,
    y: ((event.clientY - bounds.top) / bounds.height) * PICTURE_HEIGHT,
  };
}

elements.canvases.forEach((canvas, panel) => {
  canvas.addEventListener("pointerdown", (event) => {
    const point = panelPoint(event, canvas);
    state.cursor = { panel, x: point.x, y: point.y, visible: false };
    guess(point.x, point.y, panel);
  });
  canvas.addEventListener("pointermove", (event) => {
    const point = panelPoint(event, canvas);
    state.cursor = { panel, x: point.x, y: point.y, visible: true };
  });
  canvas.addEventListener("pointerleave", () => {
    if (state.cursor.panel === panel) state.cursor.visible = false;
  });
});

const MOVE_KEYS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
};

document.addEventListener("keydown", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (key === "Tab") {
    event.preventDefault();
    state.cursor.panel = 1 - state.cursor.panel;
    state.cursor.visible = true;
    elements.canvases[state.cursor.panel].focus();
    return;
  }
  if (MOVE_KEYS[key]) {
    event.preventDefault();
    const step = event.shiftKey ? 34 : 14;
    const [dx, dy] = MOVE_KEYS[key];
    state.cursor.x = Math.max(8, Math.min(PICTURE_WIDTH - 8, state.cursor.x + dx * step));
    state.cursor.y = Math.max(8, Math.min(PICTURE_HEIGHT - 8, state.cursor.y + dy * step));
    state.cursor.visible = true;
    return;
  }
  if (key === " " || key === "Enter") {
    if (document.activeElement && document.activeElement.tagName === "BUTTON"
      && state.mode !== "playing") return;
    event.preventDefault();
    state.cursor.visible = true;
    guess(state.cursor.x, state.cursor.y, state.cursor.panel);
    return;
  }
  if (key === "h") useHint();
  else if (key === "p") togglePause();
  else if (key === "r" && state.mode !== "finished") {
    state.score = state.sceneStartScore;
    startScene(state.sceneIndex, true);
  } else if (key === "m") toggleSound();
  else if (key === "n" && state.mode === "clear") advanceFromOverlay();
});

function toggleSound() {
  setMuted(!isMuted());
  elements.soundButton.textContent = isMuted() ? "Sound off" : "Sound on";
}

function advanceFromOverlay() {
  if (state.mode === "clear") startScene(state.sceneIndex + 1, true);
  else if (state.mode === "timeup") {
    state.score = state.sceneStartScore;
    startScene(state.sceneIndex, true);
  } else if (state.mode === "finished") {
    state.misses = 0;
    state.bestCombo = 0;
    startScene(0, false);
  }
}

elements.hintButton.addEventListener("click", useHint);
elements.pauseButton.addEventListener("click", togglePause);
elements.restartButton.addEventListener("click", () => {
  state.score = state.sceneStartScore;
  startScene(state.sceneIndex, true);
});
elements.soundButton.addEventListener("click", toggleSound);
elements.overlayButton.addEventListener("click", advanceFromOverlay);

let previousFrame = performance.now();
function frame(now) {
  const elapsed = Math.min(0.1, (now - previousFrame) / 1000);
  previousFrame = now;
  if (state.mode === "playing") {
    state.timeLeft -= elapsed;
    const wholeSecond = Math.ceil(state.timeLeft);
    if (wholeSecond <= 5 && wholeSecond > 0 && wholeSecond !== state.lastTickSecond) {
      state.lastTickSecond = wholeSecond;
      playTick();
    }
    if (state.timeLeft <= 0) timeUp();
    updateHud();
  }
  drawPanels(now);
  requestAnimationFrame(frame);
}

startScene(0, false);
requestAnimationFrame(frame);
