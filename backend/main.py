from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI(title="MediCompanion API")

# Allow frontend access (important later)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load JSON data
with open("medicines.json", "r", encoding="utf-8") as f:
    medicines = json.load(f)


# Home route
@app.get("/")
def home():
    return {"message": "MediCompanion API is running 🚀"}


# 🔍 Search API (autocomplete)
@app.get("/search")
def search(q: str):
    results = [
        m.get("name", "")
        for m in medicines
        if q.lower() in m.get("name", "").lower()
    ]
    return results[:10]


# 📋 Medicine details
@app.get("/medicine/{name}")
def get_medicine(name: str):
    for m in medicines:
        if m.get("name", "").lower() == name.lower():
            return m
    return {"error": "Medicine not found"}