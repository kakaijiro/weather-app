import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import viteImagemin from "@vheemstra/vite-plugin-imagemin"
import imageminMozjpeg from "imagemin-mozjpeg"
import imageminPngquant from "imagemin-pngquant"
import imageminSvgo from "imagemin-svgo"

export default defineConfig({
  plugins: [
    react(),
    viteImagemin({
      plugins: {
        jpg: imageminMozjpeg({ quality: 80 }),
        png: imageminPngquant({ quality: [0.8, 0.9] }),
        svg: imageminSvgo(),
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
