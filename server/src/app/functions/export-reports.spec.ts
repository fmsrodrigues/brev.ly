import * as upload from "@/infra/storage/upload-file-to-storage";
import { isRight, unwrapEither } from "@/shared/either";
import { makeUrl } from "@/test/factories/make-url";
import { deleteTestUrls } from "@/test/utils/delete-test-urls";
import { fakerPT_BR as faker } from "@faker-js/faker";
import { randomUUID } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { exportReports } from "./export-reports";

describe("export reports", () => {
  it("should be able to export reports", async () => {
    const uploadStub = vi.spyOn(upload, "uploadFileToStorage").mockImplementationOnce(async () => {
      return {
        key: `${randomUUID()}.csv`,
        url: "https://localhost:3333/file.csv",
      };
    });

    const urlPattern = `${faker.internet.url()}?test=${randomUUID()}`;

    const url1 = await makeUrl({ originalUrl: urlPattern });
    const url2 = await makeUrl({ originalUrl: urlPattern });
    const url3 = await makeUrl({ originalUrl: urlPattern });
    const url4 = await makeUrl({ originalUrl: urlPattern });
    const url5 = await makeUrl({ originalUrl: urlPattern });

    const sut = await exportReports({
      searchQuery: urlPattern,
    });

    const generatedCSVStream = uploadStub.mock.calls[0][0].contentStream;

    const csvAsString = await new Promise<string>((resolve, reject) => {
      const chunks: Buffer[] = [];

      generatedCSVStream.on("data", (chunk: Buffer) => {
        chunks.push(chunk);
      });

      generatedCSVStream.on("end", () => {
        resolve(Buffer.concat(chunks).toString("utf-8"));
      });

      generatedCSVStream.on("error", err => {
        reject(err);
      });
    });

    const csvAsArray = csvAsString
      .trim()
      .split("\n")
      .map(row => row.split(","));

    expect(isRight(sut)).toBe(true);
    expect(unwrapEither(sut)).toEqual({
      reportUrl: "https://localhost:3333/file.csv",
    });
    expect(csvAsArray).toEqual([
      ["ID", "Original URL", "Short URL", "Access Count", "Created at"],
      [url1.id, url1.originalUrl, url1.shortenedUrl, String(url1.accessCount), expect.any(String)],
      [url2.id, url2.originalUrl, url2.shortenedUrl, String(url2.accessCount), expect.any(String)],
      [url3.id, url3.originalUrl, url3.shortenedUrl, String(url3.accessCount), expect.any(String)],
      [url4.id, url4.originalUrl, url4.shortenedUrl, String(url4.accessCount), expect.any(String)],
      [url5.id, url5.originalUrl, url5.shortenedUrl, String(url5.accessCount), expect.any(String)],
    ]);

    await deleteTestUrls({ originalUrl: urlPattern });
  });
});
