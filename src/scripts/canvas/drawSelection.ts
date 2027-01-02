import type { Coordinate } from "../../interfaces/Coordinate";
import { usePreferencesStore } from "../../preferencesStore";

const outlineColor = "rgba(59, 130, 246, 0.8)";

export const drawSelection = (
  ctx: CanvasRenderingContext2D,
  coordinates: [Coordinate, Coordinate, Coordinate, Coordinate],
): void => {
  ctx.beginPath();

  ctx.moveTo(coordinates[0][0], coordinates[0][1]);
  ctx.lineTo(coordinates[1][0], coordinates[1][1]);
  ctx.lineTo(coordinates[2][0], coordinates[2][1]);
  ctx.lineTo(coordinates[3][0], coordinates[3][1]);
  ctx.lineTo(coordinates[0][0], coordinates[0][1]);

  ctx.lineWidth = 2;
  ctx.strokeStyle = outlineColor;

  ctx.stroke();

  drawHandle(ctx, coordinates[0]);
  drawHandle(ctx, coordinates[1]);
  drawHandle(ctx, coordinates[2]);
  drawHandle(ctx, coordinates[3]);
};

const drawHandle = (
  ctx: CanvasRenderingContext2D,
  coordinates: Coordinate,
): void => {
  const store = usePreferencesStore();
  const handleSize = store.ripHandleSize;

  ctx.strokeRect(
    coordinates[0] - handleSize / 2,
    coordinates[1] - handleSize / 2,
    handleSize,
    handleSize,
  );
};
