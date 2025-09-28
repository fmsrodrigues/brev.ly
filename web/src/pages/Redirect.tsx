import { useEffect, useState } from 'react';
import logoIcon from '../assets/Logo_Icon.svg';
import { redirectShortenedUrl } from '../http/redirect-shortened-url';

export function Redirect() {
  const [redirectTo, setRedirectTo] = useState('/');

  useEffect(() => {
    const redirect = async () => {
      const currentUrl = new URL(window.location.href);

      console.log("currentUrl", currentUrl);

      const redirectTo = await redirectShortenedUrl(currentUrl.pathname.slice(1));

      console.log("redirectTo", redirectTo);

      setRedirectTo(redirectTo.url);
      window.location.href = redirectTo.url;
    }

    redirect();
  }, []);

  return (
    <div className="bg-white rounded-lg w-full max-w-[576px] h-72 p-8 lg:p-12 text-center flex flex-col justify-center items-center gap-6">

      <img src={logoIcon} alt="Company Logo" className="w-12" />

      <h2 className="typography-xl text-gray-600">
        Redirecionando...
      </h2>

      <p className="typography-md text-gray-500">
        O link será aberto automaticamente em alguns instantes.
        <br />
        Não foi redirecionado?{' '}
        <button
          onClick={() => { window.location.href = redirectTo }}
          className="text-blue-base hover:text-blue-dark typography-md underline decoration-1 underline-offset-2 transition-colors cursor-pointer"
        >
          Acesse aqui
        </button>
        .
      </p>
    </div>
  )
}