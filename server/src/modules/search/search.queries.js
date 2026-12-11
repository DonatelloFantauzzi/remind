import pool from "../../db/pool.js";

export async function findNearestChunks(userId, questionEmbedding, limit) {
  const result = await pool.query(
    "SELECT c.id, c.document_id, c.content, d.filename, 1 - (c.embedding <=> $2::vector) AS similarity FROM chunks AS c JOIN documents AS d ON d.id=c.document_id WHERE c.user_id=$1 AND c.embedding IS NOT NULL ORDER BY c.embedding <=> $2::vector LIMIT $3",
    [userId, JSON.stringify(questionEmbedding), limit],
  );

  return result.rows;
}
