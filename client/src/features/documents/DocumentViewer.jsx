import { useEffect, useRef, useState } from "react";
import request from "../../api/client";

// Il documento con il passaggio citato (fase 5)

function DocumentViewer({ onClose, chunkId }) {
  const [passage, setPassage] = useState(null);
  const [error, setError] = useState(null);
  const highlightRef = useRef(null);
  const textBefore = passage?.text.slice(0, passage?.start_offset);
  const textHighlighted = passage?.text.slice(
    passage?.start_offset,
    passage?.end_offset,
  );
  const textAfter = passage?.text.slice(passage?.end_offset);

  useEffect(() => {
    async function loadPassage() {
      let data;
      try {
        data = await request(`/documents/passages/${chunkId}`);
        setPassage(data.passage);
      } catch (error) {
        console.error(error);
        setError(error.message);
      }
    }

    loadPassage();
  }, [chunkId]);

  useEffect(() => {
    highlightRef.current?.scrollIntoView({ block: "center" });
  }, [passage]);

  useEffect(() => {
    function handleWindowKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleWindowKeyDown);

    return () => {
      window.removeEventListener("keydown", handleWindowKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/80 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Documento"
        className="flex max-h-[85dvh] w-full max-w-2xl flex-col rounded-xl border border-line bg-surface"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
          <h2 className="truncate text-sm font-semibold">
            {passage?.filename}
          </h2>
          <button
            onClick={onClose}
            type="button"
            aria-label="Chiudi"
            className="cursor-pointer rounded-md px-2 py-1 text-muted hover:bg-elevated hover:text-fg"
          >
            ✕
          </button>
        </div>

        {!passage && !error && (
          <p role="status" className="px-5 py-4 text-sm text-muted">
            Caricamento in corso…
          </p>
        )}

        {error && (
          <p role="alert" className="px-5 py-4 text-sm text-danger">
            {error}
          </p>
        )}

        {passage && (
          <p className="overflow-y-auto whitespace-pre-wrap px-5 py-4 text-sm leading-relaxed text-muted">
            {textBefore}
            <mark ref={highlightRef} className="rounded bg-accent/25 text-fg">
              {textHighlighted}
            </mark>
            {textAfter}
          </p>
        )}
      </div>
    </div>
  );
}

export default DocumentViewer;
