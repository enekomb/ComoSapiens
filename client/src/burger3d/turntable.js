const RESTING_SPEED = 0.35; // Radians per second.
const MAXIMUM_SPEED = 6;
const RADIANS_PER_PIXEL = 0.01;
const SHORTEST_INTERVAL = 0.008; // Seconds. Avoids huge speeds between two very close events.

/** Turns the burger slowly, or as fast as the visitor drags it with a finger or the mouse. */
export function createTurntable(canvas, burger, isMotionReduced) {
  const listenerController = new AbortController();
  let speed = RESTING_SPEED;
  let lastPointer = null;

  function startDragging(event) {
    lastPointer = { x: event.clientX, time: event.timeStamp };
    canvas.setPointerCapture(event.pointerId);
  }

  function drag(event) {
    if (!lastPointer) return;
    const turn = (event.clientX - lastPointer.x) * RADIANS_PER_PIXEL;
    const seconds = Math.max(SHORTEST_INTERVAL, (event.timeStamp - lastPointer.time) / 1000);
    burger.rotation.y += turn;
    speed = Math.max(-MAXIMUM_SPEED, Math.min(MAXIMUM_SPEED, turn / seconds));
    lastPointer = { x: event.clientX, time: event.timeStamp };
  }

  function stopDragging() {
    lastPointer = null;
  }

  const options = { signal: listenerController.signal };
  canvas.addEventListener("pointerdown", startDragging, options);
  canvas.addEventListener("pointermove", drag, options);
  canvas.addEventListener("pointerup", stopDragging, options);
  canvas.addEventListener("pointercancel", stopDragging, options);

  return {
    advance(seconds) {
      if (lastPointer || isMotionReduced) return;
      speed += (RESTING_SPEED - speed) * seconds * 1.5;
      burger.rotation.y += speed * seconds;
    },
    destroy: () => listenerController.abort(),
  };
}
