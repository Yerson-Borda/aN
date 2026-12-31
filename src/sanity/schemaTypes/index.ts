import { type SchemaTypeDefinition } from "sanity";
import { postType } from "./postType";
import { projectType } from "./projectType";
import { secretType } from "./secretType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [postType, projectType, secretType],
};
