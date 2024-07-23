import { makeAutoObservable } from "mobx";
import { Partner, fetchPartners } from "../api";

class PartnersStore {
  partners: Partner[] = [];
  loading: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setLoading = (loading: boolean) => {
    this.loading = loading;
  };

  setPartners = (partners: Partner[]) => {
    this.partners = partners;
  };

  getPartners = async () => {
    this.setLoading(true);
    fetchPartners().then((partners): void => {
      this.setPartners(partners);
      this.setLoading(false);
    });
  };
}

export const partnersStore = new PartnersStore();
