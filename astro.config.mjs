import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://your-domain.com", // 👈 đổi thành domain thật
  integrations: [
    tailwind(),
    sitemap(),

  ],
  output: "static", // static site, deploy Vercel/Netlify free
});
