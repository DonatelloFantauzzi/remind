// Una battuta della conversazione (fase 5)
import Markdown from "react-markdown";
import SourceList from "./SourceList";

const messageBaseClass = "rounded-2xl px-4 py-3 text-sm";
const messageUserClass =
  "ml-auto max-w-[80%] bg-primary text-fg whitespace-pre-wrap";
const messageAssistantClass = "mr-auto w-full bg-surface text-fg";

function Message({ message }) {
  return (
    <li
      className={`${messageBaseClass} ${message.role === "user" ? messageUserClass : messageAssistantClass}`}
    >
      {message.role === "user" ? (
        message.content
      ) : (
        <>
          <div className="prose prose-sm prose-invert max-w-none">
            <Markdown>{message.content}</Markdown>
          </div>
          <SourceList sources={message.sources} />
        </>
      )}
    </li>
  );
}

export default Message;
