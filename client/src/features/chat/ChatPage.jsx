// Pagina dell'assistente (fase 5)
import { useParams } from "react-router";
function ChatPage() {
  // 1. l'id della chat, dall'indirizzo
  const { conversationId } = useParams();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col">
      <h1 className="text-2xl font-semibold">Assistente</h1>
      <p className="mt-2 text-muted">
        {conversationId ? conversationId : "Nuova Chat"}
      </p>
    </div>
  );
}

export default ChatPage;
