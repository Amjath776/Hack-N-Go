/**
 * Document Routes
 * CRUD operations for MongoDB documents with AI-powered embedding generation.
 */

const express = require("express");
const axios = require("axios");
const Document = require("../models/Document");

const router = express.Router();
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || "http://localhost:8000";

// ── POST /api/documents — Insert a new document ────────────────────────────

router.post("/", async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;

    if (!title || !content || !category) {
      return res
        .status(400)
        .json({ error: "title, content, and category are required" });
    }

    // Generate embedding via AI service
    const textToEmbed = `${title}. ${content}`;
    let embedding = [];
    let embeddingTime = 0;

    try {
      const aiRes = await axios.post(`${AI_SERVICE_URL}/embed`, {
        text: textToEmbed,
      });
      embedding = aiRes.data.embedding;
      embeddingTime = aiRes.data.processing_time_ms;
    } catch (aiErr) {
      console.warn("⚠️  AI service unavailable, storing without embedding");
    }

    const doc = await Document.create({
      title,
      content,
      category,
      tags: tags || [],
      embedding,
    });

    res.status(201).json({
      document: doc,
      embedding_time_ms: embeddingTime,
      has_embedding: embedding.length > 0,
    });
  } catch (err) {
    console.error("Error creating document:", err);
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/documents — List all documents ─────────────────────────────────

router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 50, category } = req.query;
    const filter = category ? { category } : {};

    const [documents, total] = await Promise.all([
      Document.find(filter)
        .sort({ created_at: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit)),
      Document.countDocuments(filter),
    ]);

    res.json({
      documents,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/documents/stats — Aggregate statistics ─────────────────────────

router.get("/stats", async (req, res) => {
  try {
    const [total, categories, recentDocs] = await Promise.all([
      Document.countDocuments(),
      Document.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Document.find().sort({ created_at: -1 }).limit(5),
    ]);

    const withEmbeddings = await Document.countDocuments({
      "embedding.0": { $exists: true },
    });

    res.json({
      total,
      with_embeddings: withEmbeddings,
      categories: categories.map((c) => ({ name: c._id, count: c.count })),
      recent: recentDocs,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/documents/:id — Single document ────────────────────────────────

router.get("/:id", async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: "Document not found" });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── DELETE /api/documents/:id — Delete document ─────────────────────────────

router.delete("/:id", async (req, res) => {
  try {
    const doc = await Document.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: "Document not found" });
    res.json({ message: "Document deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
