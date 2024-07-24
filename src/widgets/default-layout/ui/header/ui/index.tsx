import BasLogo from "shared/assets/images/bas_logo.png";
import { Menu } from "shared/ui/menu";

export const Header = () => {
  return (
    <header className="h-[65px] w-full">
      <div className="z-[100] fixed top-0 left-0 w-full h-header flex items-center px-6 bg-bas-gray shadow-sm">
        <img src={BasLogo} alt="bas_logo" className="size-12" />
        <div className="grow" />
        <Menu className="md:hidden" />
        <div className="flex gap-5 flex-wrap max-md:hidden">
          <a href="/">
            <span className="text-bas-light-gray hover:text-bas-white font-semibold">
              Главная
            </span>
          </a>
          <a href="/partners">
            <span className="text-bas-light-gray hover:text-bas-white font-semibold">
              Партнеры
            </span>
          </a>
          <a href="/contacts">
            <span className="text-bas-light-gray hover:text-bas-white font-semibold">
              Контакты
            </span>
          </a>
          <a href="/projects">
            <span className="text-bas-light-gray hover:text-bas-white font-semibold">
              Проекты
            </span>
          </a>
          <a href="/about-us">
            <span className="text-bas-light-gray hover:text-bas-white font-semibold">
              О компании
            </span>
          </a>
        </div>
      </div>
    </header>
  );
};
