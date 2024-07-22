import Img1 from "shared/assets/images/bas_logo.png";
import Img2 from "shared/assets/images/bas_logo_grey.png";
import Temp from "shared/assets/images/temp.jpg";
import Carousel from "shared/ui/carousel/ui";

export default function Home() {
  return (
    <div className="-mx-[10svw] relative h-[calc(100svh-110px-65px)]">
      <div className="absolute top-0 right-0 w-[100svw] h-full bg-black">
        <Carousel
          className="absolute top-0 right-0 w-[100svw] h-full opacity-50"
          items={[
            { image: Temp, alt: "1" },
            { image: Img1, alt: "1" },
            { image: Img2, alt: "2" },
            { image: Img1, alt: "1" },
            { image: Img1, alt: "1" },
            { image: Img1, alt: "1" },
          ]}
        />
      </div>
      <span className="absolute top-[calc((100svh-110px-65px)/2-8.3svw)] left-[10svw] text-white text-[3svw] font-medium leading-[5svw] w-[50svw]">
        Строим не просто дома, а{" "}
        <span className="font-bold text-[4svw]">качественную жизнь</span>
      </span>
      <a
        href="/projects"
        className="absolute top-[calc((100svh-110px-65px)/2+4svw)] left-[10svw] rounded-full bg-white flex h-[3svw] items-center px-[1.5svw]"
      >
        <span className="font-bold text-[1svw]">Смотреть объекты</span>
      </a>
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
