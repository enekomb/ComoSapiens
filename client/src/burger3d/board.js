import { CylinderGeometry, MeshStandardMaterial, RepeatWrapping } from "three";
import { createDrawnTexture, createMesh, createRandom } from "./helpers";

const THICKNESS = 0.11;
const GRAIN_LINES = 90;

function drawWood(context, size) {
  const random = createRandom(5);
  context.fillStyle = "#8a5a33";
  context.fillRect(0, 0, size, size);
  for (let line = 0; line < GRAIN_LINES; line++) {
    const tone = random() > 0.5 ? "52, 28, 12" : "196, 142, 92";
    context.strokeStyle = `rgba(${tone}, ${0.08 + random() * 0.16})`;
    context.lineWidth = 1 + random() * 4;
    const y = random() * size;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(size * 0.3, y + random() * 22 - 11, size * 0.6, y + random() * 22 - 11, size, y);
    context.stroke();
  }
}

/** Wooden board on which everything rests. Its top face is at height 0. */
export function createBoard() {
  const texture = createDrawnTexture(512, drawWood);
  texture.wrapS = RepeatWrapping;
  const material = new MeshStandardMaterial({ map: texture, roughness: 0.7 });
  const board = createMesh(new CylinderGeometry(1.36, 1.31, THICKNESS, 96), material);
  board.position.y = -THICKNESS / 2;
  return board;
}
