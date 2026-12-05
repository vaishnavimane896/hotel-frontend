import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = path.dirname(fileURLToPath(import.meta.url));

/** Replaces %SITE_URL% in index.html (canonical + Open Graph need an absolute URL). Set VITE_SITE_URL=https://your-domain.com */
function siteUrlPlugin(siteUrl, mode) {
  return {
    name: "dineflow-site-url",
    transformIndexHtml(html) {
      if (mode === "production" && !siteUrl) {
        console.warn("\n[seo] VITE_SITE_URL is not set: link-share previews (og:image) need an absolute URL. Example: VITE_SITE_URL=https://www.yourdomain.com\n");
      }
      return html.replaceAll("%SITE_URL%", siteUrl);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "");
  const apiTarget = env.VITE_DEV_API_TARGET || "http://localhost:5000";
  const siteUrl = (env.VITE_SITE_URL || "").replace(/\/$/, "");

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl, mode)],
    resolve: {
      alias: { "@": path.resolve(root, "src") },
    },
    server: {
      port: 5173,
      // Same-origin /api in development too, so cookies and CORS behave like production.
      proxy: { "/api": { target: apiTarget, changeOrigin: true } },
    },
    preview: {
      port: 4173,
      proxy: { "/api": { target: apiTarget, changeOrigin: true } },
    },
    build: {
      chunkSizeWarningLimit: 600,
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) return undefined;
            if (id.includes("recharts") || id.includes("d3-")) return "charts";
            if (id.includes("motion")) return "motion";
            if (id.includes("react-router") || id.includes("@remix-run")) return "router";
            if (id.includes("@tanstack") || id.includes("axios") || id.includes("zustand")) return "data";
            return undefined;
          },
        },
      },
    },
  };
});
