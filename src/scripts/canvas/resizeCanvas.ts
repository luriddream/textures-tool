/** Resize canvas to HTML element size */
export const resizeCanvas = (
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
): void => {
  const { width, height } = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio ?? 1;

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
};
