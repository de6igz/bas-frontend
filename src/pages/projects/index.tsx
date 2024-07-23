import { projectsStore } from "entities/projects/model";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import Video from "shared/assets/video/background.mp4";
import { BackgroundVideo } from "shared/ui/background-video";
import { Loading } from "shared/ui/loading";
import { ProjectsCard } from "widgets/projects-card";

const Projects = observer(() => {
  useEffect(() => {
    projectsStore.getProjects();
  }, []);

  return (
    <div className="flex flex-col">
      <BackgroundVideo src={Video} />
      <div className="h-10" />
      {projectsStore.loading ? (
        <Loading className="size-[70px] self-center" />
      ) : (
        <div className="grid grid-cols-3 max-md:grid-cols-1 gap-[4svw]">
          {projectsStore.projects.map((project) => {
            return (
              <ProjectsCard
                key={project.id}
                id={project.id}
                image={project.url}
                name={project.name}
                status={project.status}
              />
            );
          })}
        </div>
      )}

      <div className="h-10" />
    </div>
  );
});

export default Projects;
