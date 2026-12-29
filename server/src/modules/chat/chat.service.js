// Service del modulo chat: dalla domanda alla risposta con le fonti (fase 5)
import { searchChunks } from "../search/search.service.js";
import { generateText } from "../../ai/index.js";
import {
  createConversation,
  createMessage,
  createMessageSource,
  findConversationById,
  findConversationsByUser,
  findMessagesByConversation,
  findSourcesByConversation,
  touchConversation,
} from "./chat.queries.js";
import pool from "../../db/pool.js";
// Costanti
const similarityThreshold = 0.5;
const maxSourceChunks = 5;
const notFoundAnswer = "Non lo trovo nei tuoi documenti.";
const systemPrompt = `Rispondi in italiano usando solo le fonti fornite. Cita ogni fonte usata con il suo numero tra quadre, per esempio [1]. Se la risposta non si trova nelle fonti, rispondi esattamente: ${notFoundAnswer}`;
const citationPattern = /\[([\d, ]+)\]/g;

export async function askQuestion(userId, question, conversationId) {
  let answer;
  let sources;
  if (conversationId) {
    const conversation = await findConversationById(conversationId, userId);
    if (!conversation) {
      const error = new Error("Conversazione non trovata");
      error.status = 404;
      throw error;
    }
  }
  // 1. ricerca e filtro sulla soglia
  const results = await searchChunks(userId, question);
  const relevantChunks = results
    .filter((result) => result.similarity >= similarityThreshold)
    .slice(0, maxSourceChunks);

  if (relevantChunks.length === 0) {
    answer = notFoundAnswer;
    sources = [];
  } else {
    // 2. il prompt
    const sourcesText = relevantChunks
      .map((chunk, index) => {
        return `[${index + 1}] ${chunk.filename}\n${chunk.content}`;
      })
      .join("\n\n");

    const messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: `${sourcesText}\n\nDomanda: ${question}` },
    ];

    // 3. la risposta del modello
    answer = await generateText(messages);

    // 4. le citazioni
    const citationMatches = [...answer.matchAll(citationPattern)];

    const citedNumbers = citationMatches.flatMap((match) =>
      match[1].split(",").map((part) => Number(part)),
    );

    const validNumbers = [
      ...new Set(
        citedNumbers.filter((n) => n >= 1 && n <= relevantChunks.length),
      ),
    ];

    sources = validNumbers.map((n) => {
      const chunk = relevantChunks[n - 1];
      return {
        citation_number: n,
        chunk_id: chunk.id,
        document_id: chunk.document_id,
        filename: chunk.filename,
      };
    });
  }

  const client = await pool.connect();
  let currentConversationId;

  try {
    await client.query("BEGIN");
    currentConversationId = conversationId;

    if (!currentConversationId) {
      const newConversation = await createConversation(
        client,
        userId,
        question,
      );
      currentConversationId = newConversation.id;
    }

    await createMessage(client, currentConversationId, "user", question);
    const assistantMessage = await createMessage(
      client,
      currentConversationId,
      "assistant",
      answer,
    );

    for (const source of sources) {
      await createMessageSource(
        client,
        assistantMessage.id,
        source.chunk_id,
        source.citation_number,
      );
    }

    await touchConversation(client, currentConversationId);

    await client.query("COMMIT");
    return { conversationId: currentConversationId, answer, sources };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function getConversations(userId) {
  const conversations = await findConversationsByUser(userId);

  return conversations;
}

export async function getConversation(userId, conversationId) {
  const conversation = await findConversationById(conversationId, userId);
  if (!conversation) {
    const error = new Error("Conversazione non trovata");
    error.status = 404;
    throw error;
  }

  const messages = await findMessagesByConversation(conversationId);
  const sources = await findSourcesByConversation(conversationId);

  // a ogni battuta attacchiamo le sue fonti
  const messagesWithSources = messages.map((message) => {
    const messageSources = sources.filter(
      (source) => source.message_id === message.id,
    );
    return { ...message, sources: messageSources };
  });

  return messagesWithSources;
}
