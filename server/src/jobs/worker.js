// server/src/jobs/worker.js
// Il worker: l'addetto nel retro della lavanderia.
// Prende un job pending alla volta, divide in pezzi il testo del documento,
// salva i pezzi e chiude il job (done o failed). Gira dentro il processo di Express,
// senza che nessuna richiesta lo chiami.

import pool from "../db/pool.js";
import { claimNextJob, completeJob, failJob } from "./jobs.queries.js";
import {
  findDocumentText,
  createChunk,
} from "../modules/documents/documents.queries.js";
import { chunkText } from "../modules/documents/chunk.js";
import { updateJobProgress } from "./jobs.queries.js";
import { embedTexts } from "../ai/index.js";

// Quanto aspettare prima del prossimo giro quando la fila è vuota, in millisecondi
const idleDelayMs = 3000;
const embeddingBatchSize = 16;
const userErrorMessage = `Elaborazione del documento non riuscita`;

// Un giro: prende al massimo un job e lo lavora.
// Restituisce true se ha trovato un job, false se la fila era vuota:
// al ciclo serve per decidere se ripartire subito o aspettare.
async function processNextJob() {
  const job = await claimNextJob();

  if (!job) {
    return false;
  }

  const document = await findDocumentText(job.document_id, job.user_id);
  if (!document) {
    console.error(`Job ${job.id}: documento non trovato`);
    await failJob(job.id, userErrorMessage);
    return true;
  }

  const chunks = chunkText(document.text);

  await updateJobProgress(job.id, "embedding", 10);

  const chunkContents = chunks.map((chunk) => {
    return chunk.content;
  });

  const vectors = [];
  try {
    for (
      let batchStart = 0;
      batchStart < chunkContents.length;
      batchStart += embeddingBatchSize
    ) {
      const batch = chunkContents.slice(
        batchStart,
        batchStart + embeddingBatchSize,
      );
      const batchVectors = await embedTexts(batch);
      vectors.push(...batchVectors);
      const progress = Math.round(
        10 + (vectors.length / chunkContents.length) * 80,
      );
      await updateJobProgress(job.id, "embedding", progress);
    }
    if (vectors.length !== chunkContents.length) {
      throw new Error(`le lunghezze dei vettori e dei chunk non sono uguali`);
    }
  } catch (error) {
    console.error(error);
    await failJob(job.id, userErrorMessage);
    return true;
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    for (const [chunkPosition, chunk] of chunks.entries()) {
      await createChunk(
        client,
        job.document_id,
        job.user_id,
        chunk.chunkIndex,
        chunk.startOffset,
        chunk.endOffset,
        chunk.content,
        vectors[chunkPosition],
      );
    }
    await completeJob(client, job.id);
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error(err);
    await failJob(job.id, userErrorMessage);
  } finally {
    client.release();
  }

  return true;
}

// Il ciclo: un giro, poi programma il prossimo (pezzo C).
// La chiama index.js dopo listen.
export async function startWorker() {
  let foundJob = false;
  try {
    foundJob = await processNextJob();
  } catch (error) {
    console.error(error);
  }

  setTimeout(startWorker, foundJob ? 0 : idleDelayMs);
}
