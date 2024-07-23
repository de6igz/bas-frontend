import { projectsStore } from "entities/projects/model";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Carousel from "shared/ui/carousel/ui";
import { Loading } from "shared/ui/loading";
import { PlacemarksMap } from "shared/ui/placemarks-map";

export default function ProjectItem() {
  const { id } = useParams();

  useEffect(() => {
    projectsStore.getProject(parseInt(id!));
  }, [id]);

  return (
    <div className="flex flex-col">
      <div className="h-4" />
      {projectsStore.loading ? (
        <Loading className="size-[70px] self-center" color="#16202a" />
      ) : (
        <>
          <div className="flex justify-center">
            <Carousel
              className="w-[60svw] h-[30svw] bg-black"
              items={projectsStore.project!.pictures.map((picture) => {
                return { image: picture, alt: picture };
              })}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[72px] font-semibold h-[96px]">
              {projectsStore.project!.short_name}
            </span>
            <span className="text-[28px]">
              {projectsStore.project!.developer_name}
            </span>
            <span className="text-[24px] font-medium">О проекте</span>
            <span>{projectsStore.project!.body}</span>
          </div>
          <div className="h-4" />
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          {/* Тут надо отпарсить координаты */}
          <PlacemarksMap
            center={[projectsStore.project!.coordinates]}
            zoom={12}
            placemarks={[projectsStore.project!.coordinates]}
          />
        </>
      )}
      <div className="h-10" />
    </div>
  );
}
