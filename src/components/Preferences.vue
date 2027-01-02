<script setup lang="ts">
import { usePreferencesStore } from "../preferencesStore";
import Input from "./forms/Input.vue";

const preferences = usePreferencesStore();
</script>

<template>
  <dialog id="preferences" class="preferences" popover>
    <div class="preferences__header">Preferences</div>
    <Input
      v-model="preferences.ripHandleSize"
      label="Handle size"
      name="handleSize"
      suffix="px"
      min="8"
      max="128"
    />
  </dialog>
</template>

<style lang="scss" scoped>
@use "../styles/var";

.preferences {
  min-width: 350px;
  border: 1px solid var.$color-gray-light;
  padding: var.$spacing;

  &::backdrop {
    background: rgba(0, 0, 0, 0.25);
  }

  &__header {
    margin-bottom: var.$spacing;
  }
}
</style>
