import { isLeft, isRight, unwrapEither } from "@/shared/either";
import { makeUrl } from "@/test/factories/make-url";
import { deleteTestUrls } from "@/test/utils/delete-test-urls";
import { fakerPT_BR as faker } from "@faker-js/faker";
import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { createShortenedUrl } from "./create-shortened-url";
import { EntityAlreadyExists } from "./errors/entity-already-exists";
import { InvalidShortenedUrl } from "./errors/invalid-shortened-url";

describe("create shortened url", () => {
  it("should be able to create a shortened url", async () => {
    const originalUrl = `${faker.internet.url()}?test=${randomUUID()}`;
    const shortenedUrl = `${faker.string.alphanumeric()}`;

    const sut = await createShortenedUrl({
      originalUrl,
      shortenedUrl
    });

    expect(isRight(sut)).toBe(true);

    if (isRight(sut)) {
      expect(unwrapEither(sut).url.id).toBeTruthy();
      expect(unwrapEither(sut).url.originalUrl).toEqual(originalUrl);
      expect(unwrapEither(sut).url.shortenedUrl).toEqual(shortenedUrl);
      expect(unwrapEither(sut).url.accessCount).toEqual(0);
    } else {
      throw new Error("Sut isLeft")
    }

    await deleteTestUrls({ originalUrl });
  });

  it("should not be able to create a shortened url with a non-alphanumeric value", async () => {
    const originalUrl = `${faker.internet.url()}?test=${randomUUID()}`;
    const shortenedUrl = `${faker.internet.username()}/test`;

    const sut = await createShortenedUrl({
      originalUrl,
      shortenedUrl
    });

    expect(isLeft(sut)).toBe(true);

    if (isLeft(sut)) {
      expect(unwrapEither(sut)).toStrictEqual(new InvalidShortenedUrl());
    } else {
      throw new Error("Sut isRight")
    }

    await deleteTestUrls({ originalUrl });
  });

  it("should not be able to create a shortened url with the same value as an existing one", async () => {
    const originalUrl = `${faker.internet.url()}?test=${randomUUID()}`;
    const shortenedUrl = `${faker.string.alphanumeric()}`;

    await makeUrl({ originalUrl, shortenedUrl });

    const sut = await createShortenedUrl({
      originalUrl,
      shortenedUrl
    });

    expect(isLeft(sut)).toBe(true);

    if (isLeft(sut)) {
      expect(unwrapEither(sut)).toStrictEqual(new EntityAlreadyExists("urls"));
    } else {
      throw new Error("Sut isRight")
    }

    await deleteTestUrls({ originalUrl });
  });
});
