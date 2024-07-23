import { makeAutoObservable } from "mobx";
import { ProjectPreview, fetchProjects } from "../api";

class ProjectsStore {
  projects: ProjectPreview[] = [];
  loading: boolean = false;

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
}

export const projectsStore = new ProjectsStore();
