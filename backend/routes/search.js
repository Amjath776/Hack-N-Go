/**
 * Search Routes
 * Semantic vector search with in-memory cosine similarity computation.
 */

const express = require("express");
const axios = require("axios");
const Document = require("../models/Document");

const router = express.Router();
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://localhost:8000";

/**
 * Cosine similarity between two vectors.
 */
function cosineSimilarity(a, b) {
  if (!a || !b || a.length !== b.length || a.length === 0) return 0;
  let dot = 0,
    normA = 0,
    normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

/**
 * Extract key phrases from the query for "AI understanding" display.
 */
function analyzeQuery(query) {
  const stopWords = new Set([
    "a","an","the","is","are","was","were","be","been","being",
    "have","has","had","do","does","did","will","would","shall",
    "should","may","might","can","could","about","above","after",
    "again","all","also","and","any","at","because","before",
    "between","both","but","by","for","from","how","i","if","in",
    "into","it","its","just","me","more","most","my","no","nor",
    "not","of","on","or","other","our","out","over","own","so",
    "some","such","than","that","their","them","then","there",
    "these","they","this","those","through","to","too","under",
    "up","very","what","when","where","which","while","who",
    "whom","why","with","you","your","find","show","get","give",
    "documents","related",
  ]);

  const words = query.toLowerCase().split(/\s+/);
  const keywords = words.filter((w) => w.length > 2 && !stopWords.has(w));

  // Build bigrams
  const phrases = [];
  for (let i = 0; i < keywords.length - 1; i++) {
    phrases.push(`${keywords[i]} ${keywords[i + 1]}`);
  }

  return {
    original_query: query,
    keywords,
    key_phrases: phrases.length > 0 ? phrases : keywords,
    intent: keywords.length > 0
      ? `Searching for documents related to: ${keywords.join(", ")}`
      : "General search",
  };
}

// ── POST /api/search — Semantic search ──────────────────────────────────────

router.post("/", async (req, res) => {
  try {
    const { query, limit = 10 } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({ error: "query is required" });
    }

    const searchStart = Date.now();

    // 1. Analyse query
    const queryAnalysis = analyzeQuery(query);

    // 2. Get query embedding from AI service
    let queryEmbedding = [];
    let embeddingTime = 0;

    try {
      const aiRes = await axios.post(`${AI_SERVICE_URL}/embed`, {
        text: query,
      });
      queryEmbedding = aiRes.data.embedding;
      embeddingTime = aiRes.data.processing_time_ms;
    } catch {
      return res
        .status(503)
        .json({ error: "AI service unavailable – cannot perform semantic search" });
    }

    // 3. Retrieve all documents that have embeddings
    const docs = await Document.find({ "embedding.0": { $exists: true } }).lean();

    // 4. Compute cosine similarity and rank
    const scored = docs.map((doc) => {
      const similarity = cosineSimilarity(queryEmbedding, doc.embedding);

      // Generate a snippet (first 250 chars of content)
      const snippet =
        doc.content.length > 250
          ? doc.content.substring(0, 250) + "…"
          : doc.content;

      return {
        _id: doc._id,
        title: doc.title,
        content: doc.content,
        snippet,
        category: doc.category,
        tags: doc.tags,
        created_at: doc.created_at,
        similarity: Math.round(similarity * 10000) / 10000,
      };
    });

    // Sort descending by similarity
    scored.sort((a, b) => b.similarity - a.similarity);
    const results = scored.slice(0, Number(limit));

    const totalTime = Date.now() - searchStart;

    // 5. Similarity distribution for the chart
    const distribution = {
      "0.0-0.2": 0,
      "0.2-0.4": 0,
      "0.4-0.6": 0,
      "0.6-0.8": 0,
      "0.8-1.0": 0,
    };
    scored.forEach((s) => {
      if (s.similarity >= 0.8) distribution["0.8-1.0"]++;
      else if (s.similarity >= 0.6) distribution["0.6-0.8"]++;
      else if (s.similarity >= 0.4) distribution["0.4-0.6"]++;
      else if (s.similarity >= 0.2) distribution["0.2-0.4"]++;
      else distribution["0.0-0.2"]++;
    });

    res.json({
      query: query,
      query_analysis: queryAnalysis,
      results,
      total_documents_searched: docs.length,
      metrics: {
        embedding_time_ms: embeddingTime,
        search_time_ms: totalTime - embeddingTime,
        total_time_ms: totalTime,
      },
      similarity_distribution: distribution,
    });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ── POST /api/search/similar/:id — Find similar documents ──────────────────

router.post("/similar/:id", async (req, res) => {
  try {
    const { limit = 5 } = req.body;
    const sourceDoc = await Document.findById(req.params.id).lean();

    if (!sourceDoc) {
      return res.status(404).json({ error: "Document not found" });
    }

    if (!sourceDoc.embedding || sourceDoc.embedding.length === 0) {
      return res.status(400).json({ error: "Document has no embedding" });
    }

    const docs = await Document.find({
      _id: { $ne: sourceDoc._id },
      "embedding.0": { $exists: true },
    }).lean();

    const scored = docs.map((doc) => ({
      _id: doc._id,
      title: doc.title,
      snippet:
        doc.content.length > 200
          ? doc.content.substring(0, 200) + "…"
          : doc.content,
      category: doc.category,
      tags: doc.tags,
      similarity:
        Math.round(cosineSimilarity(sourceDoc.embedding, doc.embedding) * 10000) /
        10000,
    }));

    scored.sort((a, b) => b.similarity - a.similarity);

    res.json({ source: sourceDoc.title, similar: scored.slice(0, Number(limit)) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
