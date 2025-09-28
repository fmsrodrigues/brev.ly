import { db } from "@/infra/db";
import { schema } from "@/infra/db/schemas";
import { type Either, makeRight } from "@/shared/either";
import { asc, count, desc, ilike } from "drizzle-orm";
import { z } from "zod/v4";

const listShortenedUrlsInput = z.object({
  searchQuery: z.string().optional(),
  sortBy: z.enum(["createdAt"]).optional(),
  sortDirection: z.enum(["asc", "desc"]).optional(),
  page: z.number().optional().default(1),
  pageSize: z.number().optional().default(20),
});

type ListShortenedUrlsInput = z.input<typeof listShortenedUrlsInput>;

type ListShortenedUrlsOutput = {
  urls: {
    originalUrl: string;
    shortenedUrl: string;
    id: string;
    accessCount: number;
    createdAt: Date;
  }[];
  total: number
};

export async function listShortenedUrls(input: ListShortenedUrlsInput): Promise<Either<never, ListShortenedUrlsOutput>> {
  const { searchQuery, sortBy, sortDirection, page, pageSize } = listShortenedUrlsInput.parse(input);

  const [urls, [{ total }]] = await Promise.all([
    db
      .select({
        id: schema.urls.id,
        originalUrl: schema.urls.originalUrl,
        shortenedUrl: schema.urls.shortenedUrl,
        accessCount: schema.urls.accessCount,
        createdAt: schema.urls.createdAt,
      })
      .from(schema.urls)
      .where(searchQuery ? ilike(schema.urls.originalUrl, `%${searchQuery}%`) : undefined)
      .orderBy(fields => {
        if (sortBy && sortDirection === "asc") {
          return asc(fields[sortBy]);
        }

        if (sortBy && sortDirection === "desc") {
          return desc(fields[sortBy]);
        }

        return desc(fields.id);
      })
      .offset((page - 1) * pageSize)
      .limit(pageSize),

    db
      .select({ total: count(schema.urls.id) })
      .from(schema.urls)
      .where(searchQuery ? ilike(schema.urls.originalUrl, `%${searchQuery}%`) : undefined)
  ])

  return makeRight({ urls, total });
}
