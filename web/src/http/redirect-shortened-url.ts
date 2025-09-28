import axios from "axios";
import type { ShortenedUrl } from "../store/shortened-urls";
import type { ApiResponse, } from "./utils/api-response";

export async function redirectShortenedUrl(shortenedUrl: string): Promise<{ url: string }> {
  const response = await axios.get<ApiResponse<{ url: ShortenedUrl }>>(`${import.meta.env.VITE_BACKEND_URL}/urls/redirect/${shortenedUrl}`);

  const url = response.data.data ? response.data.data.url.originalUrl : `${import.meta.env.VITE_FRONTEND_URL}/404`;
  if (!url) {
    console.log("Failed to redirect a shortened url:", response.data.error)
  }

  return { url }
}