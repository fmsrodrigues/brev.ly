import { db } from "@/infra/db";
import { schema } from "@/infra/db/schemas";
import { type Either, makeLeft, makeRight } from "@/shared/either";
import { eq } from "drizzle-orm";
import { z } from "zod/v4";
import { EntityNotFound } from "./errors/entity-not-found";

const getByShortenedUrlInput = z.object({
  url: z.string()
});

type GetByShortenedUrlInput = z.input<typeof getByShortenedUrlInput>;

type GetByShortenedUrlOutput = {
  url: {
    originalUrl: string;
    shortenedUrl: string;
    id: string;
    accessCount: number;
    createdAt: Date;
  }
};

export async function getByShortenedUrl(input: GetByShortenedUrlInput): Promise<Either<EntityNotFound, GetByShortenedUrlOutput>> {
  const { url } = getByShortenedUrlInput.parse(input);

  const urls = await db
    .select()
    .from(schema.urls)
    .where(eq(schema.urls.shortenedUrl, url));

  if (!urls[0]) {
    return makeLeft(new EntityNotFound('urls'));
  }

  return makeRight({ url: urls[0] });
}
