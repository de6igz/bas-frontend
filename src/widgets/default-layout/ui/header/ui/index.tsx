import BasLogo from "shared/assets/images/bas_logo.png";

export const Header = () => {
  return (
    <div className="h-[65px]">
      <header className="z-[100] fixed top-0 left-0 w-[100svw] h-header flex items-center px-6 bg-bas-gray shadow-sm">
        <img src={BasLogo} alt="bas_logo" className="size-12" />
        <div className="grow" />
        <div className="flex gap-5 font-semibold">
          <a href="/">
            <span className="text-bas-light-gray hover:text-bas-white">
              Главная
            </span>
          </a>
          <a href="/partners">
            <span className="text-bas-light-gray hover:text-bas-white">
              Партнеры
            </span>
          </a>
          <a href="/contacts">
            <span className="text-bas-light-gray hover:text-bas-white">
              Контакты
            </span>
          </a>
          <a href="/projects">
            <span className="text-bas-light-gray hover:text-bas-white">
              Проекты
            </span>
          </a>
          <a href="/about-us">
            <span className="text-bas-light-gray hover:text-bas-white">
              О компании
            </span>
          </a>
        </div>
      </header>
    </div>
  );
};
