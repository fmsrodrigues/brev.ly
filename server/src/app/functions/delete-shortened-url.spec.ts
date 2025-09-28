import { isLeft, isRight, unwrapEither } from "@/shared/either";
import { makeUrl } from "@/test/factories/make-url";
import { deleteTestUrls } from "@/test/utils/delete-test-urls";
import { fakerPT_BR as faker } from "@faker-js/faker";
import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { deleteShortenedUrl } from "./delete-shortened-url";
import { EntityNotFound } from "./errors/entity-not-found";

describe("delete shortened url", () => {
  it("should be able to delete a shortened url", async () => {
    const urlPattern = `${faker.internet.url()}?test=${randomUUID()}`;

    const url = await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });

    const sut = await deleteShortenedUrl({ id: url.id });

    expect(isRight(sut)).toBe(true);

    await deleteTestUrls({ originalUrl: urlPattern });

    if (isRight(sut)) {
      expect(unwrapEither(sut).url.id).toEqual(url.id);
    } else {
      throw new Error("Sut isLeft")
    }
  });

  it("should not be able to delete a shortened url that doesn't exists", async () => {
    const urlPattern = `${faker.internet.url()}?test=${randomUUID()}`;

    const url = await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });
    await makeUrl({ originalUrl: urlPattern });

    await deleteShortenedUrl({ id: url.id });
    const sut = await deleteShortenedUrl({ id: url.id });

    expect(isLeft(sut)).toBe(true);

    await deleteTestUrls({ originalUrl: urlPattern });

    if (isLeft(sut)) {
      expect(unwrapEither(sut)).toStrictEqual(new EntityNotFound("urls"));
    } else {
      throw new Error("Sut isRight")
    }
  });
});
