// L'unica porta verso l'AI: sceglie il fornitore degli embeddings
import config from "../config.js";
import { embedWithOllama, generateWithOllama } from "./ollama.js";
import { embedWithCloudflare, generateWithCloudflare } from "./cloudflare.js";

export async function embedTexts(texts) {
  if (config.embeddingProvider === "ollama") {
    const vectors = await embedWithOllama(texts);
    return vectors;
  }

  if (config.embeddingProvider === "cloudflare") {
    const vectors = await embedWithCloudflare(texts);
    return vectors;
  }

  throw new Error(
    `Fornitore di embeddings non supportato: ${config.embeddingProvider}`,
  );
}

export async function generateText(messages) {
  if (config.generationProvider === "ollama") {
    const answer = await generateWithOllama(messages);
    return answer;
  }

  if (config.generationProvider === "cloudflare") {
    const answer = await generateWithCloudflare(messages);
    return answer;
  }

  throw new Error(
    `Fornitore di generazione non supportato: ${config.generationProvider}`,
  );
}
