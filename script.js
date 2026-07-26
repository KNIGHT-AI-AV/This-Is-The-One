const root = document.documentElement;
const body = document.body;
const halo = document.querySelector(".cursor--halo");
const point = document.querySelector(".cursor--point");
const finePointer = window.matchMedia("(pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let haloX = targetX;
let haloY = targetY;
let frameRequested = false;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updateMaterial() {
  const available = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  const progress = clamp(window.scrollY / available, 0, 1);
  const eased = progress * progress * (3 - 2 * progress);
  root.style.setProperty("--green-progress", eased.toFixed(4));
  frameRequested = false;
}

function requestMaterialUpdate() {
  if (!frameRequested) {
    frameRequested = true;
    requestAnimationFrame(updateMaterial);
  }
}

function placeCursor(element, x, y) {
  const halfWidth = element.offsetWidth / 2;
  const halfHeight = element.offsetHeight / 2;
  element.style.transform = `translate3d(${x - halfWidth}px, ${y - halfHeight}px, 0)`;
}

function animateCursor() {
  const follow = reducedMotion.matches ? 1 : 0.16;
  haloX += (targetX - haloX) * follow;
  haloY += (targetY - haloY) * follow;
  placeCursor(halo, haloX, haloY);
  placeCursor(point, targetX, targetY);
  requestAnimationFrame(animateCursor);
}

function setCursorMode() {
  body.dataset.cursor = finePointer.matches ? "on" : "off";
}

window.addEventListener("scroll", requestMaterialUpdate, { passive: true });
window.addEventListener("resize", requestMaterialUpdate);
window.addEventListener(
  "pointermove",
  (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    root.style.setProperty("--pointer-x", `${targetX}px`);
    root.style.setProperty("--pointer-y", `${targetY}px`);
  },
  { passive: true },
);

document.addEventListener("pointerover", (event) => {
  const interactive = event.target.closest("a, button, input, textarea, select, [tabindex]");
  body.dataset.cursorActive = interactive ? "true" : "false";
});

finePointer.addEventListener("change", setCursorMode);
setCursorMode();
updateMaterial();
animateCursor();
