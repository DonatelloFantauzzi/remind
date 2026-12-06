// Embeddings in produzione: Cloudflare Workers AI
import config from "../config.js";

const cloudflareModel = "@cf/baai/bge-m3";
const requestTimeoutMs = 30000;

export async function embedWithCloudflare(texts) {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${config.cloudflareAccountId}/ai/run/${cloudflareModel}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.cloudflareApiToken}`,
      },
      body: JSON.stringify({ text: texts }),
      signal: AbortSignal.timeout(requestTimeoutMs),
    },
  );
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `Cloudflare ha risposto ${response.status}: ${JSON.stringify(data.errors)}`,
    );
  }

  return data.result.data;
}
