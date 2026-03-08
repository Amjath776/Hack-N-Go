/**
 * Document Model
 * Mongoose schema for stored documents with embedding vectors.
 */

const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: true },
    content: { type: String, required: true },
    category: { type: String, required: true, index: true },
    tags: { type: [String], default: [] },
    embedding: { type: [Number], default: [] },
    created_at: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        // Omit the raw embedding from normal JSON responses (large array)
        delete ret.embedding;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model("Document", documentSchema);
