// Pagina dell'assistente (fase 5)
import { useParams } from "react-router";
import { useChatStore } from "./chatStore";
import { useEffect } from "react";
import Message from "./Message";
import QuestionForm from "./QuestionForm";
function ChatPage() {
  // 1. l'id della chat, dall'indirizzo
  const { conversationId } = useParams();
  const messages = useChatStore((state) => state.messages);
  const messagesLoaded = useChatStore((state) => state.messagesLoaded);
  const messagesError = useChatStore((state) => state.messagesError);
  const loadMessages = useChatStore((state) => state.loadMessages);
  const pendingQuestion = useChatStore((state) => state.pendingQuestion);
  const askError = useChatStore((state) => state.askError);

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
        {pendingQuestion && (
          <>
            <Message
              message={{ role: "user", content: pendingQuestion, sources: [] }}
            />
            <li role="status" className="animate-pulse text-sm text-muted">
              Sto scrivendo…
            </li>
          </>
        )}
      </ul>
      {askError && (
        <p role="alert" className="mt-4 text-sm text-danger">
          {askError}
        </p>
      )}
      <QuestionForm conversationId={conversationId} />
    </div>
  );
}

export default ChatPage;
