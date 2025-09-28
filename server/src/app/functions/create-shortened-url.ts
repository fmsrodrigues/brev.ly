import { db } from "@/infra/db";
import { schema } from "@/infra/db/schemas";
import { type Either, makeLeft, makeRight } from "@/shared/either";
import { eq } from "drizzle-orm";
import { z } from "zod/v4";
import { EntityAlreadyExists } from "./errors/entity-already-exists";
import { InvalidShortenedUrl } from "./errors/invalid-shortened-url";

const createShortenedUrlInput = z.object({
  originalUrl: z.url(),
  shortenedUrl: z.string().min(1),
});

type CreateShortenedUrlInput = z.input<typeof createShortenedUrlInput>;

type CreateShortenedUrlOutput = {
  url: {
    originalUrl: string;
    shortenedUrl: string;
    id: string;
    accessCount: number;
    createdAt: Date;
  }
};

type CreateShortenedUrlErrors = EntityAlreadyExists | InvalidShortenedUrl;

export async function createShortenedUrl(input: CreateShortenedUrlInput): Promise<Either<CreateShortenedUrlErrors, CreateShortenedUrlOutput>> {
  const { originalUrl, shortenedUrl } = createShortenedUrlInput.parse(input);

  if (!(new RegExp("^[a-zA-Z0-9]+$").test(shortenedUrl))) {
    return makeLeft(new InvalidShortenedUrl());
  }

  const urls = await db
    .select()
    .from(schema.urls)
    .where(eq(schema.urls.shortenedUrl, shortenedUrl));

  if (urls[0]) {
    return makeLeft(new EntityAlreadyExists("urls"));
  }

  const url = await db
    .insert(schema.urls)
    .values({
      originalUrl: originalUrl,
      shortenedUrl: shortenedUrl,
      accessCount: 0
    })
    .returning();

  return makeRight({ url: url[0] });
}
