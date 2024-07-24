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

export type ProjectType = {
  short_name: string;
  developer_name: string;
  body: string;
  pictures: { url: string }[];
  coordinates: { latitude: number; longitude: number };
};

type ProjectResponse = ProjectType;

export const fetchProjects = async () => {
  return (await $api.get<ProjectsResponse>("/projects")).data.items;
};

export const fetchProject = async (id: number) => {
  return (await $api.get<ProjectResponse>("/projects", { params: { id } }))
    .data;
};
