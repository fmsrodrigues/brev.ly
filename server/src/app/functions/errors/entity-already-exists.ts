import { schema } from "@/infra/db/schemas";

export class EntityAlreadyExists extends Error {
  constructor(entityName: keyof typeof schema) {
    super(`Entity of type '${entityName}' already exists`);
  }
}
