import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },
  optimizeDeps: {
    include: ["@odoo/owl","@odoo/o-spreadsheet", "bootstrap"],
  },
  server: {
    port: 8081,
    hot: true
  }
});
