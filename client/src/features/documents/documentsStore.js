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

  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    const data = await request("/documents", {
      method: "POST",
      body: formData,
    });

    const newDocument = {
      id: data.document.documentId,
      filename: file.name,
      job_id: data.document.jobId,
      status: "pending",
      progress: 0,
      step: null,
      error_message: null,
    };

    set((state) => {
      const nextDocuments = [...state.documents, newDocument];
      nextDocuments.sort((a, b) => a.filename.localeCompare(b.filename));
      return { documents: nextDocuments };
    });
  },

  refreshJob: async (jobId) => {
    const data = await request(`/documents/jobs/${jobId}`);
    set((state) => {
      const nextDocuments = state.documents.map((doc) => {
        if (jobId === doc.job_id) {
          return { ...doc, ...data.job };
        }
        return doc;
      });
      return { documents: nextDocuments };
    });

    return data.job;
  },
}));
