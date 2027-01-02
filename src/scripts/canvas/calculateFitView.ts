import type { Coordinate } from "../../interfaces/Coordinate";
import type { Viewport } from "../../interfaces/Viewport";

const margin: number = 16;

export const calculateFitView = (
  imageWidth: number,
  imageHeight: number,
  canvasWidth: number,
  canvasHeight: number,
): Viewport => {
  if (imageWidth <= 0 || imageHeight <= 0) {
    return { center: [0, 0], zoom: 1 };
  }

  const center: Coordinate = [imageWidth / 2, imageHeight / 2];
  const availableWidth = canvasWidth - margin * 2;
  const availableHeight = canvasHeight - margin * 2;

  if (availableWidth <= 0 || availableHeight <= 0) {
    return { center, zoom: 1 };
  }

  const zoom = Math.min(
    availableWidth / imageWidth,
    availableHeight / imageHeight,
  );

  return { center, zoom };
};
