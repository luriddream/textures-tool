<script lang="ts" setup>
import { onMounted, onUnmounted, ref, watch } from "vue";

import { useCanvasViewport } from "../../composables/useCanvasViewport";
import type { Coordinate } from "../../interfaces/Rip";
import { resizeCanvas } from "../../scripts/canvas/resizeCanvas";

const { draw } = defineProps<{
  draw: (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => void;
}>();

const center = defineModel<Coordinate>("center", { default: () => [0, 0] });
const zoom = defineModel<number>("zoom", { default: 1 });

const canvas = ref<HTMLCanvasElement>();
const viewport = useCanvasViewport(center, zoom);

const render = () => {
  const ctx = canvas.value?.getContext("2d");
  if (!canvas.value || !ctx) return;

  resizeCanvas(canvas.value, ctx);

  ctx.translate(canvas.value.clientWidth / 2, canvas.value.clientHeight / 2);
  ctx.scale(zoom.value, zoom.value);
  ctx.translate(-center.value[0], -center.value[1]);

  draw(canvas.value, ctx);
};

defineExpose({ render });
const observer = new ResizeObserver(render);

watch([zoom, center], render);

onMounted(() => {
  observer.observe(canvas.value!);
  render();
});
onUnmounted(() => observer.disconnect());
</script>

<template>
  <div class="canvas">
    <canvas ref="canvas" v-on="viewport"></canvas>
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
