from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field
from groq import Groq
from dotenv import load_dotenv
import json
import os
import time

load_dotenv()  # reads a local .env file if present (ignored by git)

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise RuntimeError(
        "GROQ_API_KEY environment variable is not set. "
        "Get a key from https://console.groq.com/keys and set it before starting the server."
    )
client = Groq(api_key=GROQ_API_KEY)

# ── Security: rate limiting ─────────────────────────────────────────────────

PER_USER_LIMIT = 20   # AI requests per minute from one visitor
TOTAL_LIMIT = 100     # AI requests per minute from everyone together
hits = {}             # visitor -> times of their recent requests


@app.middleware("http")
async def rate_limit(request: Request, call_next):
    if request.method == "POST":
        now = time.time()
        ip = request.headers.get("x-forwarded-for", request.client.host).split(",")[0].strip()

        # Forget requests older than 60 seconds
        for key in list(hits):
            hits[key] = [t for t in hits[key] if now - t < 60]
            if not hits[key]:
                del hits[key]

        total = sum(len(times) for times in hits.values())
        if len(hits.get(ip, [])) >= PER_USER_LIMIT or total >= TOTAL_LIMIT:
            msg = "Too many requests. Please wait a minute and try again."
            return JSONResponse(status_code=429, content={
                "response": msg, "explanation": msg, "questions": [],
                "correct": False, "score": 0, "verdict": msg,
                "complexity": "-", "feedback": msg,
            })
        hits.setdefault(ip, []).append(now)

    return await call_next(request)

@app.get("/")
def root():
    return FileResponse("static/index.html")


# ── Request models ──────────────────────────────────────────────────────────

class ExplainRequest(BaseModel):
    topic: str = Field(max_length=100)
    level: str = Field("beginner", max_length=20)


class QuizRequest(BaseModel):
    topic: str = Field(max_length=100)
    level: str = Field("beginner", max_length=20)


class ChatRequest(BaseModel):
    message: str = Field(max_length=2000)
    topic: str = Field(max_length=100)
    history: list = Field(default=[], max_length=10)


class DsaRateRequest(BaseModel):
    problem_title: str = Field(max_length=200)
    problem_statement: str = Field(max_length=5000)
    reference_solution: str = Field(max_length=5000)
    user_code: str = Field(max_length=8000)
    language: str = Field("python", max_length=10)  # "python" or "java"

# ── Endpoints ───────────────────────────────────────────────────────────────

@app.post("/explain")
async def explain(req: ExplainRequest):
    prompt = f"""You are an experienced computer science instructor.

Topic: {req.topic}
Student level: {req.level}

Write a clear, well-structured explanation in this exact order:
1. Definition — a precise, concise definition
2. How it works — a step-by-step technical explanation
3. Time complexity
4. Notable detail — one genuinely useful or non-obvious fact (skip if nothing substantive applies)
5. Real-world application — end with this, a concrete example of where this is actually used in practice

Tone: professional and precise, like a textbook or a senior engineer mentoring a junior. Avoid exclamation marks, slang, and forced enthusiasm ("you got this!", "let's dive in!"). You may use a small number of emoji as section markers (e.g. one per heading) but never more than that, and never as decoration within sentences. The real-world application must come LAST, after the technical explanation."""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=600,
    )

    return {"explanation": response.choices[0].message.content}


@app.post("/quiz")
async def quiz(req: QuizRequest):
    import random
    seed = random.randint(1000, 9999)

    prompt = f"""Create 5 UNIQUE and DIFFERENT MCQ questions about {req.topic} in Computer Science.
Difficulty: {req.level}

IMPORTANT:
- Generate completely NEW questions every time (use seed:{seed} for variety)
- Never repeat the same question
- Cover different aspects of the topic
- Make questions progressively harder

Return ONLY a valid JSON array, no extra text, no markdown fences:
[
  {{
    "question": "unique question text",
    "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
    "answer": "A",
    "explanation": "brief explanation"
  }}
]"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1200,
        temperature=0.9,
    )

    try:
        text = response.choices[0].message.content
        # Strip markdown fences if the model wraps the response anyway
        text = text.replace("```json", "").replace("```", "").strip()
        questions = json.loads(text)
        # Basic validation — ensure we got a list
        if not isinstance(questions, list):
            return {"questions": []}
        return {"questions": questions}
    except (json.JSONDecodeError, Exception):
        return {"questions": []}


@app.post("/chat")
async def chat(req: ChatRequest):
    messages = [
        {
            "role": "system",
            "content": (
                f"You are a knowledgeable computer science tutor.\n"
                f"Topic: {req.topic}\n"
                "Explain concepts clearly and precisely, using concrete examples where helpful. "
                "Keep a professional, measured tone — avoid exclamation marks, slang, and excessive emoji. "
                "If the conversation history shows you asked the student a question and they just answered it, "
                "your reply MUST start by explicitly addressing their answer — state plainly whether it was "
                "correct, partially correct, or incorrect, before adding any further explanation. "
                "Do not skip straight to new material without acknowledging what they said. "
                "If you ask the student a new question, phrase it plainly and let them respond in their own words.\n"
                "Keep each reply under 150 words."
            ),
        }
    ]
        # Add conversation history (guard against malformed entries)
    for h in req.history:
        if isinstance(h, dict) and h.get("role") in ("user", "assistant"):
            messages.append({"role": h["role"], "content": str(h.get("content", ""))[:3000]})

    # Add the current user message
    messages.append({"role": "user", "content": req.message})

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=messages,
        max_tokens=300,
    )

    return {"response": response.choices[0].message.content}


@app.post("/dsa/rate")
async def dsa_rate(req: DsaRateRequest):
    lang_label = "Python" if req.language.lower().startswith("py") else "Java"

    prompt = f"""You are a strict but fair coding interviewer grading a {lang_label} submission.

PROBLEM: {req.problem_title}
{req.problem_statement}

REFERENCE SOLUTION (for your eyes only — do not reveal or quote this back to the student):
{req.reference_solution}

STUDENT'S SUBMITTED CODE ({lang_label}):
{req.user_code}

Evaluate the student's code:
1. Does it correctly solve the problem? Mentally trace through edge cases (empty input, single element, duplicates, negative numbers if relevant).
2. What is its time and space complexity? How does it compare to the optimal solution?
3. Code quality — naming, readability, idiomatic {lang_label}.
4. If it's wrong or inefficient, give a specific, constructive hint toward improving it WITHOUT giving away the reference solution's exact approach unless the student's approach is already correct.

Return ONLY valid JSON, no markdown fences, no extra text, in this exact shape:
{{
  "correct": true or false,
  "score": <integer 0-100>,
  "verdict": "<short one-line verdict, e.g. 'Correct and optimal!' or 'Logic error on edge case'>",
  "complexity": "<e.g. 'O(n) time, O(1) space'>",
  "feedback": "<2-4 sentences of specific, constructive feedback>"
}}"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=500,
        temperature=0.3,
    )

    try:
        text = response.choices[0].message.content
        text = text.replace("```json", "").replace("```", "").strip()
        result = json.loads(text)
        # Basic shape validation with safe fallbacks
        return {
            "correct": bool(result.get("correct", False)),
            "score": int(result.get("score", 0)),
            "verdict": str(result.get("verdict", "Unable to fully evaluate.")),
            "complexity": str(result.get("complexity", "Unknown")),
            "feedback": str(result.get("feedback", "")),
        }
    except (json.JSONDecodeError, ValueError, Exception):
        return {
            "correct": False,
            "score": 0,
            "verdict": "Could not evaluate — please try again.",
            "complexity": "Unknown",
            "feedback": "The AI grader had trouble parsing a response. Try resubmitting.",
        }
