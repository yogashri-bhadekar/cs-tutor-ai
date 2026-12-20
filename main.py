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
    previous: list[str] = Field(default=[], max_length=30)

class ExerciseRequest(BaseModel):
    topic: str = Field(max_length=100)
    kind: str = Field("practice", max_length=20)
    language: str = Field("python", max_length=10)
    level: str = Field("beginner", max_length=20)
    previous: list[str] = Field(default=[], max_length=10)


class ChatRequest(BaseModel):
    message: str = Field(max_length=2000)
    topic: str = Field(max_length=100)
    level: str = Field("beginner", max_length=20)
    history: list = Field(default=[], max_length=10)


class DsaRateRequest(BaseModel):
    problem_title: str = Field(max_length=200)
    problem_statement: str = Field(max_length=5000)
    reference_solution: str = Field(max_length=5000)
    user_code: str = Field(max_length=8000)
    language: str = Field("python", max_length=10)  # "python" or "java"

# ── Endpoints ───────────────────────────────────────────────────────────────
LEVEL_GUIDE = {
    "beginner": "Assume no prior knowledge. Use simple words, everyday analogies and short examples. Avoid jargon, or define it when you use it.",
    "intermediate": "Assume the student knows the basics. Focus on how it works internally, common mistakes and trade-offs, with code examples.",
    "advanced": "Assume a strong background. Cover internals, complexity analysis, edge cases and interview-style depth.",
}

@app.post("/explain")
async def explain(req: ExplainRequest):
    prompt = f"""You are an experienced computer science instructor.

Topic: {req.topic}
Student level: {req.level}. {LEVEL_GUIDE.get(req.level, "")}

Write a clear, well-structured explanation in this exact order:
1. Definition — a precise, concise definition
2. How it works — a step-by-step technical explanation
3. Time complexity
4. Notable detail — one genuinely useful or non-obvious fact (skip if nothing substantive applies)
5. Real-world application — end with this, a concrete example of where this is actually used in practice

Tone: professional and precise, like a textbook or a senior engineer mentoring a junior. Avoid exclamation marks, slang, and forced enthusiasm ("you got this!", "let's dive in!"). Do not use any emoji. The real-world application must come LAST, after the technical explanation."""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1500,
    )

    return {"explanation": response.choices[0].message.content}


@app.post("/quiz")
async def quiz(req: QuizRequest):
    avoid = "\n".join(f"- {q[:200]}" for q in req.previous) or "None"

    prompt = f"""Create 5 UNIQUE and DIFFERENT MCQ questions about {req.topic} in Computer Science.
Difficulty: {req.level}. {LEVEL_GUIDE.get(req.level, "")} Match the question difficulty to this level.

IMPORTANT:
- Do NOT repeat or reword any of these earlier questions:
{avoid}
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
        max_tokens=2000,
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

LANG_LABELS = {"python": "Python", "java": "Java", "sql": "SQL", "bash": "shell", "text": "written-answer"}

@app.post("/chat")
def chat(req: ChatRequest):
    messages = [{
        "role": "system",
        "content": (
            "You are a knowledgeable computer science tutor.\n"
            f"Topic: {req.topic}\n"
            f"Student level: {req.level}. {LEVEL_GUIDE.get(req.level, '')}\n"
            "Explain clearly and precisely with concrete examples. Keep a professional tone: no exclamation marks, "
            "slang or emoji. If you asked the student a question and they just answered it, start by saying whether "
            "the answer was correct, partly correct or incorrect before adding anything new. Keep each reply under 150 words."
        ),
    }]
    for h in req.history:
        if isinstance(h, dict) and h.get("role") in ("user", "assistant"):
            messages.append({"role": h["role"], "content": str(h.get("content", ""))[:3000]})
    messages.append({"role": "user", "content": req.message})

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=messages,
        max_tokens=1500,
    )
    reply = (response.choices[0].message.content or "").strip()
    return {"response": reply or "I could not generate an answer. Please try again."}
    
@app.post("/exercise")
def exercise(req: ExerciseRequest):
    lang = req.language.lower()
    avoid = "\n".join(f"- {q[:200]}" for q in req.previous) or "None"
    size = "a short exercise (about 5 minutes)" if req.kind == "practice" else "a slightly harder exercise (about 10 minutes)"
    limit = "50" if req.kind == "practice" else "70"

    kinds = {
        "text": ("a short exam-style question needing a calculation, a trace or a short written answer",
                 "State exactly what the student must find. Use small numbers. The solution is the model answer with the working and the final result."),
        "java": ("a Java coding exercise",
                 "The solution must be a complete program: a class Main with a public static void main method. State the exact expected output in the task."),
        "sql": ("an SQL exercise",
                "Describe the tables and columns inside the task. State the expected result. The solution is the SQL query."),
        "bash": ("a command-line exercise",
                 "State exactly what the commands must achieve. The solution is the exact command or commands."),
    }
    what, rule = kinds.get(lang, ("a Python coding exercise",
                                  "The program must print its result, and the task must state the exact expected output."))
    starters = {"text": "", "java": "// write your code here\n", "sql": "-- write your query here\n", "bash": "# write your commands here\n"}

    prompt = f"""Create one new exercise on the topic "{req.topic}": {what}.
Student level: {req.level}. {LEVEL_GUIDE.get(req.level, "")}
It should be {size}.

Rules:
- Write the task in plain text, at most 3 short sentences and under {limit} words.
- No story or scenario, no numbered steps, no hints, no markdown or asterisks.
- {rule}
- Do NOT repeat or reword any of these earlier exercises:
{avoid}

Return ONLY valid JSON, no markdown fences, in this shape:
{{"task": "the exercise text", "solution": "the complete correct solution"}}"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=2000,
        temperature=0.9,
    )

    try:
        text = response.choices[0].message.content
        text = text.replace("```json", "").replace("```", "").strip()
        data = json.loads(text)
        task, solution = str(data.get("task", "")), str(data.get("solution", ""))
        if not task or not solution:
            return {}
        return {"task": task, "solution": solution, "starter": starters.get(lang, "# write your code here\n")}
    except Exception:
        return {}


class CheckRequest(BaseModel):
    title: str = Field(max_length=200)
    task: str = Field(max_length=5000)
    reference: str = Field(max_length=5000)
    answer: str = Field(max_length=8000)
    language: str = Field("python", max_length=10)


@app.post("/check")
def check(req: CheckRequest):
    lang = req.language.lower()
    label = LANG_LABELS.get(lang, "Python")
    if lang == "text":
        role = "a strict but fair teacher grading a student's written answer"
        rules = ("- For calculations, the final numbers must match the model answer.\n"
                 "- Accept different wording if the meaning is correct and complete.\n"
                 "- If it is wrong, give one specific hint without revealing the model answer.")
    else:
        role = f"a strict but fair examiner grading a {label} submission"
        rules = ("- Mentally run it and check that it does what the task asks, including edge cases.\n"
                 "- Correctness matters most; style is secondary.\n"
                 "- If it is wrong, give one specific hint without giving away the reference solution.")

    prompt = f"""You are {role}.

TOPIC: {req.title}
TASK: {req.task}

REFERENCE (for your eyes only, never quote it back):
{req.reference}

STUDENT'S ANSWER:
{req.answer}

{rules}

Return ONLY valid JSON, no markdown fences, in this exact shape:
{{"correct": true or false, "score": <integer 0-100>, "verdict": "<short one-line verdict>", "feedback": "<2-3 sentences of specific, constructive feedback>"}}"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1500,
        temperature=0.2,
    )

    try:
        text = response.choices[0].message.content
        text = text.replace("```json", "").replace("```", "").strip()
        r = json.loads(text)
        return {
            "correct": bool(r.get("correct", False)),
            "score": int(r.get("score", 0)),
            "verdict": str(r.get("verdict", "Could not fully evaluate.")),
            "feedback": str(r.get("feedback", "")),
        }
    except Exception:
        return {"correct": False, "score": 0, "verdict": "Could not evaluate. Please try again.",
                "feedback": "The checker had trouble reading a response. Try submitting again."}        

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
        max_tokens=1500,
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
