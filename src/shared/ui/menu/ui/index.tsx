import { useState } from "react";
import MenuSVG from "./assets/menu.svg?react";

interface MenuProps {
  className?: string;
}

export const Menu: React.FC<MenuProps> = ({ className }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className={`size-[35px] relative ${className}`}>
      {isActive ? (
        <>
          <div
            className="fixed top-0 left-0 w-screen h-screen bg-black opacity-40"
            onClick={() => setIsActive(false)}
          />
          <div className="absolute right-0 top-0 bg-bas-gray rounded-sm flex flex-col gap-3 p-4">
            <a href="/">
              <span className="text-bas-light-gray hover:text-bas-white text-nowrap font-semibold">
                Главная
              </span>
            </a>
            <a href="/partners">
              <span className="text-bas-light-gray hover:text-bas-white text-nowrap font-semibold">
                Партнеры
              </span>
            </a>
            <a href="/contacts">
              <span className="text-bas-light-gray hover:text-bas-white text-nowrap font-semibold">
                Контакты
              </span>
            </a>
            <a href="/projects">
              <span className="text-bas-light-gray hover:text-bas-white text-nowrap font-semibold">
                Проекты
              </span>
            </a>
            <a href="/about-us">
              <span className="text-bas-light-gray hover:text-bas-white text-nowrap font-semibold">
                О компании
              </span>
            </a>
          </div>
        </>
      ) : (
        <button onClick={() => setIsActive(true)}>
          <MenuSVG className="size-[35px]" fill="#cacaca" />
        </button>
      )}
    </div>
  );
};
