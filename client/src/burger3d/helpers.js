// Tools shared by every 3D model. Unit of length: the radius of the bun is 1.
import {
  BufferAttribute,
  CanvasTexture,
  Color,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SRGBColorSpace,
} from "three";

export const FULL_TURN = Math.PI * 2;
const LEHMER_MULTIPLIER = 16807;
const LEHMER_MODULUS = 2147483647;

export function interpolate(start, end, progress) {
  return start + (end - start) * progress;
}

/** Goes from 0 to 1, gently, while `value` goes from `start` to `end`. */
export function smoothStep(start, end, value) {
  const progress = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return progress * progress * (3 - 2 * progress);
}

/** Repeatable random numbers: the same burger always looks the same. */
export function createRandom(seed) {
  let state = seed;
  return () => {
    state = (state * LEHMER_MULTIPLIER) % LEHMER_MODULUS;
    return (state - 1) / (LEHMER_MODULUS - 1);
  };
}

/** Soft 3D noise between -1 and 1, good enough for bread crumb and meat. */
export function calculateNoise(x, y, z) {
  const wide = Math.sin(x * 3.1 + y * 1.7) * Math.sin(y * 2.7 - z * 2.3);
  const medium = Math.sin(z * 3.7 + x * 2.1) * 0.7;
  const fine = Math.sin(x * 7.3 - z * 6.1 + y * 5) * 0.4;
  return (wide + medium + fine) / 2.1;
}

export function createMesh(geometry, material) {
  const mesh = new Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Calls `sculpt(point, color)` for every vertex, so that it can move and paint it. */
export function sculptGeometry(geometry, sculpt) {
  const positions = geometry.attributes.position;
  const colors = new Float32Array(positions.count * 3);
  const point = { x: 0, y: 0, z: 0 };
  const color = new Color();
  for (let index = 0; index < positions.count; index++) {
    point.x = positions.getX(index);
    point.y = positions.getY(index);
    point.z = positions.getZ(index);
    color.set("#ffffff");
    sculpt(point, color);
    positions.setXYZ(index, point.x, point.y, point.z);
    color.toArray(colors, index * 3);
  }
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function createPaintedMaterial(options) {
  return new MeshStandardMaterial({ vertexColors: true, roughness: 0.8, ...options });
}

export function createGlossyMaterial(options) {
  return new MeshPhysicalMaterial({
    roughness: 0.25,
    clearcoat: 0.7,
    clearcoatRoughness: 0.2,
    ...options,
  });
}

export function createDrawnTexture(size, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  draw(canvas.getContext("2d"), size);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/**
 * Round sheet that hangs over the edge of the burger. `getRadius(angle)` and
 * `getLift(angle, progress, distance)` give it its shape; `progress` is 0 at the centre and 1 at the edge.
 */
export function createSheet({ getRadius, getLift, centerColor, edgeColor, material, segments = 200 }) {
  const rings = 22;
  const thickness = 0.02;
  const center = new Color(centerColor);
  const edge = new Color(edgeColor);
  const geometry = sculptGeometry(new PlaneGeometry(1, 1, segments, rings), (point, color) => {
    const angle = (point.x + 0.5) * FULL_TURN;
    const progress = 0.5 - point.y;
    const distance = getRadius(angle) * progress;
    point.x = Math.cos(angle) * distance;
    point.z = Math.sin(angle) * distance;
    point.y = thickness + getLift(angle, progress, distance);
    color.copy(center).lerp(edge, smoothStep(0.45, 1, progress));
  });
  return createMesh(geometry, material);
}

/** Spreads pieces around the centre, near the edge so that they can be seen. */
export function arrangeInCircle({ count, distance, seed, createPiece }) {
  const group = new Group();
  const random = createRandom(seed);
  for (let index = 0; index < count; index++) {
    const angle = (index / count) * FULL_TURN + (random() - 0.5) * 0.25;
    const piece = createPiece(index, random);
    const height = piece.position.y + (index % 2) * 0.018;
    piece.position.set(Math.cos(angle) * distance, height, Math.sin(angle) * distance);
    piece.rotation.y -= angle;
    group.add(piece);
  }
  return group;
}
