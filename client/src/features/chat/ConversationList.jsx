// Elenco delle chat nella sidebar (fase 5)
import { useEffect } from "react";
import { useChatStore } from "./chatStore";
import { NavLink } from "react-router";
const chatLinkBaseClass =
  "block truncate rounded-md px-2 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary";
const chatLinkActiveClass = "bg-elevated text-fg";
const chatLinkIdleClass = "text-muted hover:bg-elevated hover:text-fg";

function ConversationList({ onNavigate }) {
  // 1. i quattro pezzi dallo store
  const conversations = useChatStore((state) => state.conversations);
  const conversationsLoaded = useChatStore(
    (state) => state.conversationsLoaded,
  );
  const conversationsError = useChatStore((state) => state.conversationsError);
  const loadConversations = useChatStore((state) => state.loadConversations);
  // 2. al montaggio, carica l'elenco
  useEffect(() => {
    loadConversations();
  }, [loadConversations]);
  // 3. i quattro casi, uno per return
  // in attesa
  if (!conversationsLoaded) {
    return (
      <p role="status" className="px-2 text-sm text-muted">
        Caricamento in corso…
      </p>
    );
  }
  // errore
  if (conversationsError) {
    return (
      <p role="alert" className="px-2 text-sm text-danger">
        {conversationsError}
      </p>
    );
  }
  // nessuna chat
  if (conversations.length === 0) {
    return (
      <p className="px-2 text-sm text-muted">Le tue chat compariranno qui</p>
    );
  }
  // l'elenco
  return (
    <ul className="flex flex-col gap-1 text-sm">
      {conversations.map((conversation) => {
        return (
          <li key={conversation.id}>
            <NavLink
              onClick={onNavigate}
              className={({ isActive }) =>
                `${chatLinkBaseClass} ${isActive ? chatLinkActiveClass : chatLinkIdleClass}`
              }
              to={`/chat/${conversation.id}`}
              title={conversation.title}
            >
              {conversation.title}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}

export default ConversationList;
