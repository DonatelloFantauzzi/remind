import config from "../config.js";

const cloudflareEmbeddingModel = "@cf/baai/bge-m3";
const embeddingTimeoutMs = 30000;
const cloudflareGenerationModel = "@cf/google/gemma-4-26b-a4b-it";
const generationTimeoutMs = 60000;
const maxAnswerTokens = 1024;

export async function embedWithCloudflare(texts) {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${config.cloudflareAccountId}/ai/run/${cloudflareEmbeddingModel}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.cloudflareApiToken}`,
      },
      body: JSON.stringify({ text: texts }),
      signal: AbortSignal.timeout(embeddingTimeoutMs),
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

export async function generateWithCloudflare(messages) {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${config.cloudflareAccountId}/ai/run/${cloudflareGenerationModel}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.cloudflareApiToken}`,
      },
      body: JSON.stringify({
        messages,
        max_completion_tokens: maxAnswerTokens,
        chat_template_kwargs: { enable_thinking: false },
      }),
      signal: AbortSignal.timeout(generationTimeoutMs),
    },
  );
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      `Cloudflare ha risposto ${response.status}: ${JSON.stringify(data.errors)}`,
    );
  }

  return data.result.choices[0].message.content;
}
