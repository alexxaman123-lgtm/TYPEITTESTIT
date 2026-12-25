import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";

/** Small pieces that every page needs travel together instead of in ten separate files. */
const together = { groups: [
  { name: "base", test: /node_modules[\\/](preact|@astrojs)[\\/]|preload-helper/ },
  { name: "scene", test: /src[\\/](scene[\\/]|chrome[\\/](gl|fluid|liquid|wake)\.ts|lib[\\/]quiet\.ts|components[\\/]goat-shape)/ },
  { name: "engine", test: /src[\\/]engine[\\/]/ },
] };

export default defineConfig({
  site: "https://typeittestit.com",
  integrations: [preact({ compat: true })],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  vite: {
    environments: { client: { build: { rolldownOptions: { output: { codeSplitting: together } } } } },
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname,
      },
    },
  },
});
