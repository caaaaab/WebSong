import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "/WebSong/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        how: resolve(__dirname, "how/index.html"),
        "wireshark-tutorial": resolve(__dirname, "wireshark-tutorial/index.html"),
      },
    },
  },
});