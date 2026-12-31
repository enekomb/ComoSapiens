// Lights, camera and board: everything around the burger.
import {
  ACESFilmicToneMapping,
  DirectionalLight,
  Group,
  HemisphereLight,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createBoard } from "./board";

export const MINIMUM_VISIBLE_HEIGHT = 0.5;

/** Frees the graphics memory of an object and everything inside it. */
export function disposeObject(root) {
  root.traverse(({ geometry, material }) => {
    geometry?.dispose();
    for (const singleMaterial of [material ?? []].flat()) {
      singleMaterial.map?.dispose();
      singleMaterial.dispose();
    }
  });
}

function createRenderer(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  return renderer;
}

/** Soft reflections, as if the burger were in a lit room. */
function addRoomReflections(scene, renderer) {
  const generator = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = generator.fromScene(room, 0.04).texture;
  scene.environmentIntensity = 0.45;
  disposeObject(room);
  generator.dispose();
}

function addLights(scene) {
  const sun = new DirectionalLight("#fff1dc", 2.6);
  sun.position.set(2.6, 5, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -2.2, right: 2.2, top: 3, bottom: -2, near: 0.5, far: 12 });
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 5;
  const backLight = new DirectionalLight("#ffc37a", 1.1);
  backLight.position.set(-3, 2.2, -3);
  scene.add(sun, backLight, new HemisphereLight("#fff4e0", "#5a3413", 0.5));
}

export function createStage(canvas) {
  const renderer = createRenderer(canvas);
  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 50);
  const burger = new Group();
  addRoomReflections(scene, renderer);
  addLights(scene);
  burger.add(createBoard());
  scene.add(burger);

  function dispose() {
    disposeObject(scene);
    scene.environment.dispose();
    renderer.dispose();
  }

  return { renderer, scene, camera, burger, dispose };
}

/** Places the camera so that the whole burger fits, tall or short. */
export function frameBurger(camera, burgerHeight) {
  const height = Math.max(MINIMUM_VISIBLE_HEIGHT, burgerHeight);
  const middle = height / 2 - 0.05;
  const distance = 6.3 + Math.max(0, height - 1.3) * 1.5;
  camera.position.set(0, middle + distance * 0.3, distance * 0.95);
  camera.lookAt(0, middle, 0);
}
