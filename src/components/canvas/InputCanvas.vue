<script lang="ts" setup>
import { onMounted, ref, watch } from "vue";

import { drawGridPattern } from "../../scripts/canvas/drawGridPattern";
import { useStore } from "../../store";
import Canvas from "./Canvas.vue";

const store = useStore();
const canvas = ref<InstanceType<typeof Canvas>>();
const image = new Image();

// Image loading
image.onload = (): void => {
  canvas.value?.render();
};

const loadImage = async (): Promise<void> => {
  const activeImage = store.images.find(
    (image) => image.id === store.activeImageId,
  );

  image.src = activeImage ? activeImage.data : "";
};

onMounted(() => loadImage());
watch(
  () => store.activeImageId,
  () => loadImage(),
);

// Rendering
const draw = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
  drawGridPattern(ctx);

  if (image.src !== "") {
    ctx.drawImage(image, 32, 32);
  }
};

watch(
  () => store.inputPanelZoom,
  () => canvas.value?.render(),
);
</script>

<template>
  <Canvas ref="canvas" :draw="draw" :zoom="store.inputPanelZoom" />
</template>
