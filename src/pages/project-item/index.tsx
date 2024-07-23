import { useParams } from "react-router-dom";
import Carousel from "shared/ui/carousel/ui";
import { PlacemarksMap } from "shared/ui/placemarks-map";

type ProjectItemProps = {
  short_name: string;
  developer_name: string;
  body: string;
  pictures: string[];
  coordinates: string;
};

export default function ProjectItem() {
  const { id } = useParams();

  return (
    <>
      <div className="h-4" />
      <div className="flex justify-center">
        <Carousel className="w-[60svw] h-[30svw] bg-black" items={[]} />
      </div>
      <div className="flex flex-col">
        <span className="text-[72px] font-semibold h-[96px]">Сенат</span>
        <span className="text-[28px]">ООО "Сэтл Строй"</span>
        <span className="text-[24px] font-medium">О проекте</span>
        <span>
          Текст Текст Текст Текст Текст Текст Текст Текст Текст Текст Текст
          Текст Текст Текст Текст
        </span>
      </div>
      <div className="h-4" />
      <PlacemarksMap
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
      <div className="h-10" />
    </>
  );
}
