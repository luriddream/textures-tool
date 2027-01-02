import { defineStore } from "pinia";
import { ref } from "vue";

export const usePreferencesStore = defineStore(
  "preferences",
  () => ({
    ripHandleSize: ref<number>(32),
  }),
  {
    persist: true,
  },
);
