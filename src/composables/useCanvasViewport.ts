import type { Ref } from "vue";

import type { Coordinate } from "../interfaces/Coordinate";

export const useCanvasViewport = (
  center: Ref<Coordinate>,
  zoom: Ref<number>,
): {
  mousedown: (event: MouseEvent) => void;
  mouseup: () => void;
  mouseleave: () => void;
  mousemove: (event: MouseEvent) => void;
  wheel: (event: WheelEvent) => void;
} => {
  let lastPosition: Coordinate | undefined;

  const stop = (): void => {
    lastPosition = undefined;
  };

  return {
    mousedown: (event: MouseEvent): void => {
      lastPosition = [event.clientX, event.clientY];
    },
    mouseup: stop,
    mouseleave: stop,
    mousemove: (event: MouseEvent): void => {
      if (!lastPosition) {
        return;
      }

      center.value = [
        center.value[0] - (event.clientX - lastPosition[0]) / zoom.value,
        center.value[1] - (event.clientY - lastPosition[1]) / zoom.value,
      ];
      lastPosition = [event.clientX, event.clientY];
    },
    wheel: (event: WheelEvent): void => {
      event.preventDefault();

      const newZoom = Math.max(
        0.1,
        Math.min(5, zoom.value * Math.exp(-event.deltaY * 0.001)),
      );
      if (newZoom === zoom.value) {
        return;
      }

      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const scale = 1 / zoom.value - 1 / newZoom;

      center.value = [
        center.value[0] + (event.clientX - rect.left - rect.width / 2) * scale,
        center.value[1] + (event.clientY - rect.top - rect.height / 2) * scale,
      ];
      zoom.value = newZoom;
    },
  };
};
