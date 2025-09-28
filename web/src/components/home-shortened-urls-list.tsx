import { DownloadSimpleIcon, LinkIcon } from '@phosphor-icons/react';
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { useEffect, useState } from 'react';
import { downloadShortenedUrlCsv } from '../http/download-shortened-url-csv';
import { useShortenedUrls } from '../store/shortened-urls';
import { downloadUrl } from '../utils/download-url';
import { HomeShortenedUrlsItem } from './home-shortened-urls-item';
import { Button } from './ui/button';

export function HomeShortenedUrlList() {
  const [isDownloading, setIsDownloading] = useState(false);

  const initializeShortenedUrlList = useShortenedUrls(store => store.populateShortenedUrls);
  const urls = useShortenedUrls(store => store.shortenedUrls);

  useEffect(() => {
    initializeShortenedUrlList()
  }, [initializeShortenedUrlList]);

  function downloadUrlsCSV() {
    const download = async () => {
      try {
        setIsDownloading(true);
        const { reportUrl } = await downloadShortenedUrlCsv();

        if (reportUrl) {
          await downloadUrl(reportUrl);
        }
        setIsDownloading(false);
      } catch {
        setIsDownloading(false);
      }

    }

    download()
  }

  return (
    <div className="flex flex-col bg-white p-6 lg:p-8 rounded-lg">
      <div className="flex justify-between items-center mb-6">
        <h1 className="typography-lg font-bold">Meus links</h1>
        <Button
          variant='secondary'
          onClick={downloadUrlsCSV}
          disabled={isDownloading}
        >
          <DownloadSimpleIcon className="w-3 h-3" />
          Baixar CSV
        </Button>
      </div>

      <ScrollArea.Root type="auto" className="overflow-hidden">
        <ScrollArea.Viewport className="flex-1 min-h-0 max-h-96">
          {urls.size === 0 ? (
            <>
              <div className="w-full h-px bg-gray-200" />
              <div className="flex flex-col items-center justify-center py-8 text-center gap-3">
                <LinkIcon className="text-gray-400 w-8 h-8" />
                <p className="typography-xs text-gray-500 uppercase tracking-wide">
                  Ainda não existem links cadastrados
                </p>
              </div>
            </>
          ) : (
            <>
              {Array.from(urls).map(([urlId, url]) => (
                <div key={urlId} className="flex flex-col shrink max-w-full">
                  <div className="w-full h-px bg-gray-200" />
                  <HomeShortenedUrlsItem url={url} />
                </div>
              ))}
            </>
          )}
        </ScrollArea.Viewport>

        <ScrollArea.Scrollbar
          className="relative flex touch-none select-none bg-blue-base p-0.5 transition-colors duration-[160ms] ease-out data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col pl-2"
          orientation="vertical"
        >
          <ScrollArea.Thumb className="relative flex-1 rounded-[10px] bg-blue-base before:absolute before:left-1/2 before:top-1/2 before:size-full before:min-h-11 before:min-w-11 before:-translate-x-1/2 before:-translate-y-1/2" />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>
    </div>
  )
}