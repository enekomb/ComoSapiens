import {
  Color,
  Group,
  InstancedMesh,
  LatheGeometry,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  Vector2,
} from "three";
import {
  FULL_TURN,
  calculateNoise,
  createMesh,
  createRandom,
  interpolate,
  sculptGeometry,
  smoothStep,
} from "./helpers";

const BREADS = {
  "white-bread": { crust: "#cf8638", pale: "#edc786", crumb: "#fbeecb", seedCount: 40 },
  "wholemeal-bread": { crust: "#7f4c22", pale: "#b98a52", crumb: "#cda873", oatCount: 80 },
  "brioche-bread": { crust: "#b85f1b", pale: "#eeb45c", crumb: "#ffe9a8", shine: 0.9 },
  "sesame-bread": { crust: "#bd7029", pale: "#e8b96f", crumb: "#fbeecb", seedCount: 150 },
  "gluten-free-bread": { crust: "#cfab74", pale: "#efdcb4", crumb: "#f6ead0", hasFlour: true },
};
const BASE_HEIGHT = 0.3;
const DOME_HEIGHT = 0.66;
const LATHE_SEGMENTS = 96;
const GOLDEN_ANGLE = 2.39996; // Spreads the seeds evenly, as in a sunflower.

function findBread(code) {
  return BREADS[code] ?? BREADS["white-bread"];
}

function createCrustMaterial({ shine }) {
  return new MeshPhysicalMaterial({
    vertexColors: true,
    roughness: shine ? 0.35 : 0.6,
    clearcoat: shine ?? 0.12,
    clearcoatRoughness: 0.35,
  });
}

/** Adds points between each pair, so that the outline can be sculpted in detail. */
function subdivideOutline(corners, divisions = 5) {
  return corners.flatMap(([x, y], index) => {
    const nextCorner = corners[index + 1];
    if (!nextCorner) return [new Vector2(x, y)];
    return Array.from({ length: divisions }, (_, division) => {
      const progress = division / divisions;
      return new Vector2(interpolate(x, nextCorner[0], progress), interpolate(y, nextCorner[1], progress));
    });
  });
}

export function createBottomBun(breadCode) {
  const bread = findBread(breadCode);
  const crust = new Color(bread.crust);
  const pale = new Color(bread.pale);
  const crumb = new Color(bread.crumb);
  const outline = subdivideOutline([
    [0, 0],
    [0.78, 0],
    [0.92, 0.04],
    [0.99, 0.12],
    [1.0, 0.2],
    [0.97, 0.27],
    [0.94, BASE_HEIGHT],
    [0, BASE_HEIGHT],
  ]);
  const geometry = sculptGeometry(new LatheGeometry(outline, LATHE_SEGMENTS), (point, color) => {
    const isCutFace = point.y > BASE_HEIGHT - 0.001 && Math.hypot(point.x, point.z) < 0.945;
    if (isCutFace) {
      color.copy(crumb).multiplyScalar(0.96 + calculateNoise(point.x * 6, 1, point.z * 6) * 0.05);
    } else {
      color.copy(crust).lerp(pale, smoothStep(0.02, 0.27, point.y));
    }
    const unevenness = 1 + calculateNoise(point.x * 1.2, 0, point.z * 1.2) * 0.012;
    point.x *= unevenness;
    point.z *= unevenness;
  });
  return { object: createMesh(geometry, createCrustMaterial(bread)), height: BASE_HEIGHT };
}

function getDomeHeight(distance) {
  return DOME_HEIGHT * Math.pow(Math.max(0, 1 - Math.pow(distance / 1.04, 2.5)), 0.52);
}

function getDomeSlope(distance) {
  const step = 0.01;
  return (getDomeHeight(distance + step) - getDomeHeight(Math.max(0, distance - step))) / (2 * step);
}

/** Lays grains over the dome, each one resting flat on the surface. */
function sprinkleGrains({ count, geometry, material, seed, maxDistance }) {
  const grains = new InstancedMesh(geometry, material, count);
  const placeholder = new Object3D();
  const random = createRandom(seed);
  for (let index = 0; index < count; index++) {
    const distance = Math.sqrt((index + 0.5) / count) * maxDistance;
    const angle = index * GOLDEN_ANGLE + random() * 0.5;
    const slope = getDomeSlope(distance);
    const { position } = placeholder;
    position.set(Math.cos(angle) * distance, getDomeHeight(distance) + 0.012, Math.sin(angle) * distance);
    placeholder.lookAt(
      position.x - slope * Math.cos(angle),
      position.y + 1,
      position.z - slope * Math.sin(angle),
    );
    placeholder.rotateZ(random() * FULL_TURN);
    placeholder.updateMatrix();
    grains.setMatrixAt(index, placeholder.matrix);
  }
  grains.castShadow = true;
  return grains;
}

function createSesameSeeds(count) {
  const geometry = new SphereGeometry(0.036, 10, 8).scale(0.62, 1, 0.42);
  const material = new MeshStandardMaterial({ color: "#fff3d4", roughness: 0.5 });
  return sprinkleGrains({ count, geometry, material, seed: 7, maxDistance: 0.86 });
}

function createOats(count) {
  const geometry = new SphereGeometry(0.045, 8, 6).scale(0.6, 1, 0.2);
  const material = new MeshStandardMaterial({ color: "#e4c48f", roughness: 0.9 });
  return sprinkleGrains({ count, geometry, material, seed: 11, maxDistance: 0.84 });
}

function createDomeOutline() {
  const flatPoints = 6;
  const curvePoints = 40;
  const outline = [];
  for (let index = 0; index <= flatPoints; index++) {
    outline.push(new Vector2((index / flatPoints) * 0.95, 0));
  }
  outline.push(new Vector2(1.0, 0.03), new Vector2(1.03, 0.08));
  for (let index = 0; index <= curvePoints; index++) {
    const distance = 1.035 * Math.cos((index / curvePoints) * (Math.PI / 2));
    outline.push(new Vector2(Math.max(distance, 0), Math.max(0.11, getDomeHeight(distance))));
  }
  return outline;
}

export function createTopBun(breadCode) {
  const bread = findBread(breadCode);
  const crust = new Color(bread.crust);
  const pale = new Color(bread.pale);
  const crumb = new Color(bread.crumb);
  const flour = new Color("#fffaf0");
  const geometry = sculptGeometry(new LatheGeometry(createDomeOutline(), LATHE_SEGMENTS), (point, color) => {
    const isCutFace = point.y < 0.001;
    if (isCutFace) {
      color.copy(crumb);
      return;
    }
    const noise = calculateNoise(point.x * 1.6, point.y * 2, point.z * 1.6);
    color.copy(pale).lerp(crust, smoothStep(0.06, 0.42, point.y + noise * 0.05));
    if (bread.hasFlour) {
      const patches = smoothStep(0.1, 0.7, calculateNoise(point.x * 5, point.y * 5, point.z * 5));
      color.lerp(flour, patches * smoothStep(0.25, 0.6, point.y) * 0.8);
    }
    const unevenness = 1 + noise * 0.012;
    point.x *= unevenness;
    point.z *= unevenness;
  });
  const object = new Group();
  object.add(createMesh(geometry, createCrustMaterial(bread)));
  if (bread.seedCount) object.add(createSesameSeeds(bread.seedCount));
  if (bread.oatCount) object.add(createOats(bread.oatCount));
  return { object, height: DOME_HEIGHT };
}
