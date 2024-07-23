import { makeAutoObservable } from "mobx";
import {
  ProjectPreview,
  ProjectType,
  fetchProject,
  fetchProjects,
} from "../api";

class ProjectsStore {
  projects: ProjectPreview[] = [];
  loading: boolean = false;
  project: ProjectType | undefined;

  constructor() {
    makeAutoObservable(this);
  }

  setProjects = (projects: ProjectPreview[]) => {
    this.projects = projects;
  };

  setLoading = (loading: boolean) => {
    this.loading = loading;
  };

  getProjects = async () => {
    this.setLoading(true);
    fetchProjects().then((projects) => {
      this.setProjects(projects);
      this.setLoading(false);
    });
  };

  setProject = (project: ProjectType) => {
    this.project = project;
  };

  getProject = async (id: number) => {
    this.setLoading(true);
    fetchProject(id).then((project) => {
      this.setProject(project);
      this.setLoading(false);
    });
  };
}

export const projectsStore = new ProjectsStore();
