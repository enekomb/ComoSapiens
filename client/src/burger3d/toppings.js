import {
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  MeshStandardMaterial,
  PlaneGeometry,
  Shape,
  SphereGeometry,
  TorusGeometry,
} from "three";
import {
  FULL_TURN,
  arrangeInCircle,
  createDrawnTexture,
  createGlossyMaterial,
  createMesh,
  createPaintedMaterial,
  createSheet,
  sculptGeometry,
} from "./helpers";

function createLettuceLeaf({ turn, height, edgeColor }) {
  const leaf = createSheet({
    getRadius: (angle) => 1.15 + 0.05 * Math.sin(angle * 5 + turn) + 0.03 * Math.sin(angle * 13),
    getLift: (angle, progress) => {
      const frill = 0.055 * Math.sin(angle * 17 + turn) + 0.035 * Math.sin(angle * 29 + 1);
      return Math.pow(progress, 4) * (frill - 0.07);
    },
    centerColor: "#d9ec9c",
    edgeColor,
    material: createPaintedMaterial({ side: DoubleSide, roughness: 0.5 }),
    segments: 360,
  });
  leaf.position.y = height;
  leaf.rotation.y = turn;
  return leaf;
}

function createLettuce() {
  const object = new Group();
  object.add(
    createLettuceLeaf({ turn: 0, height: 0, edgeColor: "#6db838" }),
    createLettuceLeaf({ turn: 1.3, height: 0.035, edgeColor: "#4f9c2a" }),
  );
  return { object, height: 0.08 };
}

/** Square slice whose corners melt over the edge. */
function createCheese() {
  const size = 1.86;
  const geometry = new PlaneGeometry(size, size, 60, 60).rotateX(-Math.PI / 2);
  sculptGeometry(geometry, (point) => {
    const overhang = Math.max(0, Math.hypot(point.x, point.z) - 0.93);
    const shrink = (1 - overhang * 0.42) * 1.03;
    point.y = 0.035 - Math.pow(overhang, 1.25) * 0.95;
    point.x *= shrink;
    point.z *= shrink;
  });
  const material = createGlossyMaterial({
    color: "#ffb21c",
    side: DoubleSide,
    roughness: 0.38,
    clearcoat: 0.3,
  });
  const object = new Group();
  object.add(createMesh(geometry, material), createMesh(geometry.clone().translate(0, -0.028, 0), material));
  object.rotation.y = 0.45;
  return { object, height: 0.045 };
}

function createRoundSlice({ radius, thickness, rindColor, faceTexture }) {
  const rind = createGlossyMaterial({ color: rindColor });
  const face = createGlossyMaterial({ map: faceTexture, roughness: 0.3 });
  const geometry = new CylinderGeometry(radius, radius * 0.97, thickness, 48);
  const slice = createMesh(geometry, [rind, face, face]);
  slice.position.y = thickness / 2;
  return slice;
}

function fillEllipse(context, { color, x, y, width, height, rotation = 0 }) {
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(x, y, width, height, rotation, 0, FULL_TURN);
  context.fill();
}

function drawTomatoFace(context, size) {
  const half = size / 2;
  const chamberCount = 6;
  context.fillStyle = "#d8351f";
  context.fillRect(0, 0, size, size);
  fillEllipse(context, { color: "#ee6a4b", x: half, y: half, width: size * 0.44, height: size * 0.44 });
  for (let chamber = 0; chamber < chamberCount; chamber++) {
    context.save();
    context.translate(half, half);
    context.rotate((chamber / chamberCount) * FULL_TURN);
    fillEllipse(context, {
      color: "#c9301a",
      x: size * 0.26,
      y: 0,
      width: size * 0.12,
      height: size * 0.085,
    });
    for (const row of [-1, 0, 1]) {
      fillEllipse(context, {
        color: "#f6d27c",
        x: size * 0.27,
        y: row * size * 0.035,
        width: size * 0.022,
        height: size * 0.011,
      });
    }
    context.restore();
  }
}

function createTomato() {
  const faceTexture = createDrawnTexture(256, drawTomatoFace);
  const object = arrangeInCircle({
    count: 4,
    distance: 0.52,
    seed: 3,
    createPiece: (_, random) => {
      const slice = createRoundSlice({ radius: 0.53, thickness: 0.085, rindColor: "#cf2715", faceTexture });
      slice.rotation.x = (random() - 0.5) * 0.05;
      return slice;
    },
  });
  return { object, height: 0.1 };
}

function drawPickleFace(context, size) {
  const half = size / 2;
  const seedCount = 9;
  context.fillStyle = "#5f7f1f";
  context.fillRect(0, 0, size, size);
  fillEllipse(context, { color: "#b4c45a", x: half, y: half, width: size * 0.42, height: size * 0.42 });
  for (let seed = 0; seed < seedCount; seed++) {
    const angle = seed * 0.7;
    fillEllipse(context, {
      color: "#dbe0a0",
      x: half + Math.cos(angle) * size * 0.2,
      y: half + Math.sin(angle) * size * 0.2,
      width: 5,
      height: 3,
      rotation: seed,
    });
  }
}

function createPickles() {
  const faceTexture = createDrawnTexture(128, drawPickleFace);
  const object = arrangeInCircle({
    count: 8,
    distance: 0.75,
    seed: 5,
    createPiece: () =>
      createRoundSlice({ radius: 0.27, thickness: 0.055, rindColor: "#57751b", faceTexture }),
  });
  return { object, height: 0.075 };
}

function createFlatRing({ radius, tubeRadius, restingHeight, color }) {
  const ring = createMesh(new TorusGeometry(radius, tubeRadius, 14, 44), createGlossyMaterial({ color }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = restingHeight;
  return ring;
}

/** Rings with a paler inside, for onions and jalapeños. */
function createRings({ count, distance, seed, radius, tubeRadius, outerColor, innerColor }) {
  return arrangeInCircle({
    count,
    distance,
    seed,
    createPiece: (index) => {
      const piece = new Group();
      piece.add(
        createFlatRing({ radius, tubeRadius, restingHeight: tubeRadius, color: outerColor }),
        createFlatRing({
          radius: radius - tubeRadius * 1.5,
          tubeRadius: tubeRadius * 0.75,
          restingHeight: tubeRadius,
          color: innerColor,
        }),
      );
      piece.rotation.z = index % 2 ? 0.04 : -0.03;
      return piece;
    },
  });
}

function createOnion() {
  const object = createRings({
    count: 7,
    distance: 0.62,
    seed: 9,
    radius: 0.36,
    tubeRadius: 0.036,
    outerColor: "#a8528f",
    innerColor: "#f6e9f3",
  });
  return { object, height: 0.08 };
}

function createJalapeno() {
  const object = createRings({
    count: 9,
    distance: 0.8,
    seed: 13,
    radius: 0.16,
    tubeRadius: 0.045,
    outerColor: "#3f8a22",
    innerColor: "#cfe39a",
  });
  return { object, height: 0.085 };
}

/** Turns a flat drawing into a slice of the given thickness, lying down. */
function createExtrudedSlice(outline, thickness, material) {
  const geometry = new ExtrudeGeometry(outline, {
    depth: thickness,
    bevelEnabled: true,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    bevelSegments: 3,
    curveSegments: 20,
  }).rotateX(-Math.PI / 2);
  const slice = createMesh(geometry, material);
  slice.position.y = 0.014;
  return slice;
}

function createMushroomOutline() {
  const outline = new Shape();
  outline.moveTo(-0.08, -0.2);
  outline.lineTo(0.08, -0.2);
  outline.lineTo(0.065, 0);
  outline.bezierCurveTo(0.3, -0.03, 0.3, 0.24, 0, 0.25);
  outline.bezierCurveTo(-0.3, 0.24, -0.3, -0.03, -0.065, 0);
  outline.closePath();
  return outline;
}

function createMushrooms() {
  const material = new MeshStandardMaterial({ color: "#cfa873", roughness: 0.6 });
  const object = arrangeInCircle({
    count: 9,
    distance: 0.78,
    seed: 17,
    createPiece: () => {
      const slice = createExtrudedSlice(createMushroomOutline(), 0.05, material);
      slice.rotation.y = -Math.PI / 2;
      return slice;
    },
  });
  return { object, height: 0.085 };
}

function createAvocadoOutline() {
  const outline = new Shape();
  outline.absarc(0, 0, 0.42, -1.2, 1.2, false);
  outline.absarc(-0.16, 0, 0.36, 1.12, -1.12, true);
  outline.closePath();
  return outline;
}

function createAvocado() {
  const flesh = createGlossyMaterial({ color: "#c9d765", roughness: 0.45, clearcoat: 0.25 });
  const skin = new MeshStandardMaterial({ color: "#47682a", roughness: 0.7 });
  const object = arrangeInCircle({
    count: 9,
    distance: 0.6,
    seed: 19,
    createPiece: () => createExtrudedSlice(createAvocadoOutline(), 0.07, [flesh, skin]),
  });
  return { object, height: 0.1 };
}

function createEgg() {
  const white = createSheet({
    getRadius: (angle) => 1.07 + 0.06 * Math.sin(angle * 3 + 1) + 0.045 * Math.sin(angle * 7),
    getLift: (angle, progress, distance) =>
      0.03 - Math.pow(Math.max(0, distance - 0.95), 1.2) * 0.9 + 0.012 * Math.sin(angle * 9) * progress,
    centerColor: "#fffdf6",
    edgeColor: "#fff4dc",
    material: createGlossyMaterial({ vertexColors: true, side: DoubleSide, roughness: 0.4 }),
  });
  const yolk = createMesh(
    new SphereGeometry(0.36, 40, 20, 0, FULL_TURN, 0, Math.PI / 2),
    createGlossyMaterial({ color: "#ffa617", roughness: 0.15, clearcoat: 1 }),
  );
  yolk.scale.y = 0.35;
  yolk.position.set(0.42, 0.045, 0.3);
  const object = new Group();
  object.add(white, yolk);
  return { object, height: 0.085 };
}

/** Function that creates each topping, by its code in the catalogue. */
export const TOPPING_CREATORS = {
  lettuce: createLettuce,
  tomato: createTomato,
  cheese: createCheese,
  onion: createOnion,
  pickles: createPickles,
  mushrooms: createMushrooms,
  egg: createEgg,
  avocado: createAvocado,
  jalapeno: createJalapeno,
};
