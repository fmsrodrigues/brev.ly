import axios from "axios";
import type { ShortenedUrl } from "../store/shortened-urls";
import type { ApiResponse, } from "./utils/api-response";

interface CreateShortenedUrlParams {
  originalUrl: string;
  shortenedUrl: string;
}

export async function createShortenedUrl({ originalUrl, shortenedUrl }: CreateShortenedUrlParams): Promise<{ url: ShortenedUrl | null }> {
  const response = await axios.post<ApiResponse<{ url: ShortenedUrl }>>(`${import.meta.env.VITE_BACKEND_URL}/urls`, {
    originalUrl,
    shortenedUrl,
  });

  const url = response.data.data ? response.data.data.url : null;
  if (!url) {
    console.log("Failed to create a shortened url:", response.data.error)
  }

  return { url: url }
}