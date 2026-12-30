import { useState } from "react";
import { useChatStore } from "./chatStore";
import { useNavigate } from "react-router";

// Il campo per fare una domanda (fase 5)
function QuestionForm({ conversationId }) {
  // 1. il testo scritto (stato locale), sendQuestion e pendingQuestion dallo store
  const [question, setQuestion] = useState("");
  const pendingQuestion = useChatStore((state) => state.pendingQuestion);
  const sendQuestion = useChatStore((state) => state.sendQuestion);

  const navigate = useNavigate();

  // 2. handleSubmit

  async function handleSubmit(e) {
    e.preventDefault();
    if (!question.trim()) return;
    const newConversationId = await sendQuestion(question, conversationId);
    if (!newConversationId) return;
    setQuestion("");
    if (!conversationId) {
      navigate(`/chat/${newConversationId}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
      <input
        disabled={pendingQuestion !== null}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        type="text"
        aria-label="Fai una domanda"
        placeholder="Fai una domanda ai tuoi documenti"
        maxLength={500}
        className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
      />
      <button
        disabled={pendingQuestion !== null}
        type="submit"
        className="cursor-pointer rounded-lg bg-primary px-4 py-2 text-sm text-fg hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Invia
      </button>
    </form>
  );
}

export default QuestionForm;
