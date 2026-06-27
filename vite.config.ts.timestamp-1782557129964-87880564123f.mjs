// vite.config.ts
import path from "path";
import react from "file:///mnt/c/Users/jirok/OneDrive/playground/lp-factory/projects/WeatherApp/node_modules/@vitejs/plugin-react/dist/index.js";
import { defineConfig } from "file:///mnt/c/Users/jirok/OneDrive/playground/lp-factory/projects/WeatherApp/node_modules/vite/dist/node/index.js";
import viteImagemin from "file:///mnt/c/Users/jirok/OneDrive/playground/lp-factory/projects/WeatherApp/node_modules/@vheemstra/vite-plugin-imagemin/dist/index.js";
import imageminMozjpeg from "file:///mnt/c/Users/jirok/OneDrive/playground/lp-factory/projects/WeatherApp/node_modules/imagemin-mozjpeg/index.js";
import imageminPngquant from "file:///mnt/c/Users/jirok/OneDrive/playground/lp-factory/projects/WeatherApp/node_modules/imagemin-pngquant/index.js";
import imageminSvgo from "file:///mnt/c/Users/jirok/OneDrive/playground/lp-factory/projects/WeatherApp/node_modules/imagemin-svgo/index.js";
var __vite_injected_original_dirname = "/mnt/c/Users/jirok/OneDrive/playground/lp-factory/projects/WeatherApp";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    viteImagemin({
      plugins: {
        jpg: imageminMozjpeg({ quality: 80 }),
        png: imageminPngquant({ quality: [0.8, 0.9] }),
        svg: imageminSvgo()
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__vite_injected_original_dirname, "./src")
    }
  },
  server: {
    watch: {
      usePolling: true,
      interval: 300
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvbW50L2MvVXNlcnMvamlyb2svT25lRHJpdmUvcGxheWdyb3VuZC9scC1mYWN0b3J5L3Byb2plY3RzL1dlYXRoZXJBcHBcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9tbnQvYy9Vc2Vycy9qaXJvay9PbmVEcml2ZS9wbGF5Z3JvdW5kL2xwLWZhY3RvcnkvcHJvamVjdHMvV2VhdGhlckFwcC92aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vbW50L2MvVXNlcnMvamlyb2svT25lRHJpdmUvcGxheWdyb3VuZC9scC1mYWN0b3J5L3Byb2plY3RzL1dlYXRoZXJBcHAvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgcGF0aCBmcm9tIFwicGF0aFwiXG5pbXBvcnQgcmVhY3QgZnJvbSBcIkB2aXRlanMvcGx1Z2luLXJlYWN0XCJcbmltcG9ydCB7IGRlZmluZUNvbmZpZyB9IGZyb20gXCJ2aXRlXCJcbmltcG9ydCB2aXRlSW1hZ2VtaW4gZnJvbSBcIkB2aGVlbXN0cmEvdml0ZS1wbHVnaW4taW1hZ2VtaW5cIlxuaW1wb3J0IGltYWdlbWluTW96anBlZyBmcm9tIFwiaW1hZ2VtaW4tbW96anBlZ1wiXG5pbXBvcnQgaW1hZ2VtaW5QbmdxdWFudCBmcm9tIFwiaW1hZ2VtaW4tcG5ncXVhbnRcIlxuaW1wb3J0IGltYWdlbWluU3ZnbyBmcm9tIFwiaW1hZ2VtaW4tc3Znb1wiXG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XG4gIHBsdWdpbnM6IFtcbiAgICByZWFjdCgpLFxuICAgIHZpdGVJbWFnZW1pbih7XG4gICAgICBwbHVnaW5zOiB7XG4gICAgICAgIGpwZzogaW1hZ2VtaW5Nb3pqcGVnKHsgcXVhbGl0eTogODAgfSksXG4gICAgICAgIHBuZzogaW1hZ2VtaW5QbmdxdWFudCh7IHF1YWxpdHk6IFswLjgsIDAuOV0gfSksXG4gICAgICAgIHN2ZzogaW1hZ2VtaW5TdmdvKCksXG4gICAgICB9LFxuICAgIH0pLFxuICBdLFxuICByZXNvbHZlOiB7XG4gICAgYWxpYXM6IHtcbiAgICAgIFwiQFwiOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCBcIi4vc3JjXCIpLFxuICAgIH0sXG4gIH0sXG4gIHNlcnZlcjoge1xuICAgIHdhdGNoOiB7XG4gICAgICB1c2VQb2xsaW5nOiB0cnVlLFxuICAgICAgaW50ZXJ2YWw6IDMwMCxcbiAgICB9LFxuICB9LFxufSlcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBaVksT0FBTyxVQUFVO0FBQ2xaLE9BQU8sV0FBVztBQUNsQixTQUFTLG9CQUFvQjtBQUM3QixPQUFPLGtCQUFrQjtBQUN6QixPQUFPLHFCQUFxQjtBQUM1QixPQUFPLHNCQUFzQjtBQUM3QixPQUFPLGtCQUFrQjtBQU56QixJQUFNLG1DQUFtQztBQVF6QyxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixTQUFTO0FBQUEsSUFDUCxNQUFNO0FBQUEsSUFDTixhQUFhO0FBQUEsTUFDWCxTQUFTO0FBQUEsUUFDUCxLQUFLLGdCQUFnQixFQUFFLFNBQVMsR0FBRyxDQUFDO0FBQUEsUUFDcEMsS0FBSyxpQkFBaUIsRUFBRSxTQUFTLENBQUMsS0FBSyxHQUFHLEVBQUUsQ0FBQztBQUFBLFFBQzdDLEtBQUssYUFBYTtBQUFBLE1BQ3BCO0FBQUEsSUFDRixDQUFDO0FBQUEsRUFDSDtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ1AsT0FBTztBQUFBLE1BQ0wsS0FBSyxLQUFLLFFBQVEsa0NBQVcsT0FBTztBQUFBLElBQ3RDO0FBQUEsRUFDRjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sT0FBTztBQUFBLE1BQ0wsWUFBWTtBQUFBLE1BQ1osVUFBVTtBQUFBLElBQ1o7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
