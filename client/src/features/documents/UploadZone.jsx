import { useState } from "react";
import { useDocumentsStore } from "./documentsStore.js";

const zoneBaseClass =
  "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed text-center transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-secondary";
const zoneSmallClass = "px-6 py-12";
const zoneLargeClass = "min-h-80 px-8 py-16 md:min-h-[calc(100vh-10rem)]";
const zoneIdleClass = "border-line bg-surface hover:bg-elevated";
const zoneDraggingClass = "border-secondary bg-secondary/10";

export default function UploadZone({ large }) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadErrors, setUploadErrors] = useState([]);
  const uploadFile = useDocumentsStore((state) => state.uploadFile);

  async function sendFiles(files) {
    setUploadErrors([]);
    for (const file of files) {
      try {
        await uploadFile(file);
      } catch (error) {
        setUploadErrors((currentErrors) => [
          ...currentErrors,
          { filename: file.name, message: error.message },
        ]);
      }
    }
  }

  function handleDragEnter() {
    setIsDragging(true);
  }

  function handleDragOver(event) {
    event.preventDefault();
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);
    sendFiles(event.dataTransfer.files);
  }

  function handleFileChange(event) {
    sendFiles(event.target.files);
  }

  return (
    <section aria-labelledby="upload-title">
      <h2 id="upload-title" className="sr-only">
        Carica documenti
      </h2>

      {/* sulla label: onDragEnter, onDragOver, onDragLeave, onDrop */}
      {/* className: zoneBaseClass più una delle due, secondo isDragging */}
      <label
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`${zoneBaseClass} ${isDragging ? zoneDraggingClass : zoneIdleClass} ${large ? zoneLargeClass : zoneSmallClass}`}
      >
        {/* sull'input: onChange */}
        <input
          type="file"
          multiple
          accept=".pdf,.docx,.txt,.md"
          className="sr-only"
          onChange={handleFileChange}
        />

        <div className="pointer-events-none flex flex-col items-center gap-3">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-10 w-10 text-muted"
          >
            <path
              d="M12 16V4m0 0-4 4m4-4 4 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
              strokeLinecap="round"
            />
          </svg>
          <p className="text-sm font-medium text-fg">
            Trascina qui i tuoi documenti
          </p>
          <p className="text-sm text-muted">
            oppure{" "}
            <span className="text-secondary underline">
              sceglili dal computer
            </span>
          </p>
          <p className="text-xs text-muted">
            PDF, DOCX, TXT o MD · massimo 10 MB ciascuno
          </p>
        </div>
      </label>

      {uploadErrors.length > 0 && (
        <ul role="alert" className="mt-4 flex flex-col gap-2">
          {uploadErrors.map((uploadError, index) => {
            return (
              <li
                key={index}
                className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger"
              >
                <span className="font-medium">{uploadError.filename}</span>:{" "}
                {uploadError.message}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
