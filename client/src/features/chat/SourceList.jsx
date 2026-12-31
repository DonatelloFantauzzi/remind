import { useState } from "react";
import DocumentViewer from "../documents/DocumentViewer";

// Le fonti sotto una risposta (fase 5)
function SourceList({ sources }) {
  const [openChunkId, setOpenChunkId] = useState(null);

  function onClose() {
    setOpenChunkId(null);
  }
  // 1. nessuna fonte: non si disegna niente
  if (sources.length === 0) {
    return null;
  }

  return (
    <div className="mt-4 border-t border-line pt-3">
      <p className="text-xs font-medium text-muted">Fonti</p>
      <ul className="mt-2 flex flex-col gap-1 text-xs">
        {sources.map((source) => {
          return (
            <li key={source.citation_number} className="flex gap-2">
              <button
                type="button"
                className="flex min-w-0 cursor-pointer gap-2 hover:underline"
                onClick={() => setOpenChunkId(source.chunk_id)}
              >
                <span className="text-accent">[{source.citation_number}]</span>
                <span className="truncate text-muted">
                  {source.filename ? source.filename : "Documento eliminato"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {openChunkId && (
        <DocumentViewer chunkId={openChunkId} onClose={onClose} />
      )}
    </div>
  );
}

export default SourceList;
