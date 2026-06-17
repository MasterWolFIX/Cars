import { defineCliConfig } from "sanity/cli";

// Replace "placeholder" with your actual Sanity projectId after running: npx sanity@latest login
const projectId = "yzxxox6a";
const dataset = "production";

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  studioHost: "autoslub",
});
