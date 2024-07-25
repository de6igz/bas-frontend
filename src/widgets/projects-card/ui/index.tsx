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
      <div className="relative bg-bas-white outline outline-2 outline-bas-orange rounded-lg w-[24svw] max-md:w-full min-h-[15svw] flex flex-col items-center p-[1svw]">
        <div className="absolute top-0 right-[-2.3svw] max-md:right-[-6svw] flex items-center justify-center w-[8svw] h-[2.3svw] max-md:w-[20svw] max-md:h-[6.3svw] rotate-45 origin-top-left bg-[#cc0000] border-2 border-bas-black">
          <span className="text-bas-white font-medium text-[1svw] max-md:text-[3svw]">
            {status}
          </span>
        </div>
        <img
          className="w-full min-h-[15svw] object-cover bg-bas-black"
          src={image}
          alt={image}
        />
        <div className="min-h-[1svw]" />
        <span className="font-semibold text-[1.5svw] max-md:text-[4svw]">
          {name}
        </span>
      </div>
    </a>
  );
};
