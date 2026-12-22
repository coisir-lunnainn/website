import { defineConfig, fontProviders } from "astro/config";
import tailwind from "@tailwindcss/vite";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import emdash from "emdash/astro";
import { d1, r2 } from "@emdash-cms/cloudflare";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  output: "server",
  redirects: { "/admin": "/_emdash/admin" },
  integrations: [
    sitemap({ filter: (page) => !new URL(page).pathname.startsWith("/_emdash/") }),
    react(),
    emdash({
      database: d1({ binding: "DB" }),
      storage: r2({ binding: "MEDIA" }),
      maxUploadSize: 90 * 1024 * 1024,
      migrations: { runtime: "check", dev: "auto" }
    })
  ],
  site: "https://www.coisirlunnainn.org",
  adapter: cloudflare({
    imageService: "compile"
  }),
  vite: {
    plugins: [tailwind()],
    build: {
      rollupOptions: {
        external: ["cloudflare:email", "cloudflare:workers"]
      }
    },
    ssr: {
      external: ["node:os", "path", "cloudflare:workers"]
    }
  },
  fonts: [
    {
      name: "Newsreader",
      cssVariable: "--font-newsreader",
      provider: fontProviders.google(),
      fallbacks: ["serif"]
    }
  ]
});
