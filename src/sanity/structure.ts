import type { StructureResolver } from "sanity/structure";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { RocketIcon } from "@sanity/icons/Rocket";
import { LockIcon } from "@sanity/icons/Lock";

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("project").title("Projects").icon(RocketIcon),
      S.documentTypeListItem("post").title("Blogs").icon(DocumentTextIcon),
      S.documentTypeListItem("secret").title("Secrets").icon(LockIcon),
      // Automatically surface any other future document types at the root level
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !["project", "post", "secret"].includes(listItem.getId() || ""),
      ),
    ]);
