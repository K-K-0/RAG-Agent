# Agentic RAG System

Ask questions across multiple PDF documents. The system combines semantic and keyword search, reranks the results, and uses a LangGraph workflow to grade retrieved chunks before answering. It has a web chat interface and a FastAPI backend, packaged with Docker and deployed on AWS EC2.

## Frontend

Built with React and TypeScript on Vite. A dark-themed chat interface, "RAG Assistant", for asking questions about the indexed documents.

![RAG Assistant chat interface](docs/chat.png)

- Chat view with user and assistant messages
- Sidebar with New Chat, History, Documents, Knowledge Base and Settings
- Knowledge base status indicator (PDF indexed, hybrid search)
- Clear chat
- Error message when a request fails

### Frontend structure

```
frontend/
├── public/
├── src/
│   ├── api/
│   │   ├── axios.ts          # HTTP client
│   │   └── rag.ts            # backend API calls
│   ├── components/
│   │   ├── chatInput.tsx
│   │   ├── chatMessage.tsx
│   │   ├── chatWindow.tsx
│   │   └── sidebar.tsx
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Run the frontend

Start the backend first, then in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The API client is configured in `src/api/axios.ts`; point its base URL to your backend (local or EC2).

## Features

- Multi-PDF ingestion with chunking and LLM-based metadata extraction
- Hybrid retrieval: ChromaDB (semantic) and BM25 (keyword)
- Cross-encoder reranking
- LLM relevance grading of retrieved chunks
- Automatic query rewriting when no chunk is relevant (up to 2 times)
- Model and index warmup at startup
- LangSmith tracing

## Architecture

```mermaid
flowchart TD
    Q[Question] --> V[ChromaDB search]
    Q --> B[BM25 search]
    V --> M[Merge and deduplicate]
    B --> M
    M --> R[Cross-encoder rerank: top 3]
    R --> G{Any relevant chunk?}
    G -- Yes --> A[Generate answer]
    G -- No, under 2 rewrites --> W[Rewrite query]
    W --> V
    W --> B
    G -- No, 2 rewrites done --> A
    A --> O[Answer and source chunks]
```

### Retrieval settings

| Stage | Setting |
|---|---|
| Vector search | MMR, `k=5`, `fetch_k=20` |
| Keyword search | BM25, `k=3` |
| Reranker | `cross-encoder/ms-marco-MiniLM-L-6-v2`, top 3 |
| LLM | `openai/gpt-oss-120b` on Groq |

## Tech stack

Python 3.12, LangChain, LangGraph, React, TypeScript, Vite, Axios, ChromaDB, rank-bm25, Sentence Transformers, Groq, FastAPI, Docker, AWS EC2, LangSmith

## Project structure

```
backend/
├── app/
│   ├── graph/        # state, nodes and graph
│   ├── retrieval/    # vector store, BM25, hybrid, reranker, grading, rewriting
│   ├── ingestion/    # PDF loading and indexing
│   ├── llm/          # LLM client and grader
│   └── main.py       # FastAPI app
├── data/             # source PDFs
├── storage/          # ChromaDB and BM25 indexes
├── Dockerfile
└── requirements.txt
```

## Backend setup

You need Python 3.12 and a Groq API key.

```bash
git clone https://github.com/k-k-0/RAG-Agent.git
cd agentic-rag/backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_key

# Optional: tracing
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=your_langsmith_key
LANGSMITH_PROJECT=agentic-rag
# Set LANGSMITH_ENDPOINT if your workspace is outside the default region
```

Add PDFs to `data/`, then build the indexes:

```bash
python -m app.ingestion.ingest
```

Start the server (port 8080):

```bash
python app/main.py
```

## API

### `POST /chat`

```bash
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "What is the refund policy?"}'
```

Response format:

```json
{
  "question": "What is the refund policy?",
  "answer": "...",
  "retrieved_chunks": [
    { "content": "...", "metadata": {} }
  ]
}
```

Interactive API docs are available at `/docs`.

## Docker

```bash
docker build -t backend .
docker run -p 8080:8080 --env-file .env backend
```

## Deployment on AWS EC2

1. Launch an Ubuntu instance with enough memory for the embedding and reranker models.
2. In the security group, allow SSH (22) from your IP only, and port 8080 from your users.
3. Connect and install Docker:
   ```bash
   sudo apt update && sudo apt install -y docker.io git
   ```
4. Clone the repository, create `.env` on the server, and make sure the indexes are present.
5. Build and run in the background:
   ```bash
   sudo docker build -t backend .
   sudo docker run -d --restart unless-stopped -p 8080:8080 --env-file .env backend
   ```
6. Check the logs with `sudo docker ps` and `sudo docker logs <container_id>`.

For public use, put the app behind HTTPS and add your frontend's URL to `allow_origins` in `main.py` (it currently allows `http://localhost:5173`).

## Known limitations

- Groq rate limits can cause requests to fail or slow down
- If no relevant chunk is found after 2 rewrites, the model is still called with empty context
- Answer quality has not yet been formally evaluated
- The API has no authentication or per-user rate limiting

## Roadmap

- Evaluation set for retrieval and answer quality
- Fallback reply when nothing relevant is found
- Rate-limit handling
- Source citations and streaming responses

## Author

**Aditya Yadav**: [GitHub](https://github.com/k-k-0) · [LinkedIn](https://www.linkedin.com/in/aditya-yadav-a0a5b2456/)