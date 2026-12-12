// @ts-check
import { defineConfig } from "astro/config";

// The platform template origin. Baked at intake because the AISO artifacts
// carry absolute URLs; a member's own site re-bakes it at instantiation.
export default defineConfig({
  site: "https://templates.goosybear.ai",
  output: "static",
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
