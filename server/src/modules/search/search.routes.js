// gli import di Router e requireAuth: copiali da documents.routes.js
import express from "express";
import requireAuth from "../../middleware/requireAuth.js";
import { searchChunks } from "./search.service.js";

const maxQuestionLength = 500;

const routerSearch = express.Router();

routerSearch.get("/", requireAuth, async (req, res) => {
  const search = req.query.q;
  const userId = req.userId;
  if (typeof search !== "string") {
    return res.status(400).json({ error: "Domanda mancante" });
  }
  const formattedSearch = search.trim();
  if (!formattedSearch) {
    return res.status(400).json({ error: "Domanda mancante" });
  }
  if (formattedSearch.length > maxQuestionLength) {
    return res.status(400).json({ error: "Domanda troppo lunga" });
  }

  const results = await searchChunks(userId, formattedSearch);
  return res.status(200).json({ results });
});

export default routerSearch;
