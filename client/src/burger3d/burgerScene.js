import { listLayers } from "./layers";
import { MINIMUM_VISIBLE_HEIGHT, createStage, disposeObject, frameBurger } from "./stage";
import { createTurntable } from "./turntable";

const DROP_HEIGHT = 1.1;
const FALL_RATE = 11;
const LONGEST_FRAME = 0.05; // Seconds. A slow frame must not make the animation jump.
const MAXIMUM_PIXEL_RATIO = 2;

function keepCanvasSize({ renderer, camera }, canvas) {
  const observer = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, MAXIMUM_PIXEL_RATIO));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });
  observer.observe(canvas);
  return observer;
}

/** Shows an animated burger on the canvas. `update(menu)` changes what it is made of. */
export function mountBurger(canvas) {
  const stage = createStage(canvas);
  const { renderer, scene, burger, camera } = stage;
  const isMotionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sizeObserver = keepCanvasSize(stage, canvas);
  const turntable = createTurntable(canvas, burger, isMotionReduced);
  let layers = [];
  let visibleHeight = MINIMUM_VISIBLE_HEIGHT;
  let previousTime = performance.now();

  /** Moves each layer towards its place and returns the height of the finished burger. */
  function settleLayers(progress) {
    let restingHeight = 0;
    for (const { object, height } of layers) {
      object.position.y += (restingHeight - object.position.y) * progress;
      restingHeight += height;
    }
    return restingHeight;
  }

  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const seconds = Math.min(LONGEST_FRAME, (now - previousTime) / 1000);
    previousTime = now;
    const progress = isMotionReduced ? 1 : 1 - Math.exp(-seconds * FALL_RATE);
    const burgerHeight = Math.max(MINIMUM_VISIBLE_HEIGHT, settleLayers(progress));
    visibleHeight += (burgerHeight - visibleHeight) * progress;
    turntable.advance(seconds);
    frameBurger(camera, visibleHeight);
    renderer.render(scene, camera);
  });

  return {
    /** Only what has changed is rebuilt: the new layers fall from above. */
    update(menu) {
      const previousLayers = new Map(layers.map((layer) => [layer.id, layer]));
      const top = layers.reduce((sum, layer) => sum + layer.height, 0);
      layers = listLayers(menu).map(({ id, create }) => {
        const existingLayer = previousLayers.get(id);
        if (existingLayer) {
          previousLayers.delete(id);
          return existingLayer;
        }
        const newLayer = { id, ...create() };
        newLayer.object.position.y = top + DROP_HEIGHT;
        burger.add(newLayer.object);
        return newLayer;
      });
      for (const { object } of previousLayers.values()) {
        burger.remove(object);
        disposeObject(object);
      }
    },
    destroy() {
      renderer.setAnimationLoop(null);
      sizeObserver.disconnect();
      turntable.destroy();
      stage.dispose();
    },
  };
}

/** Still pictures for the cart: a single scene for them all instead of one per menu. */
export function photographBurgers(menus, size = 380) {
  const { renderer, scene, burger, camera, dispose } = createStage(document.createElement("canvas"));
  renderer.setSize(size, size, false);

  function takePhoto(menu) {
    let height = 0;
    const objects = listLayers(menu).map(({ create }) => {
      const layer = create();
      layer.object.position.y = height;
      height += layer.height;
      burger.add(layer.object);
      return layer.object;
    });
    frameBurger(camera, height);
    renderer.render(scene, camera);
    const photo = renderer.domElement.toDataURL("image/png");
    for (const object of objects) {
      burger.remove(object);
      disposeObject(object);
    }
    return photo;
  }

  const photos = menus.map(takePhoto);
  dispose();
  renderer.forceContextLoss();
  return photos;
}
