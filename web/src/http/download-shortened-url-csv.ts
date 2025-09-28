import axios from "axios";

export async function downloadShortenedUrlCsv(): Promise<{ reportUrl: string | null }> {
  const response = await axios.get<{ reportUrl: string }>(`${import.meta.env.VITE_BACKEND_URL}/reports/exports`);

  const reportUrl = response.data ? response.data.reportUrl : null;
  if (!reportUrl) {
    console.log("Failed to download csv")
  }

  return { reportUrl }
}