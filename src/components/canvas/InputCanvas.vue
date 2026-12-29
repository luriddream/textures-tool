<script lang="ts" setup>
import { ref, watch } from "vue";

import { drawGridPattern } from "../../scripts/canvas/drawGridPattern";
import { drawSelection } from "../../scripts/canvas/drawSelection";
import { useStore } from "../../store";
import Canvas from "./Canvas.vue";

const store = useStore();
const canvas = ref<InstanceType<typeof Canvas>>();
const image = new Image();

// Image loading
image.onload = (): void => {
  canvas.value?.render();
};

watch(
  () => store.activeImage,
  (active) => {
    image.src = active?.data ?? "";
  },
  { immediate: true },
);

// Rendering
const draw = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
  drawGridPattern(ctx);

  if (image.src !== "") {
    ctx.drawImage(image, 64, 64);
  }

  if (store.activeRip) {
    drawSelection(ctx, store.activeRip.coordinates);
  }
};

watch(
  () => store.activeRip,
  () => canvas.value?.render(),
);
</script>

<template>
  <Canvas
    ref="canvas"
    v-model:center="store.inputPanelCenter"
    v-model:zoom="store.inputPanelZoom"
    :draw="draw"
  />
</template>
