import BasLogo from "shared/assets/images/bas_logo.png";

export const Header = () => {
  return (
    <div className="h-[65px]">
      <header className="z-[100] fixed top-0 left-0 w-[100svw] h-header flex items-center px-6 bg-bas-gray shadow-sm">
        <img src={BasLogo} alt="bas_logo" className="size-12" />
        <div className="grow" />
        <div className="flex gap-5 text-bas-light-gray font-semibold">
          <a href="/">
            <span>Главная</span>
          </a>
          <a href="/partners">
            <span>Партнеры</span>
          </a>
          <a href="/contacts">
            <span>Контакты</span>
          </a>
          <a href="/projects">
            <span>Проекты</span>
          </a>
          <a href="/about-us">
            <span>О компании</span>
          </a>
        </div>
      </header>
    </div>
  );
};
