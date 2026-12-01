import { defineConfig } from "cf/config"

export default defineConfig({
  worker: {
    name: "docs",
    compatibilityDate: "2025-08-05",
    assets: {
      notFoundHandling: "404-page",
    },
  },
})
