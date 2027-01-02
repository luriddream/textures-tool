import type { Coordinate } from "../../interfaces/Coordinate";

export const getCursorCoordinates = (
  canvas: HTMLCanvasElement,
  event: MouseEvent,
  zoom: number,
): Coordinate => {
  const rect = canvas.getBoundingClientRect();

  return [
    Math.round((event.clientX - rect.left) / zoom),
    Math.round((event.clientY - rect.top) / zoom),
  ];
};
