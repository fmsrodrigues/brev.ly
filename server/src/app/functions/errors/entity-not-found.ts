import { schema } from "@/infra/db/schemas";

export class EntityNotFound extends Error {
  constructor(entityName: keyof typeof schema) {
    super(`Entity of type '${entityName}' was not found`);
  }
}
