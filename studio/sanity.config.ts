import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

const projectId = "yzxxox6a";
const dataset = "production";

export default defineConfig({
  name: "autoslub",
  title: "AutoSlub — Panel administracyjny",

  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Zawartość strony")
          .items([
            S.listItem()
              .title("Ustawienia firmy")
              .id("ustawieniaFirmy")
              .child(
                S.document()
                  .schemaType("ustawieniaFirmy")
                  .documentId("ustawieniaFirmy")
              ),
            S.divider(),
            S.documentTypeListItem("pakietCennikowy").title("Pakiety cenowe"),
            S.documentTypeListItem("zdjecieGalerii").title("Galeria zdjec"),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
