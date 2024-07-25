import Video from "shared/assets/video/background.mp4";
import { BackgroundVideo } from "shared/ui/background-video";
import { PlacemarksMap } from "shared/ui/placemarks-map";

export default function Contacts() {
  return (
    <>
      <BackgroundVideo src={Video} />
      <div className="flex flex-col h-exclude-header">
        <div className="min-h-4 h-4" />
        <PlacemarksMap
          className="h-[70svh]"
          center={[59.8888685, 30.2775523]}
          zoom={11}
          placemarks={[
            {
              coords: [59.889038, 30.278274],
              content: "Центральный офис, улица Маршала Говорова, 35",
            },
            {
              coords: [59.844678, 30.299662],
              content: "ЖК Сенат, Кубинская улица, 76к6литО",
            },
          ]}
        />
        <div className="grow" />
        <div className="min-h-[48px] h-[48px]" />
        <div className="flex max-md:flex-col justify-between gap-10">
          <div className="flex flex-col text-[30px] font-bold max-md:text-[20px]">
            <span className="text-bas-orange">+7 (800) 511-06-08</span>
            <span className="text-bas-orange">+7 (812) 389-39-19</span>
            <span className="text-bas-white">info@sk-bas.ru</span>
          </div>
          <span className="font-bold md:max-w-[50%] text-[30px] text-bas-white max-md:text-[20px]">
            198095 Санкт-Петербург, улица Маршала Говорова, 35к5 офис 171 БЦ
            "Терминал"
          </span>
        </div>
        <div className="min-h-[48px] h-[48px]" />
      </div>
    </>
  );
}
