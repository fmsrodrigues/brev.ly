import { db } from "@/infra/db";
import { schema } from "@/infra/db/schemas";
import { type Either, makeLeft, makeRight } from "@/shared/either";
import { eq } from "drizzle-orm";
import { z } from "zod/v4";
import { EntityNotFound } from "./errors/entity-not-found";

const increaseShortenedUrlAccessInput = z.object({
  id: z.uuidv7(),
});

type IncreaseShortenedUrlAccessInput = z.input<typeof increaseShortenedUrlAccessInput>;

type IncreaseShortenedUrlAccessOutput = {
  url: {
    originalUrl: string;
    shortenedUrl: string;
    id: string;
    accessCount: number;
    createdAt: Date;
  }
};

export async function increaseShortenedUrlAccess(input: IncreaseShortenedUrlAccessInput): Promise<Either<EntityNotFound, IncreaseShortenedUrlAccessOutput>> {
  const { id } = increaseShortenedUrlAccessInput.parse(input);

  const urls = await db
    .select()
    .from(schema.urls)
    .where(eq(schema.urls.id, id));

  if (!urls[0]) {
    return makeLeft(new EntityNotFound("urls"));
  }

  const url = await db
    .update(schema.urls)
    .set({ accessCount: urls[0].accessCount + 1 })
    .where(eq(schema.urls.id, id))
    .returning();

  return makeRight({ url: url[0] });
}
