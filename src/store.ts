import { defineStore } from "pinia";
import { computed, ref } from "vue";

import { OutputTab } from "./enums/OutputTab";
import { SettingsTab } from "./enums/SettingsTab";
import { createId } from "./helpers/createId";
import type { Coordinate } from "./interfaces/Coordinate";
import type { Image } from "./interfaces/Image";
import type { Rip } from "./interfaces/Rip";

export const useStore = defineStore(
  "project",
  () => {
    const activeImageId = ref<number>();
    const activeRipId = ref<number>();

    const activeOutputTab = ref<OutputTab>(OutputTab.atlas);
    const activeSettingsTab = ref<SettingsTab>(SettingsTab.atlas);

    const inputPanelCenter = ref<Coordinate>([0, 0]);
    const outputPanelCenter = ref<Coordinate>([0, 0]);

    const inputPanelZoom = ref<number>(1);
    const outputPanelZoom = ref<number>(1);

    const atlasPadding = ref<number>(0);

    const images = ref<Image[]>([]);
    const rips = ref<Rip[]>([]);

    const activeImage = computed(() =>
      images.value.find((image) => image.id === activeImageId.value),
    );
    const activeRip = computed(() =>
      rips.value.find((rip) => rip.id === activeRipId.value),
    );

    const addImage = (image: Omit<Image, "id">): void => {
      const id = createId(images);
      images.value.push({ id, ...image });
      activeImageId.value = id;
      activeRipId.value = undefined;
    };

    const removeImage = (id: number): void => {
      for (const rip of rips.value) {
        if (rip.imageId !== id) {
          continue;
        }
        if (activeRipId.value === rip.id) {
          activeRipId.value = undefined;
        }
        removeRip(rip.id);
      }
      images.value = images.value.filter((image) => image.id !== id);
      activeImageId.value = undefined;
    };

    const setActiveImage = (id: number): void => {
      if (images.value.find((item) => item.id === id) !== undefined) {
        activeImageId.value = id;
        activeRipId.value = rips.value.find((rip) => rip.imageId === id)?.id;
      } else {
        activeImageId.value = undefined;
      }
    };

    const addRip = (): void => {
      if (activeImageId.value === undefined) {
        window.alert("Cannot add rip without active image.");
        return;
      }

      const id = createId(rips);
      rips.value.push({
        id,
        imageId: activeImageId.value,
        name: `Rip ${id}`,
        height: 256,
        width: 256,
        coordinates: [
          [0, 0],
          [150, 0],
          [256, 300],
          [0, 256],
        ],
      });
      activeRipId.value = id;
    };

    const removeRip = (id: number): void => {
      rips.value = rips.value.filter((rip) => rip.id !== id);
    };

    const setActiveRip = (id: number): void => {
      const rip = rips.value.find((item) => item.id === id);

      if (rip !== undefined) {
        activeRipId.value = id;
        activeImageId.value = rip.imageId;
      } else {
        activeRipId.value = undefined;
      }
    };

    return {
      // Active elements
      activeImageId,
      activeRipId,

      // Active tabs
      activeOutputTab,
      activeSettingsTab,

      // Canvas options
      inputPanelCenter,
      outputPanelCenter,
      inputPanelZoom,
      outputPanelZoom,

      // Atlas settings
      atlasPadding,

      // Images
      images,
      addImage,
      removeImage,
      setActiveImage,

      // Rips
      rips,
      addRip,
      removeRip,
      setActiveRip,

      // Computed
      activeImage,
      activeRip,
    };
  },
  {
    persist: true,
  },
);
