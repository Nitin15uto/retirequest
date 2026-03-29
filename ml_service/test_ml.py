import requests
import json
import sys

def test_ml_service():
    url = "http://127.0.0.1:8000"
    
    print("Checking ML Service Health...")
    try:
        response = requests.get(url)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"❌ Error reaching ML service: {e}")
        print("💡 Tip: Make sure the FastAPI server is running with 'uvicorn api:app --reload'")
        return

    print("\nTesting Context Retrieval...")
    payload = {"query": "Tell me about RetireQuest rewards"}
    try:
        response = requests.post(f"{url}/find_context", json=payload)
        data = response.json()
        print(f"Match Score: {data.get('score', 0)}")
        if data.get('context'):
            print(f"✅ Found Context: {data['context'][:100]}...")
        else:
            print("❌ No matching context found for this query.")
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_ml_service()
