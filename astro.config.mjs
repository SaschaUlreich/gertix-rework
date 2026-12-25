import { defineConfig } from "astro/config";

// SITE_URL / BASE_PATH are set by the GitHub Pages workflow (project pages live under /<repo>/).
export default defineConfig({
  site: process.env.SITE_URL || "https://gertix.studio",
  base: process.env.BASE_PATH || "/",
  trailingSlash: "always",
});
