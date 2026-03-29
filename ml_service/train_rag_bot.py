import json
import numpy as np
import pickle
import os
from sentence_transformers import SentenceTransformer

print("Loading ML model for embeddings (all-MiniLM-L6-v2)...")
# This is a small, fast local ML model for embeddings
model = SentenceTransformer('all-MiniLM-L6-v2')

# Official RetireQuest Training Data
knowledge_base = [
    {"title": "App Overview", "content": "RetireQuest is a gamified retirement planning tool for Gen Z Indians. Features include XP, Levels, Quests, a Dashboard with compound growth charts, and an Aging Avatar system."},
    {"title": "XP System", "content": "Users earn Experience Points (XP) by logging savings. Formula: earn max(10, floor(amount/100)) XP per savings log. Use these points to level up your avatar."},
    {"title": "Leveling System", "content": "Each level in RetireQuest requires (level × 500 + 500) XP. Crossing this threshold levels you up and unlocks rewards like new avatar accessories."},
    {"title": "Quests List", "content": "Quests include: 1. Financial Basics 101 (+50 XP), 2. Emergency Fund Hero (+100 XP), 3. SIP Starter (+150 XP), 4. Market Watcher (+75 XP), 5. Tax Saver Pro (+200 XP), 6. Diversifier (+120 XP), 7. Consistency King (+300 XP)."},
    {"title": "Savings Milestones", "content": "Track your progress with milestones: ₹10K (Seedling 🌱), ₹25K (Sprout 🌿), ₹1L (Saver 🌳), ₹5L (Builder 💎), ₹25L (Investor 🚀). Each milestone reflects your retirement corpus growth."},
    {"title": "SIP Formula", "content": "The app uses the Systematic Investment Plan (SIP) formula: Target × (r / ((1+r)^n - 1)). Default return is 12% p.a. based on historical NIFTY 50 averages for long-term equity."},
    {"title": "Avatar System", "content": "Visual avatar ages from 22 to 65 based on your retirement timeline. Hair grays after 40, wrinkles appear after 45. Your avatar's equipment improves as you reach savings milestones."},
    {"title": "Indian Personal Finance", "content": "RetireQuest supports planning via Systematic Investment Plans (SIP), Equity Linked Savings Schemes (ELSS) for tax saving, Public Provident Fund (PPF), National Pension System (NPS), and Section 80C deductions."},
    {"title": "Compound Interest", "content": "Compound interest is the secret to wealth for Gen Z. Start early to let time do the work. The app visualizes this on the dashboard with a dynamic career-to-retirement graph."},
    {"title": "Inflation Protection", "content": "RetireQuest accounts for inflation (default 6% in India) to show you the real value of your future corpus in today's terms."},
    {"title": "Emergency Fund", "content": "A crucial quest in the app. Aim to save 6 months of your monthly expenses in a liquid fund before aggressive investing. This is your 'Shield' against financial bosses."},
    {"title": "NIFTY 50 Index", "content": "The NIFTY 50 represents the top 50 companies in India. Investing in NIFTY 50 index funds is a popular strategy for hands-off long-term growth in RetireQuest."}
]

print("Training knowledge base using ML...")
texts = [f"{doc['title']}: {doc['content']}" for doc in knowledge_base]

# Convert text into dense vector representations
embeddings = model.encode(texts)

# Save the trained vectors
os.makedirs("model_data", exist_ok=True)
with open("model_data/knowledge_vectors.pkl", "wb") as f:
    pickle.dump({"texts": texts, "embeddings": embeddings}, f)

print(f"\n✅ Vectors successfully trained! Knowledge Base size: {len(texts)}")
print("Run 'uvicorn api:app --reload' to start the service with new data.\n")

# ---- Example Test ----
query = "What is the SIP formula used in RetireQuest?"
query_vec = model.encode([query])

similarities = np.dot(embeddings, query_vec.T).flatten()
best_idx = np.argmax(similarities)

print(f"Test Query: '{query}'")
print(f"Best Match (Score {similarities[best_idx]:.2f}): {texts[best_idx]}")

