/** Apply zoom to canvas */
export const scaleCanvas = (
  ctx: CanvasRenderingContext2D,
  zoom: number,
): void => {
  ctx.scale(zoom, zoom);
};
