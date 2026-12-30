// Pagina dell'assistente (fase 5)
import { useParams } from "react-router";
import { useChatStore } from "./chatStore";
import { useEffect, useRef } from "react";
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
  const clearMessages = useChatStore((state) => state.clearMessages);
  const pendingConversationId = useChatStore(
    (state) => state.pendingConversationId,
  );

  const bottomRef = useRef(null);

  useEffect(() => {
    if (conversationId) {
      loadMessages(conversationId);
    } else {
      clearMessages();
    }
  }, [loadMessages, conversationId, clearMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView();
  }, [messages, pendingQuestion]);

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
    <div className="mx-auto -mb-6 flex min-h-[calc(100dvh-5.5rem)] w-full max-w-3xl flex-col md:min-h-[calc(100dvh-1.5rem)]">
      <h1 className="text-2xl font-semibold">Assistente</h1>
      {messages.length === 0 && !pendingQuestion && (
        <p className="mt-2 text-muted">Fai una domanda ai tuoi documenti</p>
      )}
      <ul className="mt-6 flex flex-1 flex-col gap-4">
        {messages.map((message) => {
          return <Message key={message.id} message={message} />;
        })}
        {pendingQuestion && pendingConversationId === conversationId && (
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
      <div className="sticky bottom-0 bg-canvas pb-6 pt-4">
        {askError && (
          <p role="alert" className="mt-4 text-sm text-danger">
            {askError}
          </p>
        )}
        <QuestionForm conversationId={conversationId} />
      </div>
      <div ref={bottomRef}></div>
    </div>
  );
}

export default ChatPage;
