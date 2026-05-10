import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import sanity from "@astrojs/sanity";

export default defineConfig({
  site: "https://your-domain.com", // 👈 đổi thành domain thật
  integrations: [
    tailwind(),
    sitemap(),
    sanity({
      projectId: import.meta.env.SANITY_PROJECT_ID,
      dataset: import.meta.env.SANITY_DATASET || "production",
      useCdn: true,
    }),
  ],
  output: "static", // static site, deploy Vercel/Netlify free
});
