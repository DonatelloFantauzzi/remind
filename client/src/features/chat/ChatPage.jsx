// Pagina dell'assistente (fase 5)
import { useParams } from "react-router";
import { useChatStore } from "./chatStore";
import { useEffect } from "react";
import Message from "./Message";
function ChatPage() {
  // 1. l'id della chat, dall'indirizzo
  const { conversationId } = useParams();
  const messages = useChatStore((state) => state.messages);
  const messagesLoaded = useChatStore((state) => state.messagesLoaded);
  const messagesError = useChatStore((state) => state.messagesError);
  const loadMessages = useChatStore((state) => state.loadMessages);

  useEffect(() => {
    if (conversationId) {
      loadMessages(conversationId);
    }
  }, [loadMessages, conversationId]);

  if (!conversationId) {
    return <p className="text-muted">Fai una domanda ai tuoi documenti</p>;
  }

  if (!messagesLoaded) {
    return (
      <p role="status" className="text-muted">
        Caricamento in corso…
      </p>
    );
  }

  if (messagesError) {
    return (
      <p role="alert" className="text-danger">
        {messagesError}
      </p>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col">
      <h1 className="text-2xl font-semibold">Assistente</h1>
      <ul className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        {messages.map((message) => {
          return <Message key={message.id} message={message} />;
        })}
      </ul>
    </div>
  );
}

export default ChatPage;
