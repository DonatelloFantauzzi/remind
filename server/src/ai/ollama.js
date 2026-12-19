import config from "../config.js";

const ollamaEmbeddingModel = "bge-m3";
const embeddingTimeoutMs = 30000;
const ollamaGenerationModel = "gemma4:12b";
const generationTimeoutMs = 120000;
const maxAnswerTokens = 1024;

export async function embedWithOllama(texts) {
  const response = await fetch(`${config.ollamaUrl}/api/embed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: ollamaEmbeddingModel, input: texts }),
    signal: AbortSignal.timeout(embeddingTimeoutMs),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Ollama ha risposto ${response.status}: ${data.error}`);
  }

  return data.embeddings;
}

export async function generateWithOllama(messages) {
  const response = await fetch(`${config.ollamaUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: ollamaGenerationModel,
      messages,
      stream: false,
      think: false,
      options: { num_predict: maxAnswerTokens },
    }),
    signal: AbortSignal.timeout(generationTimeoutMs),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Ollama ha risposto ${response.status}: ${data.error}`);
  }

  return data.message.content;
}
