"""
AI/NLP Microservice for Semantic Search Engine
Generates text embeddings using sentence-transformers and computes similarity scores.
"""

import time
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer

# ── App Setup ────────────────────────────────────────────────────────────────

app = FastAPI(
    title="Semantic Search AI Service",
    description="Embedding generation and similarity computation microservice",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Model Loading ────────────────────────────────────────────────────────────

MODEL_NAME = "all-MiniLM-L6-v2"
model: SentenceTransformer = None


@app.on_event("startup")
async def load_model():
    global model
    print(f"Loading model: {MODEL_NAME}...")
    start = time.time()
    model = SentenceTransformer(MODEL_NAME)
    elapsed = time.time() - start
    print(f"Model loaded in {elapsed:.2f}s  |  Embedding dim: {model.get_sentence_embedding_dimension()}")


# ── Request / Response Schemas ───────────────────────────────────────────────

class EmbedRequest(BaseModel):
    text: str

class EmbedBatchRequest(BaseModel):
    texts: list[str]

class SimilarityRequest(BaseModel):
    text1: str
    text2: str

class EmbedResponse(BaseModel):
    embedding: list[float]
    dimension: int
    processing_time_ms: float

class EmbedBatchResponse(BaseModel):
    embeddings: list[list[float]]
    dimension: int
    count: int
    processing_time_ms: float

class SimilarityResponse(BaseModel):
    similarity: float
    processing_time_ms: float

class HealthResponse(BaseModel):
    status: str
    model: str
    embedding_dimension: int


# ── Helper ───────────────────────────────────────────────────────────────────

def preprocess(text: str) -> str:
    """Clean and normalise input text."""
    text = text.strip()
    text = " ".join(text.split())  # collapse whitespace
    return text


def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    """Compute cosine similarity between two vectors."""
    dot = np.dot(a, b)
    norm = np.linalg.norm(a) * np.linalg.norm(b)
    if norm == 0:
        return 0.0
    return float(dot / norm)


# ── Endpoints ────────────────────────────────────────────────────────────────

@app.get("/health", response_model=HealthResponse)
async def health():
    """Health check – confirms the model is loaded."""
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded yet")
    return HealthResponse(
        status="healthy",
        model=MODEL_NAME,
        embedding_dimension=model.get_sentence_embedding_dimension(),
    )


@app.post("/embed", response_model=EmbedResponse)
async def embed(req: EmbedRequest):
    """Generate an embedding vector for a single text."""
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded yet")

    cleaned = preprocess(req.text)
    if not cleaned:
        raise HTTPException(status_code=400, detail="Text must not be empty")

    start = time.time()
    embedding = model.encode(cleaned, normalize_embeddings=True)
    elapsed_ms = (time.time() - start) * 1000

    return EmbedResponse(
        embedding=embedding.tolist(),
        dimension=len(embedding),
        processing_time_ms=round(elapsed_ms, 2),
    )


@app.post("/embed-batch", response_model=EmbedBatchResponse)
async def embed_batch(req: EmbedBatchRequest):
    """Generate embedding vectors for multiple texts at once."""
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded yet")

    if not req.texts or len(req.texts) == 0:
        raise HTTPException(status_code=400, detail="Texts list must not be empty")

    cleaned = [preprocess(t) for t in req.texts]

    start = time.time()
    embeddings = model.encode(cleaned, normalize_embeddings=True, batch_size=32)
    elapsed_ms = (time.time() - start) * 1000

    return EmbedBatchResponse(
        embeddings=[e.tolist() for e in embeddings],
        dimension=len(embeddings[0]),
        count=len(embeddings),
        processing_time_ms=round(elapsed_ms, 2),
    )


@app.post("/similarity", response_model=SimilarityResponse)
async def similarity(req: SimilarityRequest):
    """Compute cosine similarity between two texts."""
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded yet")

    t1 = preprocess(req.text1)
    t2 = preprocess(req.text2)

    if not t1 or not t2:
        raise HTTPException(status_code=400, detail="Both texts must be non-empty")

    start = time.time()
    emb1 = model.encode(t1, normalize_embeddings=True)
    emb2 = model.encode(t2, normalize_embeddings=True)
    score = cosine_similarity(emb1, emb2)
    elapsed_ms = (time.time() - start) * 1000

    return SimilarityResponse(
        similarity=round(score, 6),
        processing_time_ms=round(elapsed_ms, 2),
    )


# ── Run ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
