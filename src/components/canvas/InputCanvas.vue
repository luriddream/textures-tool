<script lang="ts" setup>
import { onMounted, ref, watch } from "vue";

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

const loadActiveImage = async (): Promise<void> => {
  image.src = store.activeImage ? store.activeImage.data : "";
};

onMounted(() => loadActiveImage());
watch(
  () => store.activeImageId,
  () => loadActiveImage(),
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

watch([() => store.inputPanelZoom, () => store.activeRipId], () =>
  canvas.value?.render(),
);
</script>

<template>
  <Canvas ref="canvas" :draw="draw" :zoom="store.inputPanelZoom" />
</template>
