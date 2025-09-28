import { db } from "@/infra/db";
import { schema } from "@/infra/db/schemas";
import { fakerPT_BR as faker } from "@faker-js/faker";
import type { InferInsertModel } from "drizzle-orm";

export async function makeUrl(overrides?: Partial<InferInsertModel<typeof schema.urls>>) {
  const result = await db
    .insert(schema.urls)
    .values({
      originalUrl: `${faker.internet.url()}`,
      shortenedUrl: `${faker.string.uuid()}`,
      accessCount: faker.number.int({ min: 0 }),
      ...overrides,
    })
    .returning();

  return result[0];
}
