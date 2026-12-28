<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from "vue";

import { getCursorCoordinates } from "../../scripts/canvas/getCursorCoordinates";
import { resizeCanvas } from "../../scripts/canvas/resizeCanvas";
import { scaleCanvas } from "../../scripts/canvas/scaleCavas";

const { draw, zoom = 1 } = defineProps<{
  draw: (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => void;
  zoom?: number;
}>();

const container = ref<HTMLElement>();
const canvas = ref<HTMLCanvasElement>();
let ctx: CanvasRenderingContext2D | null;

const render = () => {
  if (!container.value || !canvas.value || !ctx) {
    return;
  }

  resizeCanvas(container.value, canvas.value, ctx);
  scaleCanvas(ctx, zoom);

  draw(canvas.value, ctx);
};

defineExpose({ render });
const observer = new ResizeObserver(render);

onMounted(() => {
  ctx = canvas.value?.getContext("2d") ?? null;
  observer.observe(container.value!);

  render();
});
onUnmounted(() => observer?.disconnect());

const onMouseDown = (event: MouseEvent) => {
  if (!canvas.value) {
    return;
  }

  const coordinates = getCursorCoordinates(canvas.value, event, zoom);
  console.log("Mouse down: " + coordinates);
};
</script>

<template>
  <div ref="container" class="canvas">
    <canvas ref="canvas" @mousedown="onMouseDown"></canvas>
  </div>
</template>

<style lang="scss" scoped>
.canvas {
  height: 100%;
  width: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  position: relative;

  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    image-rendering: crisp-edges;
    image-rendering: -moz-crisp-edges;
  }
}
</style>
