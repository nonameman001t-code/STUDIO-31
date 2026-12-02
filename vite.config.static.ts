// Build config for a static, GitHub-Pages-ready export.
//
// Produces plain HTML/CSS/JS in `dist-static/client/` — no server needed.
// Default output uses relative paths, so the folder works at any URL depth:
// a site root, https://user.github.io/repo/, or a custom domain.
//
// To pin an absolute base instead, e.g. for a project site:
//   PAGES_BASE=/studio31 bun run build:static
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const base = process.env.PAGES_BASE || "./";
const routerBase = base === "./" ? "" : base;

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    router: { basepath: routerBase },
    prerender: {
      enabled: true,
      crawlLinks: false,
      autoSubfolderIndex: false,
    },
  },
  nitro: false,
  vite: {
    base,
    build: { outDir: "dist-static" },
  },
});
