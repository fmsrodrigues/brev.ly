import { db } from "@/infra/db";
import { schema } from "@/infra/db/schemas";
import { eq } from "drizzle-orm";

export async function deleteTestUrls({ originalUrl }: { originalUrl: string }) {
  await db
    .delete(schema.urls)
    .where(eq(schema.urls.originalUrl, originalUrl))
}
