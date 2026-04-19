import os
import google.generativeai as genai
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-flash-latest")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TranslateRequest(BaseModel):
    text: str
    tone: str  # formal, casual, pirate, shakespeare

TONE_PROMPTS = {
    "formal": "Rewrite the following text in a very formal, professional tone. Use proper vocabulary and avoid contractions.",
    "casual": "Rewrite the following text in a casual, friendly, everyday tone. Use natural conversational language.",
    "pirate": "Rewrite the following text as a pirate would speak. Use 'arrr', 'me hearties', 'ship', etc.",
    "shakespeare": "Rewrite the following text in the style of William Shakespeare. Use Early Modern English, 'thou', 'doth', etc."
}

@app.post("/generate")
async def translate(req: TranslateRequest):
    if req.tone not in TONE_PROMPTS:
        raise HTTPException(status_code=400, detail="Invalid tone selected")

    system_prompt = TONE_PROMPTS[req.tone]
    user_prompt = f"Original text: {req.text}\n\nRewritten text:"

    try:
        response = model.generate_content(f"{system_prompt}\n\n{user_prompt}")
        return {"result": response.text.strip()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health():
    return {"status": "ok"}