interface ProjectCardProps {
  id: number;
  image: string;
  name: string;
  status: string;
}

export const ProjectsCard: React.FC<ProjectCardProps> = ({
  id,
  image,
  name,
  status,
}) => {
  return (
    <a href={`/projects/${id}`}>
      <div className="relative bg-bas-white outline outline-2 outline-bas-orange w-[24svw] min-h-[15svw] flex flex-col items-center p-[1svw]">
        <div className="absolute top-0 right-[-3svw] flex items-center justify-center w-[10svw] h-[2.5svw] rotate-45 origin-top-left bg-[#cc0000] border-2 border-bas-black">
          <span className="text-bas-white font-medium text-[1.5svw]">
            {status}
          </span>
        </div>
        <img
          className="w-full min-h-[15svw] object-cover bg-black"
          src={image}
          alt={image}
        />
        <div className="min-h-[1svw]" />
        <span className="font-semibold text-[1.5svw]">{name}</span>
      </div>
    </a>
  );
};
