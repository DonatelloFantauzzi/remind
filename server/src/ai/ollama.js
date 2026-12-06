// Embeddings in sviluppo: Ollama sul Mac
import config from "../config.js";

const ollamaModel = "bge-m3";
const requestTimeoutMs = 30000;

export async function embedWithOllama(texts) {
  const response = await fetch(`${config.ollamaUrl}/api/embed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: ollamaModel, input: texts }),
    signal: AbortSignal.timeout(requestTimeoutMs),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Ollama ha risposto ${response.status}: ${data.error}`);
  }

  return data.embeddings;
}
