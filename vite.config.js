import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 550,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/@react-three/drei")) {
            return "react-three-drei";
          }

          if (id.includes("node_modules/@react-three/fiber")) {
            return "react-three-fiber";
          }

          if (id.includes("node_modules/three-stdlib")) {
            return "three-stdlib";
          }

          if (id.includes("node_modules/three/src/renderers/shaders")) {
            return "three-shaders";
          }

          if (id.includes("node_modules/three/src/renderers/webgl")) {
            return "three-webgl";
          }

          if (id.includes("node_modules/three/src/renderers")) {
            return "three-renderer-core";
          }

          if (
            id.includes("node_modules/three/src/core") ||
            id.includes("node_modules/three/src/cameras") ||
            id.includes("node_modules/three/src/geometries") ||
            id.includes("node_modules/three/src/lights") ||
            id.includes("node_modules/three/src/materials") ||
            id.includes("node_modules/three/src/math") ||
            id.includes("node_modules/three/src/objects") ||
            id.includes("node_modules/three/src/scenes")
          ) {
            return "three-scene-core";
          }

          if (id.includes("node_modules/three")) {
            return "three-support";
          }

          if (
            id.includes("node_modules/its-fine") ||
            id.includes("node_modules/maath") ||
            id.includes("node_modules/meshline") ||
            id.includes("node_modules/suspend-react") ||
            id.includes("node_modules/tunnel-rat") ||
            id.includes("node_modules/use-sync-external-store") ||
            id.includes("node_modules/zustand")
          ) {
            return "r3f-support";
          }


          return undefined;
        },
      },
    },
  },
  plugins: [react()],
});
