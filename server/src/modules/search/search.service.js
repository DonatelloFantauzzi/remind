import { embedTexts } from "../../ai/index.js";
import { findNearestChunks } from "./search.queries.js";

const searchResultLimit = 10;

export async function searchChunks(userId, question) {
  const vectors = await embedTexts([question]);
  const nearestChunks = await findNearestChunks(
    userId,
    vectors[0],
    searchResultLimit,
  );

  return nearestChunks;
}
