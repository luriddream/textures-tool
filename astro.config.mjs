// @ts-check
import vue from "@astrojs/vue";
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  srcDir: "./astro",
  publicDir: "./src/assets",
  prerenderConflictBehavior: "error",
  integrations: [vue()],
  fonts: [
    {
      provider: fontProviders.bunny(),
      name: "Instrument Serif",
      cssVariable: "--font-base",
      styles: ["normal"],
      weights: ["400"],
      fallbacks: ["serif"],
      subsets: ["latin"],
    },
  ],
});
