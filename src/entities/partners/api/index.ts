import $api from "shared/api/config";

export type Partner = {
  description: string;
  url: string;
};

export type NewsResponse = {
  items: Partner[];
};

export const fetchPartners = async () => {
  return (await $api.get<NewsResponse>("/partners")).data.items;
};
