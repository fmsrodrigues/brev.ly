import axios from "axios";
import type { ShortenedUrl } from "../store/shortened-urls";
import type { ApiResponse, } from "./utils/api-response";

export async function deleteShortenedUrl(shortenedUrlId: string): Promise<{ url: ShortenedUrl | null }> {
  const response = await axios.delete<ApiResponse<{ url: ShortenedUrl }>>(`${import.meta.env.VITE_BACKEND_URL}/urls/${shortenedUrlId}`);

  const url = response.data.data ? response.data.data.url : null;
  if (!url) {
    console.log("Failed to delete a shortened url:", response.data.error)
  }

  return { url: url }
}