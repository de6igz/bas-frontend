import Video from "shared/assets/video/background.mp4";
import { BackgroundVideo } from "shared/ui/background-video";
import { ProjectsCard } from "widgets/projects-card";

export default function Projects() {
  return (
    <>
      <BackgroundVideo src={Video} />
      <div className="h-10" />
      <div className="grid grid-cols-3 gap-[4svw]">
        <ProjectsCard id={0} image={""} name={"Название"} status={"В работе"} />
        <ProjectsCard id={1} image={""} name={"Название"} status={"В работе"} />
        <ProjectsCard
          id={2}
          image={""}
          name={"Назalksdala ksjdflks jalsk dfjkls laskd fjlksj вание"}
          status={"В работе"}
        />
        <ProjectsCard id={1} image={""} name={"Название"} status={"В работе"} />
        <ProjectsCard id={1} image={""} name={"Название"} status={"В работе"} />
        <ProjectsCard id={1} image={""} name={"Название"} status={"В работе"} />
        <ProjectsCard id={1} image={""} name={"Название"} status={"В работе"} />
      </div>
      <div className="h-10" />
    </>
  );
}
