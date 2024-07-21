import BasLogoGray from "shared/assets/images/bas_logo_grey.png";

export const Footer = () => {
  return (
    <footer className="bg-bas-gray text-white flex flex-col max-w-[100svw] items-center h-[110px]">
      <div className="flex items-center gap-2 p-2">
        <img src={BasLogoGray} alt="bas_logo_gray" className="size-14" />
        <div className="flex gap-2 font-thin">
          <button>
            <span>Главная</span>
          </button>
          <button>
            <span>Партнеры</span>
          </button>
          <button>
            <span>Контакты</span>
          </button>
          <button>
            <span>Проекты</span>
          </button>
          <button>
            <span>О нас</span>
          </button>
        </div>
      </div>
      <div className="h-[1px] w-full bg-[#F5F5F5]" />
      <span className="font-light py-2 text-sm">
        © 2024 CК «БАС». Все права защищены.
      </span>
    </footer>
  );
};
