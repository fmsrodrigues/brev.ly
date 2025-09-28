import logo from '../assets/Logo.svg';
import { HomeCreateShortenedUrl } from '../components/home-create-shortened-url';
import { HomeShortenedUrlList } from '../components/home-shortened-urls-list';

export function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col px-4 py-6 lg:p-8 lg:items-center lg:justify-center">
      <div>
        <div className="w-full flex justify-center items-center mb-6 lg:mb-8 lg:items-start lg:justify-normal">
          <img src={logo} alt="Company Logo" className="h-6" />
        </div>

        <div className="flex flex-col lg:flex-row gap-3 lg:gap-5">
          <HomeCreateShortenedUrl />
          <HomeShortenedUrlList />
        </div>
      </div>
    </div>
  )
}