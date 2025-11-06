from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.model.inference import generate_recommendation

app = FastAPI(title="AI Farming API")

# Allow your frontend (adjust domain when deployed)
app.add_middleware( 
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InputData(BaseModel):
    region: str
    inputs: dict

@app.get("/")
def root():
    return {"message": "AI Farming API is running"}

@app.post("/api/recommend")
def recommend(data: InputData):
    result = generate_recommendation(data.region, data.inputs)
    return result
