import $api from "shared/api/config";

export type DocType = Record<"document_url" | "preview_url", string>;

export type DocsResponse = {
  docs: DocType[];
};

export const fetchDocs = async () => {
  return (await $api.get("/docs")).data.docs;
};
