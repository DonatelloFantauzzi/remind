let allowedEmails;
if (process.env.ALLOWED_EMAILS) {
  allowedEmails = process.env.ALLOWED_EMAILS.split(",").map((email) =>
    email.trim().toLowerCase(),
  );
} else {
  allowedEmails = null;
}

const config = {
  databaseUrl: process.env.DATABASE_URL,
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET,
  isProduction: process.env.NODE_ENV === "production",
  googleClientId: process.env.GOOGLE_CLIENT_ID,
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
  githubClientId: process.env.GITHUB_CLIENT_ID,
  githubClientSecret: process.env.GITHUB_CLIENT_SECRET,
  appUrl: process.env.APP_URL,
  allowedEmails,
  embeddingProvider: process.env.EMBEDDING_PROVIDER,
  ollamaUrl: process.env.OLLAMA_URL || "http://localhost:11434",
  cloudflareAccountId: process.env.CLOUDFLARE_ACCOUNT_ID,
  cloudflareApiToken: process.env.CLOUDFLARE_API_TOKEN,
  generationProvider: process.env.GENERATION_PROVIDER,
};

if (!config.databaseUrl) {
  throw new Error("DATABASE_URL mancante");
}

if (!config.jwtSecret) {
  throw new Error("JWT_SECRET mancante");
}

if (!config.googleClientId) {
  throw new Error("GOOGLE_CLIENT_ID mancante");
}

if (!config.googleClientSecret) {
  throw new Error("GOOGLE_CLIENT_SECRET mancante");
}

if (!config.appUrl) {
  throw new Error("APP_URL mancante");
}

if (!config.githubClientId) {
  throw new Error("GITHUB_CLIENT_ID mancante");
}

if (!config.githubClientSecret) {
  throw new Error("GITHUB_CLIENT_SECRET mancante");
}

if (
  !config.embeddingProvider ||
  (config.embeddingProvider !== "ollama" &&
    config.embeddingProvider !== "cloudflare")
) {
  throw new Error("EMBEDDING_PROVIDER mancante o diverso da ollama/cloudflare");
}

if (
  !config.generationProvider ||
  (config.generationProvider !== "ollama" &&
    config.generationProvider !== "cloudflare")
) {
  throw new Error(
    "GENERATION_PROVIDER mancante o diverso da ollama/cloudflare",
  );
}

if (
  (config.embeddingProvider === "cloudflare" ||
    config.generationProvider === "cloudflare") &&
  (!config.cloudflareAccountId || !config.cloudflareApiToken)
) {
  throw new Error("CLOUDFLARE_ACCOUNT_ID o CLOUDFLARE_API_TOKEN mancanti");
}

export default config;
