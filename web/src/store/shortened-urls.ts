import { enableMapSet } from "immer";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { createShortenedUrl } from "../http/create-shortened-url";
import { deleteShortenedUrl } from "../http/delete-shortened-url";
import { loadShortenedUrl } from "../http/load-shortened-urls";

export type ShortenedUrl = {
  id: string
  originalUrl: string
  shortenedUrl: string
  accessCount: number
  createdAt: Date
}

type ShortenedUrlState = {
  shortenedUrls: Map<string, ShortenedUrl>;

  populateShortenedUrls: () => Promise<void>;
  addShortenedUrls: (urls: { originalUrl: string, shortenedUrl: string }) => Promise<void>;
  removeShortenedUrl: (shortenedUrlId: string) => Promise<void>;
}

enableMapSet();
export const useShortenedUrls = create<ShortenedUrlState, [['zustand/immer', never]]>(immer((set) => {
  async function populateShortenedUrls() {
    const { urls } = await loadShortenedUrl();

    if (urls) {
      set(state => {
        if (state.shortenedUrls.size === 0) {
          state.shortenedUrls = new Map(urls.map(url => [url.id, url]))
        }
      })
    }
  }

  async function addShortenedUrls(urls: { originalUrl: string, shortenedUrl: string }) {
    const { url } = await createShortenedUrl({
      originalUrl: urls.originalUrl,
      shortenedUrl: urls.shortenedUrl
    });

    if (url) {
      set(state => {
        state.shortenedUrls.set(url.id, url)
      })
    }
  }

  async function removeShortenedUrl(shortenedUrlId: string) {
    const { url } = await deleteShortenedUrl(shortenedUrlId);

    if (url) {
      set(state => {
        state.shortenedUrls.delete(url.id)
      })
    }
  }

  return {
    shortenedUrls: new Map(),
    populateShortenedUrls,
    addShortenedUrls,
    removeShortenedUrl,
  }
}));