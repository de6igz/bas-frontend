import { Map, Placemark, YMaps } from "react-yandex-maps";

export default function Contacts() {
  return (
    <div className="flex flex-col h-[calc(100svh-110px-65px)]">
      <div className="min-h-4 h-4" />
      <YMaps>
        <Map
          className="w-full h-[60svh]"
          defaultState={{ center: [59.8888685, 30.2775523], zoom: 11 }}
        >
          <Placemark
            geometry={[59.889038, 30.278274]}
            properties={{
              iconContent: "Центральный офис, улица Маршала Говорова, 35",
            }}
            options={{
              preset: "islands#blueStretchyIcon",
            }}
          />
          <Placemark
            geometry={[59.844678, 30.299662]}
            properties={{
              iconContent: "ЖК Сенат, Кубинская улица, 76к6литО",
            }}
            options={{
              preset: "islands#blueStretchyIcon",
            }}
          />
        </Map>
      </YMaps>
      <div className="grow" />
      <div className="min-h-4 h-4" />
      <div className="flex justify-between">
        <div className="flex flex-col text-[30px] font-bold">
          <span className="text-bas-orange">+7 (800) 511-06-08</span>
          <span className="text-bas-orange">+7 (812) 389-39-19</span>
          {/* <span className="text-white">info@sk-bas.ru</span> */}
          <span className="">info@sk-bas.ru</span>
        </div>
        <span className="font-bold max-w-[50%] text-[30px]">
          198095 Санкт-Петербург, улица Маршала Говорова, 35к5 офис 171 БЦ
          "Терминал"
        </span>
      </div>
      <div className="min-h-4 h-4" />
    </div>
  );
}
