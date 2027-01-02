<script lang="ts" setup>
import { drawGridPattern } from "../../scripts/canvas/drawGridPattern";
import { useStore } from "../../store";
import Canvas from "./Canvas.vue";

const store = useStore();

const draw = (ctx: CanvasRenderingContext2D) => {
  drawGridPattern(ctx);
};
</script>

<template>
  <Canvas
    v-model:center="store.outputPanelCenter"
    v-model:zoom="store.outputPanelZoom"
    :draw="draw"
  />
</template>
