# 🚀 Agentic RAG System

A **Production-Ready Agentic Retrieval-Augmented Generation (RAG)** system built using **LangGraph, LangChain, ChromaDB, BM25, HuggingFace Embeddings, Cross Encoder Re-ranking, and Groq LLMs**.

This project demonstrates how modern AI agents retrieve, filter, reason, and generate accurate responses from large collections of documents.

---

# ✨ Features

- 📄 Multi-PDF document ingestion
- ✂️ Intelligent document chunking
- 🧠 Metadata extraction using LLM
- 🔍 Hybrid Search
  - Dense Retrieval (ChromaDB)
  - Sparse Retrieval (BM25)
- 🎯 Cross-Encoder Re-ranking
- 🤖 Agentic Workflow using LangGraph
- 🔄 Query Rewriting
- 📚 Metadata-aware Retrieval
- ⚡ FastAPI Backend
- 🚀 Easily Deployable

---

# 🏗️ Architecture

```text
                User Question
                      │
                      ▼
              LangGraph Agent
                      │
          ┌───────────┴────────────┐
          │                        │
          ▼                        ▼
   Query Rewriter          Metadata Filter
          │                        │
          └───────────┬────────────┘
                      ▼
             Hybrid Retriever
      ┌───────────────┬────────────────┐
      │               │                │
      ▼               ▼                ▼
 Dense Search      BM25 Search     Metadata Match
 (ChromaDB)
      │
      ▼
 Merge Results
      │
      ▼
Cross Encoder Re-ranker
      │
      ▼
 Top Relevant Chunks
      │
      ▼
   Groq LLM
      │
      ▼
 Final Answer
```

---

# 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Python | Programming Language |
| FastAPI | Backend API |
| LangChain | LLM Framework |
| LangGraph | Agent Workflow |
| ChromaDB | Vector Database |
| BM25 | Sparse Retrieval |
| HuggingFace Embeddings | Text Embeddings |
| Cross Encoder | Re-ranking |
| Groq | LLM Inference |
| PyPDF | PDF Loading |

---

# 📂 Project Structure

```text
backend/
│
├── app/
│   ├── graph/
│   ├── retriever/
│   ├── ingestion/
│   ├── llm/
│   ├── prompts/
│   ├── utils/
│   ├── api/
│   └── main.py
│
├── data/
│     *.pdf
│
├── storage/
│     chroma_db/
│
├── requirements.txt
├── Dockerfile
└── README.md
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/agentic-rag.git

cd agentic-rag/backend
```

---

## 2. Create Virtual Environment

Linux / macOS

```bash
python3 -m venv venv

source venv/bin/activate
```

Windows

```bash
python -m venv venv

venv\Scripts\activate
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

# 🔑 Environment Variables

Create a `.env` file.

```env
GROQ_API_KEY=your_groq_api_key
```

---

# 📄 Add Documents

Place all PDFs inside

```text
data/
```

Example

```text
data/
│
├── Student_Handbook.pdf
├── Grading_Document.pdf
└── Course_Notes.pdf
```

---

# 📥 Ingest Documents

Run

```bash
python ingestion/ingest.py
```

During ingestion the system will

- Load PDFs
- Split into chunks
- Generate embeddings
- Extract metadata
- Build BM25 index
- Store vectors in ChromaDB

---

# 🚀 Run Backend

```bash
uvicorn app.main:app --reload
```

Server starts at

```
http://127.0.0.1:8000
```

---

# 📡 API Example

## Ask Question

```http
POST /ask
```

Request

```json
{
  "question":"What is the grading policy?"
}
```

Response

```json
{
  "answer":"The grading policy..."
}
```

---

# 🔍 Retrieval Pipeline

The retrieval process consists of multiple stages:

1. User submits a question.
2. Query is rewritten for better retrieval.
3. Metadata is extracted.
4. Hybrid retrieval is performed using:
   - ChromaDB similarity search
   - BM25 keyword search
5. Results are merged.
6. Duplicate documents are removed.
7. Cross Encoder re-ranks the documents.
8. Top-k documents are selected.
9. Groq LLM generates the final answer.

---

# 📈 Why Hybrid Retrieval?

Dense retrieval captures semantic similarity, while BM25 excels at keyword matching.

Combining both methods significantly improves retrieval quality and reduces missed relevant documents.

---

# 🎯 Future Improvements

- Multi-Agent Architecture
- Query Planning Agent
- Hallucination Detection
- Source Citation
- Web Search Integration
- Feedback Learning
- Multi-modal RAG
- Redis Cache
- Streaming Responses
- Authentication

---

# 📊 Example Workflow

```text
User Question
      │
      ▼
Rewrite Query
      │
      ▼
Metadata Extraction
      │
      ▼
Hybrid Retrieval
      │
      ▼
Re-ranking
      │
      ▼
LLM Generation
      │
      ▼
Final Answer
```

---

# 📦 Requirements

Example packages

```text
fastapi
uvicorn
langchain
langgraph
chromadb
langchain-groq
langchain-community
langchain-huggingface
sentence-transformers
rank-bm25
torch
pypdf
python-dotenv
```

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push your branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request.

---

# 📜 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Aditya Yadav**

AI/ML Engineer | Generative AI | Agentic AI | RAG Systems

GitHub: https://github.com/k-k-0

LinkedIn: https://www.linkedin.com/in/aditya-yadav-a0a5b2456/

---

## ⭐ If you found this project useful, please give it a star!
