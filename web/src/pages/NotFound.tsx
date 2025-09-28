import { useNavigate } from 'react-router-dom';
import notFound from '../assets/404.svg';

export function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="bg-white rounded-lg w-full max-w-[576px] h-72 p-8 lg:p-12 text-center flex flex-col justify-center items-center gap-6">

      <img src={notFound} alt="Company Logo" className="w-48" />

      <h2 className="typography-xl text-gray-600">
        Link não encontrado
      </h2>

      <p className="typography-md text-gray-500">
        O link que você está tentando acessar não existe, foi removido ou é uma URL inválida.
        Saiba mais em{' '}
        <button
          onClick={() => navigate('/')}
          className="text-blue-base hover:text-blue-dark typography-md underline decoration-1 underline-offset-2 transition-colors cursor-pointer"
        >
          brev.ly
        </button>
        .
      </p>
    </div>
  )
}