# 🤖 RetireQuest ML Service

The ML service is the "brain" behind RetireBot. It provides the **Context (RAG)** needed by the LLM (Groq) to answer financial questions accurately based on a specific knowledge base.

## 🚀 Overview

*   **API Framework:** FastAPI (Python 3.10+).
*   **Knowledge Retrieval:** Uses `sentence-transformers` for embedding financial advice and finding the most relevant context for user queries.
*   **Trained Intelligence:** Includes a `train_rag_bot.py` script that vectorizes financial tips and metadata into a local searchable database (`knowledge_vectors.pkl`).

## 🛠️ Tech Stack

*   **Python 3.10+**
*   **FastAPI:** High-performance web framework.
*   **SBERT (Sentence-BERT):** Generating high-quality semantic embeddings.
*   **Scikit-learn / Pickle:** Efficient vector storage and cosine similarity search.
*   **Uvicorn:** ASGI server for production-ready API performance.

## ⚙️ Setup & Installation

### 1. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate     # Windows
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Train the Model
This will vectorize the financial knowledge base:
```bash
python train_rag_bot.py
```

### 4. Run API Service
```bash
python api.py
```

## 📡 API Reference

### POST `/find_context`
Searches the knowledge base for a specific query.

**Example Request:**
```json
{
  "query": "How to save money on taxes in India?"
}
```

**Example Response:**
```json
{
  "found": true,
  "context": "According to section 80C, you can save up to ₹1.5L in ELSS, PPF, or LIC...",
  "distance": 0.82
}
```

---
*RetireQuest AI — Intelligent Financial Freedom.*
