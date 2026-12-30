import { useState } from "react";

export default function Accordion({
  title,
  defaultOpen = false,
  className = "",
  children,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  function handleToggle() {
    setIsOpen((currentOpen) => !currentOpen);
  }

  return (
    <section className={`flex min-h-0 flex-col ${isOpen ? className : ""}`}>
      <h2>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={handleToggle}
          className="flex w-full cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium uppercase tracking-wide text-muted hover:text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="currentColor"
            className={`h-3 w-3 shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`}
          >
            <path d="M6 4l4 4-4 4z" />
          </svg>
          {title}
        </button>
      </h2>
      <div
        className={`mt-2 min-h-0 flex-1 overflow-y-auto ${isOpen ? "" : "hidden"}`}
      >
        {children}
      </div>
    </section>
  );
}
