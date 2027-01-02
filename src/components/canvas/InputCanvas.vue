<script lang="ts" setup>
import { ref, watch } from "vue";

import { calculateFitView } from "../../scripts/canvas/calculateFitView";
import { drawGridPattern } from "../../scripts/canvas/drawGridPattern";
import { drawSelection } from "../../scripts/canvas/drawSelection";
import { useStore } from "../../store";
import Canvas from "./Canvas.vue";

const store = useStore();
const canvas = ref<InstanceType<typeof Canvas>>();
const image = new Image();

image.onload = (): void => {
  canvas.value?.render();
  fitView();
};

const fitView = (): void => {
  const canvasElment = canvas.value?.canvas;
  if (!canvasElment || image.naturalWidth <= 0 || image.naturalHeight <= 0) {
    return;
  }

  const { center, zoom } = calculateFitView(
    image.naturalWidth,
    image.naturalHeight,
    canvasElment.clientWidth,
    canvasElment.clientHeight,
  );

  store.inputPanelCenter = center;
  store.inputPanelZoom = zoom;
};

const draw = (ctx: CanvasRenderingContext2D) => {
  drawGridPattern(ctx);

  if (image.src !== "") {
    ctx.drawImage(image, 0, 0);
  }

  if (store.activeRip) {
    drawSelection(ctx, store.activeRip.coordinates);
  }
};

watch(
  () => store.activeImage,
  (active) => {
    image.src = active?.data ?? "";
  },
  { immediate: true },
);

watch(
  () => store.activeRip,
  () => canvas.value?.render(),
  { deep: true },
);

defineExpose({ fitView });
</script>

<template>
  <Canvas
    ref="canvas"
    v-model:center="store.inputPanelCenter"
    v-model:zoom="store.inputPanelZoom"
    :draw="draw"
  />
</template>
