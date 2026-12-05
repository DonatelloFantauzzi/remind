import { useEffect } from "react";
import { useDocumentsStore } from "./documentsStore";
import JobProgress from "./JobProgress";

const statusJobClass = {
  done: "bg-success/15 text-success",
  failed: "bg-danger/15 text-danger",
  pending: "bg-elevated text-muted",
  processing: "bg-elevated text-muted",
};

const statusJobLabel = {
  done: "Pronto",
  failed: "Errore",
  pending: "In elaborazione",
  processing: "In elaborazione",
};

export default function DocumentList() {
  const documents = useDocumentsStore((state) => state.documents);
  const loaded = useDocumentsStore((state) => state.loaded);
  const error = useDocumentsStore((state) => state.error);
  const loadDocuments = useDocumentsStore((state) => state.loadDocuments);

  // dallo store: documents, loaded, error, loadDocuments
  // useEffect

  useEffect(() => {
    loadDocuments();
  }, [loadDocuments]);

  // 1. caricamentos
  if (!loaded)
    return (
      <p role="status" className="px-2 py-1.5 text-sm text-muted">
        Caricamento in corso…
      </p>
    );

  // 2. errore
  if (error)
    return (
      <p role="alert" className="px-2 py-1.5 text-sm text-danger">
        {error}
      </p>
    );

  //   // 3. elenco vuoto
  if (documents.length === 0)
    return (
      <p className="px-2 py-1.5 text-sm text-muted">Carica i tuoi documenti</p>
    );

  // 4. elenco
  return (
    <ul className="flex flex-col gap-1">
      {documents.map((doc) => {
        return (
          <li
            key={doc.id}
            className="rounded-md px-2 py-1.5 text-sm hover:bg-elevated"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="min-w-0 truncate text-fg" title={doc.filename}>
                {doc.filename}
              </span>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 text-xs ${statusJobClass[doc.status]}`}
              >
                {statusJobLabel[doc.status]}
              </span>
            </div>
            {doc.status !== "done" && doc.status !== "failed" && (
              <JobProgress jobId={doc.job_id} progress={doc.progress} />
            )}
            {doc.status === "failed" && (
              <p className="mt-1 text-xs leading-snug text-danger">
                {doc.error_message}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
