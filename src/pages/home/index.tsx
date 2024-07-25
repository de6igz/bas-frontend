import Bas1 from "shared/assets/images/bas1.png";
import Bas2 from "shared/assets/images/bas2.png";
import Bas3 from "shared/assets/images/bas3.png";
import Carousel from "shared/ui/carousel/ui";

export default function Home() {
  return (
    <div className="-mx-[10svw] relative h-exclude-header">
      <div className="absolute top-0 right-0 w-full h-full bg-black">
        <Carousel
          className="absolute top-0 right-0 w-full h-full opacity-50"
          items={[
            { image: Bas1, alt: "1" },
            { image: Bas2, alt: "2" },
            { image: Bas3, alt: "3" },
          ]}
        />
      </div>
      <div className="absolute top-[calc((100svh-65px)/2-8.3svw)] max-sm:top-[calc((100svh-65px)/2-26svw)] left-[10svw]">
        <div className="backdrop-blur-md w-[48.5svw] max-md:w-[80svw] pl-[1svw]">
          <span className="text-bas-white text-[3svw] max-md:text-[5svw] font-medium leading-[5svw] max-md:leading-[7svw] drop-shadow-lg">
            Строим не просто дома, а{" "}
            <span className="font-bold text-[4svw] max-md:text-[6svw] text-bas-white">
              качественную жизнь
            </span>
          </span>
        </div>
        <div className="h-[1svw] max-md:h-[2svw] max-sm:h-[6svw]" />
        <a
          href="/projects"
          className="w-min ml-[1svw] max-md:mx-auto rounded-full bg-bas-white flex h-[3svw] max-md:h-[8svw] max-sm:h-[12svw] items-center px-[1.5svw] max-md:px-[3svw] max-sm:px-[4svw]"
        >
          <span className="font-bold text-[1svw] max-md:text-[3svw] max-sm:text-[5svw] text-nowrap">
            Смотреть объекты
          </span>
        </a>
      </div>
      {/* <div className="relative">
          <ShiftedRectangle
            className="absolute top-0 left-0"
            fill="#2d2d2d"
            height={"500px"}
            shifts={{
              topLeft: 0,
              topRight: "5svw",
              bottomRight: "-5svw",
              bottomLeft: 0,
            }}
          />
          <span className="absolute top-0 left-0 text-white">
            Строим не просто дома, а качественную жизнь
          </span>
          <button className="absolute top-10 left-0">
            <span>Смотреть объекты</span>
          </button>
        </div> */}
    </div>
  );
}
