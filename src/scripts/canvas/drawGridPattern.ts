import { createCanvas } from "./createCanvas";

export const drawGridPattern = (ctx: CanvasRenderingContext2D): void => {
  const cellSize = 32;

  const { canvas, ctx: internalCtx } = createCanvas();

  canvas.width = cellSize * 2;
  canvas.height = cellSize * 2;

  internalCtx.fillStyle = "#ffffff";
  internalCtx.fillRect(0, 0, cellSize * 2, cellSize * 2);

  internalCtx.fillStyle = "#dfdfdf";
  internalCtx.fillRect(0, 0, cellSize, cellSize);
  internalCtx.fillRect(cellSize, cellSize, cellSize, cellSize);

  const pattern = ctx.createPattern(canvas, "repeat");

  if (!pattern) {
    throw new Error("Cannot create canvas pattern.");
  }

  const transform = ctx.getTransform();

  ctx.fillStyle = pattern;
  ctx.fillRect(
    -transform.e / transform.a,
    -transform.f / transform.d,
    ctx.canvas.width / transform.a,
    ctx.canvas.height / transform.d,
  );
};
