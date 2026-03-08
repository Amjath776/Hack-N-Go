# 🔍 Semantic Search Engine for MongoDB Documents

> **AI-powered natural language search** — type meaning, not keywords.

Built with **React** · **Node.js / Express** · **Python FastAPI** · **MongoDB** · **sentence-transformers**

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Semantic Search** | Natural language queries matched by vector similarity |
| **AI Embeddings** | `all-MiniLM-L6-v2` generates 384-dim embeddings locally |
| **Query Understanding** | AI interprets your query and shows extracted keywords |
| **Similarity Charts** | Visual distribution of relevance scores |
| **Performance Metrics** | Real-time embedding + search latency display |
| **Similar Docs** | "More like this" recommendations per result |
| **Document Management** | Create / view / delete documents from Admin UI |
| **150+ Sample Docs** | One-command seeder across 7 categories |
| **Docker Ready** | `docker-compose up` to run everything |

---

## 📐 Architecture

```
┌──────────────┐     REST     ┌──────────────┐     REST    ┌──────────────┐
│   React UI   │ ──────────▶  │  Express API │ ─────────▶  │  FastAPI AI  │
│  :5173       │              │  :3001       │             │  :8000       │
└──────────────┘              └──────┬───────┘             └──────────────┘
                                     │
                                     ▼
                              ┌──────────────┐
                              │   MongoDB    │
                              │  :27017      │
                              └──────────────┘
```

---

## 🚀 Quick Start (Local)

### Prerequisites
- **Node.js** ≥ 18
- **Python** ≥ 3.10
- **MongoDB** running on `localhost:27017`

### 1. Start the AI Service

```bash
cd ai-service
pip install -r requirements.txt
python main.py
# → running at http://localhost:8000
```

### 2. Start the Backend

```bash
cd backend
npm install
node server.js
# → running at http://localhost:3001
```

### 3. Seed the Database

```bash
cd backend
node seed.js
# → inserts 150 documents with embeddings
```

### 4. Start the Frontend

```bash
cd frontend
npm install
npm run dev
# → open http://localhost:5173
```

---

## 🐳 Docker

```bash
docker-compose up --build
```

Services start on:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001`
- AI Service: `http://localhost:8000`
- MongoDB: `localhost:27017`

---

## 🔎 API Reference

### `POST /api/search`
Semantic search with ranked results.
```json
{ "query": "climate change policies in Europe", "limit": 10 }
```

### `POST /api/documents`
Insert a document (embedding auto-generated).
```json
{ "title": "...", "content": "...", "category": "Technology", "tags": ["AI"] }
```

### `GET /api/documents`
List all documents (paginated: `?page=1&limit=50`).

### `GET /api/documents/stats`
Aggregate database statistics.

### `POST /api/search/similar/:id`
Find documents similar to a given document.

### `POST /embed` (AI Service)
```json
{ "text": "some text" }
→ { "embedding": [...], "dimension": 384, "processing_time_ms": 12.5 }
```

### `POST /similarity` (AI Service)
```json
{ "text1": "...", "text2": "..." }
→ { "similarity": 0.87, "processing_time_ms": 25.1 }
```

---

## 🔧 MongoDB Atlas Vector Search (Optional)

If using Atlas instead of local MongoDB:

1. Set `MONGODB_URI` to your Atlas connection string
2. Create a **Vector Search Index** on the `documents` collection:

```json
{
  "fields": [
    {
      "type": "vector",
      "path": "embedding",
      "numDimensions": 384,
      "similarity": "cosine"
    }
  ]
}
```

3. The backend can then use `$vectorSearch` aggregation for native performance.

---

## 📁 Project Structure

```
├── ai-service/          Python FastAPI microservice
│   ├── main.py          Embedding & similarity endpoints
│   ├── requirements.txt
│   └── Dockerfile
├── backend/             Node.js Express API
│   ├── server.js        Express server
│   ├── models/          Mongoose schemas
│   ├── routes/          API routes
│   ├── seed.js          Dataset seeder (150 docs)
│   └── Dockerfile
├── frontend/            React + Vite + TailwindCSS
│   ├── src/pages/       Home, Search, Admin
│   ├── src/components/  UI components
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 🎯 Demo Flow

1. **Seed** → `node backend/seed.js` loads 150 documents with embeddings
2. **Search** → Type "Find documents about climate change policies in Europe"
3. **Results** → See ranked results with similarity scores, charts, and metrics
4. **Explore** → Click "Similar docs" on any result
5. **Admin** → Add new documents, view stats

---

> Built for hackathon demonstration 🏆
