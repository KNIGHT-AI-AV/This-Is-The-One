const root = document.documentElement;
const body = document.body;
const halo = document.querySelector(".cursor--halo");
const point = document.querySelector(".cursor--point");
const invitation = document.querySelector("[data-invitation]");
const invitationProgress = invitation?.querySelector(".invitation__progress");
const finePointer = window.matchMedia("(pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const HOLD_DURATION_MS = 5000;
const EXIT_RADIUS_PADDING_PX = 20;
const invitationLabel = "Build here on GitHub. Click now, or hold the pointer here for five seconds.";

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let haloX = targetX;
let haloY = targetY;
let frameRequested = false;
let invitationFrame = 0;
let invitationStartedAt = 0;
let invitationIsNavigating = false;
let invitationBloomRadius = 0;
let invitationBounds = null;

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

function setInvitationVisuals(progress) {
  const eased = progress * progress * (3 - 2 * progress);
  const bloomProgress = clamp((progress - 0.58) / 0.42, 0, 1);
  const bloomOpacity = bloomProgress * bloomProgress * bloomProgress;
  const rayScale = 0.72 + eased * 0.72;

  invitation?.style.setProperty("--invitation-scale", (1 + eased * 0.035).toFixed(4));
  invitation?.style.setProperty("--invitation-rays-opacity", (0.08 + eased * 0.92).toFixed(4));
  invitation?.style.setProperty("--invitation-rays-scale", rayScale.toFixed(4));
  invitation?.style.setProperty("--invitation-rays-blur", `${((1 - eased) * 0.3).toFixed(3)}px`);
  invitation?.style.setProperty("--invitation-sheen-opacity", (0.2 + eased * 0.58).toFixed(4));
  invitation?.style.setProperty("--invitation-surface-glow", (0.08 + eased * 0.92).toFixed(4));
  invitationProgress?.style.setProperty("stroke-dashoffset", (100 - progress * 100).toFixed(3));
  root.style.setProperty("--invitation-bloom-opacity", bloomOpacity.toFixed(4));
  root.style.setProperty("--invitation-bloom-radius", `${(eased * invitationBloomRadius).toFixed(2)}px`);
}

function resetInvitation() {
  if (invitationIsNavigating) return;

  cancelAnimationFrame(invitationFrame);
  invitationFrame = 0;
  invitationBounds = null;
  delete body.dataset.invitationState;
  invitation?.removeAttribute("data-holding");
  invitation?.setAttribute("aria-label", invitationLabel);
  setInvitationVisuals(0);
}

function advanceInvitation(now) {
  const progress = clamp((now - invitationStartedAt) / HOLD_DURATION_MS, 0, 1);
  setInvitationVisuals(progress);

  if (progress >= 1 && invitation) {
    invitationIsNavigating = true;
    body.dataset.invitationState = "complete";
    window.location.assign(invitation.href);
    return;
  }

  invitationFrame = requestAnimationFrame(advanceInvitation);
}

function beginInvitation(event) {
  if (
    invitationIsNavigating ||
    invitationFrame ||
    !finePointer.matches ||
    reducedMotion.matches ||
    event.pointerType === "touch"
  ) {
    return;
  }

  const bounds = invitation.getBoundingClientRect();
  invitationBounds = {
    top: bounds.top - EXIT_RADIUS_PADDING_PX,
    right: bounds.right + EXIT_RADIUS_PADDING_PX,
    bottom: bounds.bottom + EXIT_RADIUS_PADDING_PX,
    left: bounds.left - EXIT_RADIUS_PADDING_PX,
  };
  root.style.setProperty("--invitation-bloom-x", `${bounds.left + bounds.width * 0.79}px`);
  root.style.setProperty("--invitation-bloom-y", `${bounds.top + bounds.height * 0.5}px`);
  const bloomX = bounds.left + bounds.width * 0.79;
  const bloomY = bounds.top + bounds.height * 0.5;
  invitationBloomRadius =
    Math.max(
      Math.hypot(bloomX, bloomY),
      Math.hypot(window.innerWidth - bloomX, bloomY),
      Math.hypot(bloomX, window.innerHeight - bloomY),
      Math.hypot(window.innerWidth - bloomX, window.innerHeight - bloomY),
    ) + 24;
  body.dataset.invitationState = "charging";
  invitation.dataset.holding = "true";
  invitation.setAttribute("aria-label", "Opening GitHub. Move away to cancel.");
  invitationStartedAt = performance.now();
  invitationFrame = requestAnimationFrame(advanceInvitation);
}

window.addEventListener("scroll", requestMaterialUpdate, { passive: true });
window.addEventListener("resize", requestMaterialUpdate);
window.addEventListener("blur", resetInvitation);
window.addEventListener(
  "pointermove",
  (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    root.style.setProperty("--pointer-x", `${targetX}px`);
    root.style.setProperty("--pointer-y", `${targetY}px`);

    if (
      invitationFrame &&
      invitationBounds &&
      (targetX < invitationBounds.left ||
        targetX > invitationBounds.right ||
        targetY < invitationBounds.top ||
        targetY > invitationBounds.bottom)
    ) {
      resetInvitation();
    }
  },
  { passive: true },
);

document.addEventListener("pointerover", (event) => {
  const interactive = event.target.closest("a, button, input, textarea, select, [tabindex]");
  body.dataset.cursorActive = interactive ? "true" : "false";
});

invitation?.addEventListener("pointerenter", beginInvitation);
invitation?.addEventListener("pointerleave", resetInvitation);
invitation?.addEventListener("pointercancel", resetInvitation);
invitation?.addEventListener("click", () => cancelAnimationFrame(invitationFrame));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) resetInvitation();
});

finePointer.addEventListener("change", () => {
  setCursorMode();
  resetInvitation();
});
reducedMotion.addEventListener("change", resetInvitation);
setCursorMode();
updateMaterial();
setInvitationVisuals(0);
animateCursor();
