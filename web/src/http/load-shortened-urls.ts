import axios from "axios";
import type { ShortenedUrl } from "../store/shortened-urls";

interface UrlsPageResponse { urls: ShortenedUrl[], total: number };

async function requestUrls(page: number) {
  const response = await axios.get<UrlsPageResponse>(`${import.meta.env.VITE_BACKEND_URL}/urls`, {
    params: {
      page,
    }
  });

  if (!response.data) {
    console.log("Failed to load a shortened url:", response.data)
    return null;
  }

  return response.data;
}

export async function loadShortenedUrl(): Promise<{ urls: ShortenedUrl[] | null }> {
  let urls: ShortenedUrl[] = [];
  let page = 1;
  let loaded: UrlsPageResponse | null;
  do {
    loaded = await requestUrls(page);
    console.log(loaded);

    if (!loaded) {
      console.log("Failed to load shortened urls");
      return { urls: null }
    }
    urls = urls.concat(loaded.urls);

    page++;

    if (page === 5) break;
  } while (urls.length < loaded.total)

  return { urls }
}