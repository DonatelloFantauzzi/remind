import { create } from "zustand";
import request from "../../api/client.js";

export const useDocumentsStore = create((set) => ({
  documents: [],
  loaded: false,
  error: null,

  loadDocuments: async () => {
    let data;
    set({ loaded: false, error: null });
    try {
      data = await request("/documents");
    } catch (error) {
      set({ loaded: true, error: error.message });
      return;
    }

    set({ documents: data.documents, loaded: true, error: null });
  },
}));
