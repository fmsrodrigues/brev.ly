import { db } from "@/infra/db";
import { schema } from "@/infra/db/schemas";
import { type Either, makeLeft, makeRight } from "@/shared/either";
import { eq } from "drizzle-orm";
import { z } from "zod/v4";
import { EntityNotFound } from "./errors/entity-not-found";

const deleteShortenedUrlInput = z.object({
  id: z.uuidv7()
});

type DeleteShortenedUrlInput = z.input<typeof deleteShortenedUrlInput>;

type DeleteShortenedUrlOutput = {
  url: {
    originalUrl: string;
    shortenedUrl: string;
    id: string;
    accessCount: number;
    createdAt: Date;
  }
};

export async function deleteShortenedUrl(input: DeleteShortenedUrlInput): Promise<Either<EntityNotFound, DeleteShortenedUrlOutput>> {
  const { id } = deleteShortenedUrlInput.parse(input);

  const urls = await db
    .select()
    .from(schema.urls)
    .where(eq(schema.urls.id, id));

  if (!urls[0]) {
    return makeLeft(new EntityNotFound('urls'));
  }

  await db
    .delete(schema.urls)
    .where(eq(schema.urls.id, id));

  return makeRight({ url: urls[0] });
}
