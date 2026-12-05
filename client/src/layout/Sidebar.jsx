import { useEffect, useState } from "react";
import Accordion from "../components/Accordion";
import { useAuthStore } from "../features/auth/authStore";
import DocumentList from "../features/documents/DocumentList";

const panelBaseClass =
  "fixed inset-y-0 left-0 z-40 flex min-h-0 w-72 flex-col gap-4 border-r border-line bg-surface p-4 transition-[transform,visibility] duration-200 md:visible md:static md:z-auto md:w-auto md:flex-1 md:translate-x-0 md:border-r-0 md:bg-transparent md:p-0 md:transition-none";
const panelOpenClass = "visible translate-x-0";
const panelClosedClass = "invisible -translate-x-full";

// Lo sfondo scuro dietro il pannello, solo sotto md
const backdropBaseClass =
  "fixed inset-0 z-30 bg-canvas/80 transition-opacity duration-200 md:hidden";
const backdropOpenClass = "opacity-100";
const backdropClosedClass = "pointer-events-none opacity-0";

export default function Sidebar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logout = useAuthStore((state) => state.logout);

  function handleMenuOpen() {
    setIsMenuOpen(true);
  }

  function handleMenuClose() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    function handleWindowKeyDown(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleWindowKeyDown);

    return () => {
      window.removeEventListener("keydown", handleWindowKeyDown);
    };
  }, []);

  return (
    <aside className="flex items-center justify-between gap-4 border-b border-line bg-surface px-4 py-3 md:sticky md:top-0 md:h-screen md:w-64 md:flex-col md:items-stretch md:justify-start md:border-b-0 md:border-r md:py-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleMenuOpen}
          aria-label="Apri il menu"
          aria-controls="sidebar-panel"
          aria-expanded={isMenuOpen}
          className="-ml-1 rounded-md p-1.5 text-muted hover:bg-elevated hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-6 w-6"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <span className="text-lg font-semibold text-fg">Re:Mind</span>
      </div>

      <div
        aria-hidden="true"
        onClick={handleMenuClose}
        className={`${backdropBaseClass} ${isMenuOpen ? backdropOpenClass : backdropClosedClass}`}
      />

      <div
        id="sidebar-panel"
        className={`${panelBaseClass} ${isMenuOpen ? panelOpenClass : panelClosedClass}`}
      >
        <div className="flex justify-end md:hidden">
          <button
            type="button"
            onClick={handleMenuClose}
            aria-label="Chiudi il menu"
            className="rounded-md p-1.5 text-muted hover:bg-elevated hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <Accordion title="Navigazione" defaultOpen>
          <nav aria-label="Navigazione">
            <ul className="flex flex-col gap-1 text-sm">
              <li className="rounded-md bg-elevated px-2 py-1.5 text-fg">
                Grafo
              </li>
              <li className="rounded-md px-2 py-1.5 text-muted">Assistente</li>
              <li className="rounded-md px-2 py-1.5 text-muted">Ricerca</li>
              <li className="rounded-md px-2 py-1.5 text-muted">Timeline</li>
            </ul>
          </nav>
        </Accordion>

        <Accordion title="Documenti" defaultOpen className="flex-1">
          <DocumentList />
        </Accordion>
      </div>

      <button
        type="button"
        onClick={logout}
        className="rounded-lg border border-line px-3 py-1.5 text-sm text-fg hover:bg-elevated focus:outline-none focus:ring-2 focus:ring-secondary cursor-pointer"
      >
        Esci
      </button>
    </aside>
  );
}
