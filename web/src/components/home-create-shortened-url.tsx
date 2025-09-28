import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { useEffect } from 'react';
import { useShortenedUrls } from '../store/shortened-urls';
import { GetWebPrefix } from '../utils/get-web-prefix';
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const PREFIX = GetWebPrefix();

const schema = z.object({
  originalUrl: z.url({ protocol: /^https?$/, error: "O link informado deve começar com 'https://' ou 'http://'" }),
  shortenedUrl: z.string().refine(value => {
    const withoutPrefix = value.slice(PREFIX.length);
    return new RegExp("^[a-zA-Z0-9]+$").test(withoutPrefix);
  }, { error: "O link encurtado só pode conter letras e ou números" }),
});

type FormData = z.infer<typeof schema>;

export function HomeCreateShortenedUrl() {
  const createShortenedUrl = useShortenedUrls(store => store.addShortenedUrls);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      originalUrl: '',
      shortenedUrl: PREFIX
    }
  });

  const shortenedUrl = watch('shortenedUrl');

  useEffect(() => {
    if (!shortenedUrl.startsWith(PREFIX)) {
      setValue('shortenedUrl', PREFIX);
    }
  }, [shortenedUrl, setValue]);

  const onSubmit = async (data: FormData) => {
    const originalUrl = new URL(data.originalUrl);
    const shortenedUrl = new URL(`https://${data.shortenedUrl}`);

    const urls = {
      originalUrl: originalUrl.href,
      shortenedUrl: shortenedUrl.pathname.slice(1)
    };

    await createShortenedUrl(urls);
  };

  return (
    <div className="w-full lg:max-w-96 max-h-max lg:min-w-80 bg-white p-6 lg:p-8 rounded-lg">
      <h1 className="typography-lg mb-5 lg:mb-6 font-bold">Novo link</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="LINK ORIGINAL"
          placeholder="www.example.com"
          error={errors.originalUrl?.message}
          {...register('originalUrl', { required: true, })}
        />

        <Input
          label="LINK ENCURTADO"
          placeholder={PREFIX}
          error={errors.shortenedUrl?.message}
          {...register('shortenedUrl', { required: true, })}
        />

        <Button type="submit" variant="primary" className='w-full' disabled={isSubmitting}>
          Salvar link
        </Button>
      </form>
    </div>
  )
}