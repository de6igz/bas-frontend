import { Map, Placemark, YMaps } from "react-yandex-maps";

type PlacemarkType = {
  coords: number[];
  content?: string;
};

interface PlacemarksMapProps {
  className?: string;
  center: number[];
  zoom: number;
  placemarks: PlacemarkType[];
}

export const PlacemarksMap: React.FC<PlacemarksMapProps> = ({
  className = "",
  center = [59.8888685, 30.2775523],
  zoom = 11,
  placemarks = [],
}) => {
  return (
    <YMaps>
      <Map
        className={`w-full h-[60svh] ${className}`}
        defaultState={{ center: center, zoom: zoom }}
      >
        {placemarks.map((el, index) => {
          return (
            <Placemark
              key={index}
              geometry={el.coords}
              properties={{ iconContent: el.content }}
              options={{ preset: "islands#blueStretchyIcon" }}
            />
          );
        })}
      </Map>
    </YMaps>
  );
};
