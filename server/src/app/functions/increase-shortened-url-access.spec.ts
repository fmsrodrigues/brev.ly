import { db } from "@/infra/db";
import { schema } from "@/infra/db/schemas";
import { isLeft, isRight, unwrapEither } from "@/shared/either";
import { makeUrl } from "@/test/factories/make-url";
import { deleteTestUrls } from "@/test/utils/delete-test-urls";
import { fakerPT_BR as faker } from "@faker-js/faker";
import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { EntityNotFound } from "./errors/entity-not-found";
import { getByShortenedUrl } from "./get-by-shortened-url";
import { increaseShortenedUrlAccess } from "./increase-shortened-url-access";

describe("increase shortened url access", () => {
  it("should be able to increase a shortened url access count", async () => {
    const urlPattern = `${faker.internet.url()}?test=${randomUUID()}`;

    const url = await makeUrl({ originalUrl: urlPattern, accessCount: 0 });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });

    const accessCountTarget = 5;
    let sut: Awaited<ReturnType<typeof increaseShortenedUrlAccess>>;
    for (let access = 0; access < accessCountTarget; access++) {
      sut = await increaseShortenedUrlAccess({ id: url.id })
    }

    expect(isRight(sut!)).toBe(true);

    if (isRight(sut!)) {
      expect(unwrapEither(sut).url.id).toEqual(url.id);
      expect(unwrapEither(sut).url.accessCount).toEqual(accessCountTarget);
    } else {
      throw new Error("Sut isLeft")
    }
  });

  it("should not be able to increase a shortened url access count that doesn't exists", async () => {
    const urlPattern = `${faker.internet.url()}?test=${randomUUID()}`;

    const url = await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });


    await db.delete(schema.urls).where(eq(schema.urls.id, url.id));
    const sut = await getByShortenedUrl({ url: url.shortenedUrl });

    expect(isLeft(sut)).toBe(true);

    await deleteTestUrls({ originalUrl: urlPattern });

    if (isLeft(sut)) {
      expect(unwrapEither(sut)).toStrictEqual(new EntityNotFound("urls"));
    } else {
      throw new Error("Sut isRight")
    }
  });
});
