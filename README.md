# 🎭 Tone Translator – AI-Powered Web App

> **Capstone Project (Days 9–10)** – Level 1  
> *One prompt in, one response out – a clean, working LLM integration*

This project is a **tone translation tool** built with React (frontend) and FastAPI (backend).  
It uses **Google Gemini (free tier)** to rewrite any text into a chosen tone: formal, casual, pirate, or Shakespeare.

✅ No conversation memory – simple single-turn LLM call  
✅ Runs locally with clear setup instructions  
✅ Ready for demo video and peer presentation

---

## 📸 Demo Preview

| Input | Tone | Output |
|-------|------|--------|
| *"Can you help me with my homework?"* | Formal | *"Would you be able to assist me with my academic assignments?"* |
| *"I need coffee now."* | Pirate | *"Arrr, I be needin' a mug o' grog, now!"* |

---

## 🧠 How It Works

1. User enters text and selects a tone in the React UI.
2. Frontend sends a `POST /generate` request to FastAPI.
3. Backend builds a **system prompt** based on the chosen tone.
4. The prompt is sent to **Gemini 1.5 Flash** (Google AI).
5. Gemini returns the rewritten text.
6. Response is shown in the UI.

No memory, no vector DB, no tool use – pure **Level 1** architecture.

---

## 🛠️ Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 18 + Vite                     |
| Backend     | FastAPI (Python 3.10+)              |
| LLM         | Google Gemini (`gemini-1.5-flash`)  |
| HTTP Client | Fetch API (frontend), HTTPX (back)  |
| Env vars    | `python-dotenv`                     |

---

