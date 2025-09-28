import { isRight, unwrapEither } from "@/shared/either";
import { makeUrl } from "@/test/factories/make-url";
import { deleteTestUrls } from "@/test/utils/delete-test-urls";
import { fakerPT_BR as faker } from "@faker-js/faker";
import dayjs from "dayjs";
import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { listShortenedUrls } from "./list-shortened-urls";

describe("list shortened urls", () => {
  it("should be able to list the shortened urls", async () => {
    const urlPattern = `${faker.internet.url()}?test=${randomUUID()}`;

    const url1 = await makeUrl({ originalUrl: urlPattern });
    const url2 = await makeUrl({ originalUrl: urlPattern });
    const url3 = await makeUrl({ originalUrl: urlPattern });
    const url4 = await makeUrl({ originalUrl: urlPattern });
    const url5 = await makeUrl({ originalUrl: urlPattern });

    const sut = await listShortenedUrls({ searchQuery: urlPattern });

    expect(isRight(sut)).toBe(true);
    expect(unwrapEither(sut).total).toEqual(5);
    expect(unwrapEither(sut).urls).toEqual([
      expect.objectContaining({ id: url5.id }),
      expect.objectContaining({ id: url4.id }),
      expect.objectContaining({ id: url3.id }),
      expect.objectContaining({ id: url2.id }),
      expect.objectContaining({ id: url1.id }),
    ]);

    await deleteTestUrls({ originalUrl: urlPattern });
  });

  it("should be able to list paginated shortened urls", async () => {
    const urlPattern = `${faker.internet.url()}?test=${randomUUID()}`;

    const url1 = await makeUrl({ originalUrl: urlPattern });
    const url2 = await makeUrl({ originalUrl: urlPattern });
    const url3 = await makeUrl({ originalUrl: urlPattern });
    const url4 = await makeUrl({ originalUrl: urlPattern });
    const url5 = await makeUrl({ originalUrl: urlPattern });

    let sut = await listShortenedUrls({
      searchQuery: urlPattern,
      page: 1,
      pageSize: 3,
    });

    expect(isRight(sut)).toBe(true);
    expect(unwrapEither(sut).total).toEqual(5);
    expect(unwrapEither(sut).urls).toEqual([
      expect.objectContaining({ id: url5.id }),
      expect.objectContaining({ id: url4.id }),
      expect.objectContaining({ id: url3.id }),
    ]);

    sut = await listShortenedUrls({
      searchQuery: urlPattern,
      page: 2,
      pageSize: 3,
    });

    expect(isRight(sut)).toBe(true);
    expect(unwrapEither(sut).total).toEqual(5);
    expect(unwrapEither(sut).urls).toEqual([expect.objectContaining({ id: url2.id }), expect.objectContaining({ id: url1.id })]);

    await deleteTestUrls({ originalUrl: urlPattern });
  });

  it("should be able to list sorted shortened urls", async () => {
    const urlPattern = `${faker.internet.url()}?test=${randomUUID()}`;

    const url1 = await makeUrl({ originalUrl: urlPattern, createdAt: new Date() });
    const url2 = await makeUrl({ originalUrl: urlPattern, createdAt: dayjs().subtract(1, "days").toDate() });
    const url3 = await makeUrl({ originalUrl: urlPattern, createdAt: dayjs().subtract(2, "days").toDate() });
    const url4 = await makeUrl({ originalUrl: urlPattern, createdAt: dayjs().subtract(3, "days").toDate() });
    const url5 = await makeUrl({ originalUrl: urlPattern, createdAt: dayjs().subtract(4, "days").toDate() });

    let sut = await listShortenedUrls({
      searchQuery: urlPattern,
      sortBy: "createdAt",
      sortDirection: "desc",
    });

    expect(isRight(sut)).toBe(true);
    expect(unwrapEither(sut).total).toEqual(5);
    expect(unwrapEither(sut).urls).toEqual([
      expect.objectContaining({ id: url1.id }),
      expect.objectContaining({ id: url2.id }),
      expect.objectContaining({ id: url3.id }),
      expect.objectContaining({ id: url4.id }),
      expect.objectContaining({ id: url5.id }),
    ]);

    sut = await listShortenedUrls({
      searchQuery: urlPattern,
      sortBy: "createdAt",
      sortDirection: "asc",
    });

    expect(isRight(sut)).toBe(true);
    expect(unwrapEither(sut).total).toEqual(5);
    expect(unwrapEither(sut).urls).toEqual([
      expect.objectContaining({ id: url5.id }),
      expect.objectContaining({ id: url4.id }),
      expect.objectContaining({ id: url3.id }),
      expect.objectContaining({ id: url2.id }),
      expect.objectContaining({ id: url1.id }),
    ]);

    await deleteTestUrls({ originalUrl: urlPattern });
  });
});
