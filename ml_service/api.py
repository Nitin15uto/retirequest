from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import numpy as np
import pickle
import os
import time
from sentence_transformers import SentenceTransformer
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="RetireQuest ML Intelligence Service")

# Standard CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Relative path fixing
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model_data", "knowledge_vectors.pkl")

# Global variables
embedder = None
texts = []
embeddings = []

def initialize_ml_model():
    global embedder, texts, embeddings
    if embedder is not None:
        return
    
    print("🚀 Initializing ML Intelligence Module...")
    try:
        # Load local embedding model (fast, small)
        embedder = SentenceTransformer('all-MiniLM-L6-v2')
        
        if os.path.exists(MODEL_PATH):
            with open(MODEL_PATH, "rb") as f:
                data = pickle.load(f)
                texts = data["texts"]
                embeddings = data["embeddings"]
            print(f"✅ Loaded {len(texts)} vector embeddings from {MODEL_PATH}")
        else:
            print(f"⚠️ Warning: Vector database not found at {MODEL_PATH}")
            print("Please run 'python train_rag_bot.py' to generate embeddings.")
    except Exception as e:
        print(f"❌ ML Init Error: {e}")

class QueryData(BaseModel):
    query: str

@app.get("/")
def health_check():
    initialize_ml_model()
    return {
        "status": "online",
        "service": "RetireQuest ML API",
        "model_loaded": embedder is not None,
        "knowledge_count": len(texts)
    }

@app.post("/find_context")
async def find_context(req: QueryData):
    initialize_ml_model() # Ensure model is ready
    
    if embedder is None:
        return {"context": "", "error": "ML Model not initialized", "score": 0}

    print(f"🔍 Searching context for: {req.query}")
    
    if len(embeddings) == 0:
        return {"context": "", "message": "No knowledge base found", "score": 0}
        
    try:
        # Vector search
        query_vec = embedder.encode([req.query])
        similarities = np.dot(embeddings, query_vec.T).flatten()
        best_idx = np.argmax(similarities)
        score = float(similarities[best_idx])
        
        print(f"✨ Match Score: {score:.4f}")
        
        # Threshold: 0.25 for reliable matching
        if score > 0.25: 
            match_text = texts[best_idx]
            print(f"✅ Match Found: {match_text[:60]}...")
            return {
                "context": match_text, 
                "score": score,
                "found": True
            }
    except Exception as e:
        print(f"❌ Search Error: {e}")
        return {"context": "", "error": str(e), "score": 0}
    
    return {"context": "", "score": score, "found": False}