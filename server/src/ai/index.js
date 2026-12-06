// L'unica porta verso l'AI: sceglie il fornitore degli embeddings
import config from "../config.js";
import { embedWithOllama } from "./ollama.js";
import { embedWithCloudflare } from "./cloudflare.js";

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
