// Service del modulo chat: dalla domanda alla risposta con le fonti (fase 5)
import { searchChunks } from "../search/search.service.js";
import { generateText } from "../../ai/index.js";
// Costanti
const similarityThreshold = 0.5;
const maxSourceChunks = 5;
const notFoundAnswer = "Non lo trovo nei tuoi documenti.";
const systemPrompt = `Rispondi in italiano usando solo le fonti fornite. Cita ogni fonte usata con il suo numero tra quadre, per esempio [1]. Se la risposta non si trova nelle fonti, rispondi esattamente: ${notFoundAnswer}`;

export async function askQuestion(userId, question) {
  // 1. ricerca e filtro sulla soglia
  const results = await searchChunks(userId, question);
  const relevantChunks = results
    .filter((result) => result.similarity >= similarityThreshold)
    .slice(0, maxSourceChunks);

  if (relevantChunks.length === 0) {
    return { answer: notFoundAnswer, sources: [] };
  }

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
  const answer = await generateText(messages);

  return answer;

  // 4. le citazioni
}
