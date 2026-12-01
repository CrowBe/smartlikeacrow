import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "smartlikeacrow",
    compatibilityDate: "2026-11-01",
    entrypoint: "./src/index.ts",
    domains: ["smartlikeacrow.com", "www.smartlikeacrow.com"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
      runWorkerFirst: true,
    },
    env: {
      ASSETS: bindings.assets(),
    },
    observability: {
      enabled: true,
    },
  },
});
