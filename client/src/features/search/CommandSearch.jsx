import { useState } from "react";
import request from "../../api/client";

// Lo stesso limite della route: un controllo in più nel client, quello vero resta sul server
const maxQuestionLength = 500;

export default function CommandSearch({ onClose }) {
  const [question, setQuestion] = useState("");
  const [results, setResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);

  let resultsContent;

  if (isSearching) {
    resultsContent = (
      <p role="status" className="px-4 py-6 text-sm text-muted">
        Sto cercando nei tuoi documenti…
      </p>
    );
  } else if (error) {
    resultsContent = (
      <p role="alert" className="px-4 py-6 text-sm text-danger">
        {error}
      </p>
    );
  } else if (results === null) {
    resultsContent = (
      <p className="px-4 py-6 text-sm text-muted">Premi Invio per cercare.</p>
    );
  } else if (results.length === 0) {
    resultsContent = (
      <p className="px-4 py-6 text-sm text-muted">
        Nessun risultato nei tuoi documenti.
      </p>
    );
  } else {
    resultsContent = (
      <ul className="divide-y divide-line">
        {results.map((result) => {
          return (
            <li key={result.id}>
              <button
                type="button"
                className="w-full cursor-pointer px-4 py-3 text-left hover:bg-elevated focus-visible:bg-elevated focus-visible:outline-none"
                onClick={onClose}
              >
                <span className="line-clamp-3 text-sm text-fg">
                  {result.content}
                </span>
                <span className="block mt-1 truncate text-xs text-muted">
                  {result.filename}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      return;
    }
    const params = new URLSearchParams({ q: trimmedQuestion });
    setIsSearching(true);
    setError(null);
    try {
      const data = await request(`/search?${params}`);
      setResults(data.results);
    } catch (error) {
      console.error(error);
      setError("Ricerca non riuscita, riprova");
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 md:pt-[15vh]">
      <div
        className="absolute inset-0 bg-canvas/80"
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Cerca nei documenti"
        className="relative w-full max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
      >
        <form
          role="search"
          className="flex items-center gap-3 border-b border-line px-4 py-3"
          onSubmit={handleSubmit}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5 shrink-0 text-muted"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            name="q"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            autoFocus
            autoComplete="off"
            enterKeyHint="search"
            maxLength={maxQuestionLength}
            placeholder="Fai una domanda sui tuoi documenti…"
            aria-label="Domanda"
            className="min-w-0 flex-1 bg-transparent text-base text-fg placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
          <button
            type="button"
            aria-label="Chiudi la ricerca"
            className=" cursor-pointer ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-md hover:bg-elevated focus-visible:bg-elevated"
            onClick={onClose}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto">{resultsContent}</div>
      </div>
    </div>
  );
}
