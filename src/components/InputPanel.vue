<script setup lang="ts">
import { ref } from "vue";

import { useStore } from "../store";
import InputCanvas from "./canvas/InputCanvas.vue";
import Panel from "./layout/Panel.vue";
import Button from "./ui/Button.vue";
import Empty from "./ui/Empty.vue";
import Key from "./ui/Key.vue";

const store = useStore();
const inputCanvas = ref<InstanceType<typeof InputCanvas>>();
</script>

<template>
  <Panel>
    <template #header>
      <span>Input</span>
      <Button @click="inputCanvas?.fitView()">Fit View</Button>
    </template>

    <Empty v-if="store.images.length <= 0">
      Add images using the <Key>+</Key> button on the left or drop them
      anywhere.
    </Empty>
    <div v-else class="input__body">
      <InputCanvas ref="inputCanvas" />
    </div>

    <template #footer>
      <div>Zoom: {{ (store.inputPanelZoom * 100).toFixed(0) }}%</div>
      <div>
        Center:
        {{ store.inputPanelCenter[0].toFixed(0) }},
        {{ store.inputPanelCenter[1].toFixed(0) }}
      </div>
    </template>
  </Panel>
</template>

<style lang="scss" scoped>
@use "../styles/var";

.input {
  &__body {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
