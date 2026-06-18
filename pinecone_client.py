import os
from pinecone import Pinecone

# Load API Key from environment variable
PINECONE_API_KEY = os.environ.get("PINECONE_API_KEY")

if not PINECONE_API_KEY:
    raise ValueError("PINECONE_API_KEY environment variable is not set")

pc = Pinecone(api_key=PINECONE_API_KEY)
index = pc.Index("quickstart")

print("Pinecone client initialized successfully.")
