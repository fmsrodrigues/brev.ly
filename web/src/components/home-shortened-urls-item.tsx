import { CopyIcon, TrashIcon } from '@phosphor-icons/react';
import { useShortenedUrls } from '../store/shortened-urls';
import { GetWebPrefix } from '../utils/get-web-prefix';
import { Button } from './ui/button';

interface Url {
  id: string
  originalUrl: string
  shortenedUrl: string
  accessCount: number
  createdAt: Date
}

const PREFIX = GetWebPrefix();

export function HomeShortenedUrlsItem({ url }: { url: Url }) {
  const removeShortenedUrl = useShortenedUrls(store => store.removeShortenedUrl);

  const redirectUrl = `${PREFIX}${url.shortenedUrl}`;

  return (
    <div className="flex flex-1 w-full items-center justify-between py-4 pr-4">
      <div className="flex flex-col w-full min-w-44 max-w-64 mr-4">
        <div className="text-blue-base typography-md truncate">
          {redirectUrl}
        </div>
        <div className="text-gray-500 typography-sm truncate">
          {url.originalUrl}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="typography-sm text-gray-500 whitespace-nowrap">
          {url.accessCount} acessos
        </span>

        <div className="flex items-center gap-1">
          <Button
            variant='icon'
            onClick={() => { navigator.clipboard.writeText(redirectUrl); }}
            className="hover:border-blue-dark transition-colors p-2 border-1 border-transparent"
            title="Copiar link encurtado"
          >
            <CopyIcon className="w-4 h-4" />
          </Button>

          <Button
            variant='icon'
            onClick={() => removeShortenedUrl(url.id)}
            className="hover:border-danger transition-colors p-2 border-1 border-transparent"
            title="Deletar link encurtado"
          >
            <TrashIcon className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}