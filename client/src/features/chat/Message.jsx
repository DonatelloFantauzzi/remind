// Una battuta della conversazione (fase 5)
import Markdown from "react-markdown";
import SourceList from "./SourceList";
import { useState } from "react";
import DocumentViewer from "../documents/DocumentViewer";

const messageBaseClass = "rounded-2xl px-4 py-3 text-sm";
const messageUserClass =
  "ml-auto max-w-[80%] bg-primary text-fg whitespace-pre-wrap";
const messageAssistantClass = "mr-auto w-full bg-surface text-fg";

const citationPattern = /\[([\d, ]+)\]/g;

function linkCitations(content) {
  return content.replace(citationPattern, (match, group) =>
    group
      .split(",")
      .map((number) => `[${number.trim()}](#${number.trim()})`)
      .join(" "),
  );
}

function Message({ message }) {
  const [openChunkId, setOpenChunkId] = useState(null);

  function onClose() {
    setOpenChunkId(null);
  }
  function handleCitationClick(href) {
    const citationNumber = Number(href.slice(1));
    const source = message.sources.find(
      (source) => source.citation_number === citationNumber,
    );
    setOpenChunkId(source?.chunk_id);
  }
  return (
    <li
      className={`${messageBaseClass} ${message.role === "user" ? messageUserClass : messageAssistantClass}`}
    >
      {message.role === "user" ? (
        message.content
      ) : (
        <>
          <div className="prose prose-sm prose-invert max-w-none">
            <Markdown
              components={{
                a: ({ href, children }) => (
                  <button
                    type="button"
                    onClick={() => handleCitationClick(href)}
                    className="cursor-pointer font-medium text-accent hover:underline"
                  >
                    [{children}]
                  </button>
                ),
              }}
            >
              {linkCitations(message.content)}
            </Markdown>
          </div>
          <SourceList
            onSourceOpen={(chunkId) => setOpenChunkId(chunkId)}
            sources={message.sources}
          />
          {openChunkId && (
            <DocumentViewer chunkId={openChunkId} onClose={onClose} />
          )}
        </>
      )}
    </li>
  );
}

export default Message;
