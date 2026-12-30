import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import Accordion from "../components/Accordion";
import { useAuthStore } from "../features/auth/authStore";
import DocumentList from "../features/documents/DocumentList";
import CommandSearch from "../features/search/CommandSearch";
import ConversationList from "../features/chat/ConversationList";

const panelBaseClass =
  "fixed inset-y-0 left-0 z-40 flex min-h-0 w-72 flex-col gap-4 border-r border-line bg-surface p-4 transition-[transform,visibility] duration-200 md:visible md:static md:z-auto md:w-auto md:flex-1 md:translate-x-0 md:border-r-0 md:bg-transparent md:p-0 md:transition-none";
const panelOpenClass = "visible translate-x-0";
const panelClosedClass = "invisible -translate-x-full";

// Lo sfondo scuro dietro il pannello, solo sotto md
const backdropBaseClass =
  "fixed inset-0 z-30 bg-canvas/80 transition-opacity duration-200 md:hidden";
const backdropOpenClass = "opacity-100";
const backdropClosedClass = "pointer-events-none opacity-0";

// I link della navigazione
const navLinkBaseClass =
  "block rounded-md px-2 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary";
const navLinkActiveClass = "bg-elevated text-fg";
const navLinkIdleClass = "text-muted hover:bg-elevated hover:text-fg";

export default function Sidebar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const logout = useAuthStore((state) => state.logout);

  function handleMenuOpen() {
    setIsMenuOpen(true);
  }

  function handleMenuClose() {
    setIsMenuOpen(false);
  }

  function handleSearchOpen() {
    setIsSearchOpen(true);
  }

  function handleSearchClose() {
    setIsSearchOpen(false);
  }

  useEffect(() => {
    function handleWindowKeyDown(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
      }

      if (
        (event.metaKey || event.ctrlKey) &&
        (event.key === "k" || event.key === "K")
      ) {
        event.preventDefault();
        setIsSearchOpen((currentState) => !currentState);
      }
    }

    window.addEventListener("keydown", handleWindowKeyDown);

    return () => {
      window.removeEventListener("keydown", handleWindowKeyDown);
    };
  }, []);

  return (
    <>
      {isSearchOpen && <CommandSearch onClose={handleSearchClose} />}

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

        <button
          type="button"
          onClick={handleSearchOpen}
          aria-label="Cerca nei documenti"
          aria-haspopup="dialog"
          aria-keyshortcuts="Meta+K Control+K"
          className="ml-auto cursor-pointer rounded-md p-1.5 text-muted hover:bg-elevated hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary md:ml-0 md:flex md:items-center md:gap-2 md:rounded-lg md:border md:border-line md:px-3 md:py-2 md:text-sm"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5 md:h-4 md:w-4"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <span className="hidden md:inline">Cerca</span>
          <kbd className="ml-auto hidden rounded border border-line px-1.5 py-0.5 font-sans text-xs text-muted md:inline">
            ⌘K
          </kbd>
        </button>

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
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `${navLinkBaseClass} ${isActive ? navLinkActiveClass : navLinkIdleClass}`
                    }
                    onClick={handleMenuClose}
                    to="/graph"
                  >
                    Grafo
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `${navLinkBaseClass} ${isActive ? navLinkActiveClass : navLinkIdleClass}`
                    }
                    onClick={handleMenuClose}
                    to="/chat"
                  >
                    Assistente
                  </NavLink>
                </li>
              </ul>
            </nav>
          </Accordion>

          <Accordion title="Documenti" defaultOpen className="flex-1">
            <DocumentList />
          </Accordion>

          <Accordion title="Chat" defaultOpen className="flex-1">
            <ConversationList onNavigate={handleMenuClose} />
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
    </>
  );
}
