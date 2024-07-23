import $api from "shared/api/config";

export type ProjectPreview = {
  id: number;
  name: string;
  status: string;
  url: string;
};

type ProjectsResponse = {
  items: ProjectPreview[];
};

export const fetchProjects = async () => {
  return (await $api.get<ProjectsResponse>("/projects")).data.items;
};
