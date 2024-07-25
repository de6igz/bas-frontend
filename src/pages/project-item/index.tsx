import { projectsStore } from "entities/projects/model";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import CarouselFullscreen from "shared/ui/carousel-fullscreen/ui";
import { Loading } from "shared/ui/loading";
import { PlacemarksMap } from "shared/ui/placemarks-map";

const ProjectItem = observer(() => {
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
        projectsStore.project && (
          <>
            <div className="flex justify-center">
              <div className="bg-bas-gray">
                <CarouselFullscreen
                  className="w-[60svw] max-md:w-full h-[30svw] max-md:h-[50svw]"
                  items={projectsStore.project.pictures.map(
                    (picture, index) => {
                      return { image: picture.url, alt: index.toString() };
                    }
                  )}
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-[72px] font-semibold max-md:text-[36px]">
                {projectsStore.project.short_name}
              </span>
              <span className="text-[28px] max-md:text-[20px]">
                {projectsStore.project.developer_name}
              </span>
              <span className="text-[24px] font-medium">О проекте</span>
              <div className="h-4" />
              <span
                dangerouslySetInnerHTML={{ __html: projectsStore.project.body }}
              />
            </div>
            <div className="h-4" />
            <PlacemarksMap
              center={[
                projectsStore.project.coordinates.latitude,
                projectsStore.project.coordinates.longitude,
              ]}
              zoom={13}
              placemarks={[
                {
                  coords: [
                    projectsStore.project.coordinates.latitude,
                    projectsStore.project.coordinates.longitude,
                  ],
                  content: projectsStore.project.short_name,
                },
              ]}
            />
          </>
        )
      )}
      <div className="h-10" />
    </div>
  );
});

export default ProjectItem;
