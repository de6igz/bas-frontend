import BasLogoGray from "shared/assets/images/bas_logo_grey.png";

export const Footer = () => {
  return (
    <footer className="bg-bas-gray flex flex-col max-w-[100svw] items-center h-footer">
      <div className="flex items-center gap-2 p-2">
        <img src={BasLogoGray} alt="bas_logo_gray" className="size-14" />
        <div className="flex gap-2 font-thin flex-wrap">
          <a href="/">
            <span className="text-bas-white">Главная</span>
          </a>
          <a href="/partners">
            <span className="text-bas-white">Партнеры</span>
          </a>
          <a href="/contacts">
            <span className="text-bas-white">Контакты</span>
          </a>
          <a href="/projects">
            <span className="text-bas-white">Проекты</span>
          </a>
          <a href="/about-us">
            <span className="text-bas-white">О нас</span>
          </a>
        </div>
      </div>
      <div className="h-[1px] w-full bg-[#F5F5F5]" />
      <span className="font-light py-2 text-sm text-bas-white">
        © 2024 CК «БАС». Все права защищены.
      </span>
    </footer>
  );
};
