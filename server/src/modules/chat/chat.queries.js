// Query del modulo chat: conversazioni, messaggi e fonti (fase 5)
// findConversationById usa il pool; le altre ricevono il client della transazione
import pool from "../../db/pool.js";

export async function findConversationById(conversationId, userId) {
  const result = await pool.query(
    " SELECT id FROM conversations WHERE id=$1 AND user_id=$2 ",
    [conversationId, userId],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
}

export async function createConversation(client, userId, title) {
  const result = await client.query(
    "INSERT INTO conversations(user_id, title) VALUES($1, $2) RETURNING id",
    [userId, title],
  );

  return result.rows[0];
}

export async function createMessage(client, conversationId, role, content) {
  const result = await client.query(
    "INSERT INTO messages(conversation_id, role, content) VALUES($1, $2, $3) RETURNING id",
    [conversationId, role, content],
  );

  return result.rows[0];
}

export async function createMessageSource(
  client,
  messageId,
  chunkId,
  citationNumber,
) {
  const result = await client.query(
    "INSERT INTO message_sources(message_id, chunk_id, citation_number) VALUES($1, $2, $3)",
    [messageId, chunkId, citationNumber],
  );
}

export async function touchConversation(client, conversationId) {
  const result = await client.query(
    "UPDATE conversations SET updated_at=now() WHERE id=$1",
    [conversationId],
  );
}

export async function findConversationsByUser(userId) {
  const result = await pool.query(
    "SELECT id, title, updated_at FROM conversations WHERE user_id=$1 ORDER BY updated_at DESC",
    [userId],
  );

  return result.rows;
}

export async function findMessagesByConversation(conversationId) {
  const result = await pool.query(
    "SELECT id, role, content, created_at FROM messages WHERE conversation_id=$1 ORDER BY created_at",
    [conversationId],
  );

  return result.rows;
}

export async function findSourcesByConversation(conversationId) {
  const result = await pool.query(
    "SELECT ms.message_id, ms.citation_number, ms.chunk_id, c.document_id, d.filename FROM message_sources AS ms JOIN messages AS m ON m.id=ms.message_id LEFT JOIN chunks AS c ON c.id=ms.chunk_id LEFT JOIN documents AS d ON d.id = c.document_id WHERE m.conversation_id=$1 ORDER BY ms.citation_number",
    [conversationId],
  );

  return result.rows;
}
