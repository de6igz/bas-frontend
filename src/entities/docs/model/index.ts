import { makeAutoObservable } from "mobx";
import { DocType, fetchDocs } from "../api";

class DocsStore {
  docs: DocType[] = [];
  loading: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setDocs = (docs: DocType[]) => {
    this.docs = docs;
  };

  setLoading = (loading: boolean) => {
    this.loading = loading;
  };

  getDocs = async () => {
    this.setLoading(true);
    fetchDocs().then((docs) => {
      this.setDocs(docs);
      this.setLoading(false);
    });
  };
}

export const docsStore = new DocsStore();
