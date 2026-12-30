from fastapi import FastAPI, Request, Header, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field
from groq import Groq
from dotenv import load_dotenv
import urllib.request
import json
import os
import time
import re
import secrets
import hashlib
import hmac
import smtplib
from email.message import EmailMessage

from urllib.parse import urlparse, unquote
import pg8000.native

load_dotenv()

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
AUTH_LIMIT = 10       # login or register attempts per minute
TOTAL_LIMIT = 100     # AI requests per minute from everyone
DAILY_LIMIT = 300     # AI requests per day from one visitor
hits = {}
day_hits = {}


def client_ip(request: Request) -> str:
    fwd = request.headers.get("x-forwarded-for")
    return fwd.split(",")[-1].strip() if fwd else request.client.host   # last entry = set by Render's proxy


@app.middleware("http")
async def rate_limit(request: Request, call_next):
    if request.method == "POST":
        now = time.time()
        ip = client_ip(request)
        is_auth = request.url.path.startswith("/auth/")
        key = (ip, "auth" if is_auth else "ai")
        limit = AUTH_LIMIT if is_auth else PER_USER_LIMIT

        for k in list(hits):
            hits[k] = [t for t in hits[k] if now - t < 60]
            if not hits[k]:
                del hits[k]
        today = time.strftime("%Y-%m-%d")
        for k in list(day_hits):
            if k[1] != today:
                del day_hits[k]

        total = sum(len(v) for k, v in hits.items() if k[1] == "ai")
        blocked = len(hits.get(key, [])) >= limit or (
            not is_auth and (total >= TOTAL_LIMIT or day_hits.get((ip, today), 0) >= DAILY_LIMIT))
        if blocked:
            msg = "Too many requests. Please wait a minute and try again."
            return JSONResponse(status_code=429, content={
                "detail": msg, "response": msg, "explanation": msg, "questions": [],
                "correct": False, "score": 0, "verdict": msg, "complexity": "-", "feedback": msg,
            })
        hits.setdefault(key, []).append(now)
        if not is_auth:
            day_hits[(ip, today)] = day_hits.get((ip, today), 0) + 1

    return await call_next(request)

@app.get("/")
def root():
    return FileResponse("static/index.html")

# ── Accounts and progress sync ──────────────────────────────────────────────

DATABASE_URL = os.getenv("DATABASE_URL")


def db():
    if not DATABASE_URL:
        raise HTTPException(status_code=503, detail="Accounts are not set up on this server")
    u = urlparse(DATABASE_URL)
    return pg8000.native.Connection(
        user=unquote(u.username or ""), password=unquote(u.password or ""),
        host=u.hostname, port=u.port or 5432, database=u.path.lstrip("/"),
        ssl_context=True,
    )


def init_db():
    if not DATABASE_URL:
        return
    try:
        con = db()
        con.run("CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, username TEXT UNIQUE NOT NULL, pw_hash TEXT NOT NULL, created TIMESTAMPTZ DEFAULT now())")
        con.run("CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INT NOT NULL REFERENCES users(id), created TIMESTAMPTZ DEFAULT now())")
        con.run("CREATE TABLE IF NOT EXISTS progress (user_id INT PRIMARY KEY REFERENCES users(id), data TEXT NOT NULL, updated TIMESTAMPTZ DEFAULT now())")
        con.run("CREATE TABLE IF NOT EXISTS reset_codes (email TEXT PRIMARY KEY, code_hash TEXT NOT NULL, expires TIMESTAMPTZ NOT NULL, attempts INT NOT NULL DEFAULT 0)")
        con.run("CREATE TABLE IF NOT EXISTS reports (id SERIAL PRIMARY KEY, user_id INT, title TEXT, task TEXT, answer TEXT, note TEXT, created TIMESTAMPTZ DEFAULT now())")
        con.close()
    except Exception as e:
        print("Database setup failed:", e)


init_db()


def hash_pw(pw: str) -> str:
    salt = secrets.token_bytes(16)
    h = hashlib.scrypt(pw.encode(), salt=salt, n=2**14, r=8, p=1)
    return salt.hex() + ":" + h.hex()


def check_pw(pw: str, stored: str) -> bool:
    salt_hex, h_hex = stored.split(":")
    h = hashlib.scrypt(pw.encode(), salt=bytes.fromhex(salt_hex), n=2**14, r=8, p=1)
    return hmac.compare_digest(h.hex(), h_hex)


def new_session(con, user_id: int) -> str:
    token = secrets.token_urlsafe(32)
    con.run("INSERT INTO sessions (token, user_id) VALUES (:t, :u)", t=token, u=user_id)
    return token


def current_user(authorization):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not logged in")
    con = db()
    try:
        rows = con.run("SELECT user_id FROM sessions WHERE token = :t", t=authorization[7:])
    finally:
        con.close()
    if not rows:
        raise HTTPException(status_code=401, detail="Session expired")
    return rows[0][0]


EMAIL_RE = re.compile(r"[^@\s]+@[^@\s]+\.[^@\s]+")
BREVO_KEY = os.getenv("BREVO_API_KEY")
MAIL_FROM = os.getenv("MAIL_FROM")   # the sender address you verified in Brevo


def send_email(to: str, subject: str, body: str):
    if not (BREVO_KEY and MAIL_FROM):
        print(f"[email not configured] To {to}: {body}")   # the reset code appears in this terminal
        return
    payload = json.dumps({"sender": {"name": "CS Tutor AI", "email": MAIL_FROM}, "to": [{"email": to}],
                          "subject": subject, "textContent": body}).encode()
    req = urllib.request.Request(
        "https://api.brevo.com/v3/smtp/email", data=payload,
        headers={"api-key": BREVO_KEY, "Content-Type": "application/json", "accept": "application/json"})
    urllib.request.urlopen(req, timeout=15).read()

SMTP_USER = os.getenv("SMTP_USER")
SMTP_PASS = os.getenv("SMTP_PASS")


def send_email(to: str, subject: str, body: str):
    if not (SMTP_USER and SMTP_PASS):
        print(f"[email not configured] To {to}: {body}")   # local testing: read the code in this terminal
        return
    msg = EmailMessage()
    msg["From"] = f"CS Tutor AI <{SMTP_USER}>"
    msg["To"] = to
    msg["Subject"] = subject
    msg.set_content(body)
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=15) as s:
        s.login(SMTP_USER, SMTP_PASS)
        s.send_message(msg)


class AuthRequest(BaseModel):
    email: str = Field(min_length=5, max_length=100)
    password: str = Field(min_length=6, max_length=100)


class ForgotRequest(BaseModel):
    email: str = Field(min_length=5, max_length=100)


class ResetRequest(BaseModel):
    email: str = Field(min_length=5, max_length=100)
    code: str = Field(min_length=6, max_length=6)
    password: str = Field(min_length=6, max_length=100)

class ProgressSave(BaseModel):
    data: dict

@app.post("/auth/register")
def register(req: AuthRequest):
    email = req.email.strip().lower()
    if not EMAIL_RE.fullmatch(email):
        raise HTTPException(status_code=400, detail="Please enter a valid email address")
    con = db()
    try:
        if con.run("SELECT 1 FROM users WHERE username = :e", e=email):
            raise HTTPException(status_code=400, detail="An account with this email already exists")
        con.run("INSERT INTO users (username, pw_hash) VALUES (:e, :h)", e=email, h=hash_pw(req.password))
        user_id = con.run("SELECT id FROM users WHERE username = :e", e=email)[0][0]
        return {"token": new_session(con, user_id), "username": email}
    finally:
        con.close()


@app.post("/auth/login")
def login(req: AuthRequest):
    email = req.email.strip().lower()
    con = db()
    try:
        rows = con.run("SELECT id, pw_hash FROM users WHERE username = :e", e=email)
        if not rows or not check_pw(req.password, rows[0][1]):
            raise HTTPException(status_code=401, detail="Wrong email or password")
        return {"token": new_session(con, rows[0][0]), "username": email}
    finally:
        con.close()


@app.post("/auth/forgot")
def forgot(req: ForgotRequest):
    email = req.email.strip().lower()
    con = db()
    try:
        if con.run("SELECT 1 FROM users WHERE username = :e", e=email):
            code = f"{secrets.randbelow(1000000):06d}"
            con.run(
                "INSERT INTO reset_codes (email, code_hash, expires, attempts) "
                "VALUES (:e, :h, now() + interval '15 minutes', 0) "
                "ON CONFLICT (email) DO UPDATE SET code_hash = :h, expires = now() + interval '15 minutes', attempts = 0",
                e=email, h=hash_pw(code),
            )
            try:
                send_email(email, "Your CS Tutor AI reset code",
                           f"Your password reset code is {code}. It expires in 15 minutes. If you did not ask for it, ignore this email.")
            except Exception as e:
                print("Could not send email:", e)
        return {"ok": True}   # same answer whether or not the email has an account
    finally:
        con.close()


@app.post("/auth/reset")
def reset(req: ResetRequest):
    email = req.email.strip().lower()
    con = db()
    try:
        rows = con.run("SELECT code_hash, attempts, expires > now() FROM reset_codes WHERE email = :e", e=email)
        if not rows or not rows[0][2] or rows[0][1] >= 5:
            raise HTTPException(status_code=400, detail="That code is invalid or has expired. Please request a new one.")
        if not check_pw(req.code, rows[0][0]):
            con.run("UPDATE reset_codes SET attempts = attempts + 1 WHERE email = :e", e=email)
            raise HTTPException(status_code=400, detail="That code is not correct.")
        con.run("UPDATE users SET pw_hash = :h WHERE username = :e", h=hash_pw(req.password), e=email)
        con.run("DELETE FROM reset_codes WHERE email = :e", e=email)
        user_id = con.run("SELECT id FROM users WHERE username = :e", e=email)[0][0]
        con.run("DELETE FROM sessions WHERE user_id = :u", u=user_id)   # log out every other device
        return {"token": new_session(con, user_id), "username": email}
    finally:
        con.close()


@app.get("/progress")
def get_progress(authorization: str | None = Header(default=None)):
    user_id = current_user(authorization)
    con = db()
    try:
        rows = con.run("SELECT data FROM progress WHERE user_id = :u", u=user_id)
        return {"data": json.loads(rows[0][0]) if rows else None}
    finally:
        con.close()


@app.put("/progress")
def put_progress(req: ProgressSave, authorization: str | None = Header(default=None)):
    user_id = current_user(authorization)
    text = json.dumps(req.data)
    if len(text) > 200_000:
        raise HTTPException(status_code=413, detail="Progress is too large")
    con = db()
    try:
        con.run(
            "INSERT INTO progress (user_id, data) VALUES (:u, :d) "
            "ON CONFLICT (user_id) DO UPDATE SET data = :d, updated = now()",
            u=user_id, d=text,
        )
        return {"ok": True}
    finally:
        con.close()
        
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

@app.exception_handler(Exception)
async def friendly_errors(request: Request, exc: Exception):
    msg = "The AI tutor is having trouble right now. Please try again in a moment."
    return JSONResponse(status_code=500, content={
        "response": msg, "explanation": msg, "questions": [], "correct": False,
        "score": 0, "verdict": msg, "complexity": "-", "feedback": msg,
    })
# ── Endpoints ───────────────────────────────────────────────────────────────
LEVEL_GUIDE = {
    "beginner": "Assume no prior knowledge. Use simple words, everyday analogies and short examples. Avoid jargon, or define it when you use it.",
    "intermediate": "Assume the student knows the basics. Focus on how it works internally, common mistakes and trade-offs, with code examples.",
    "advanced": "Assume a strong background. Cover internals, complexity analysis, edge cases and interview-style depth.",
}

@app.post("/explain")
def explain(req: ExplainRequest):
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
def quiz(req: QuizRequest):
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

class TutorRequest(BaseModel):
    mode: str = Field(max_length=20)          # hint, mistake or socratic
    title: str = Field(max_length=200)
    task: str = Field(max_length=5000)
    reference: str = Field(max_length=5000)
    answer: str = Field("", max_length=8000)
    language: str = Field("python", max_length=10)
    level: str = Field("beginner", max_length=20)
    step: int = Field(1, ge=1, le=3)


@app.post("/tutor")
def tutor(req: TutorRequest):
    if req.mode == "hint":
        depth = {1: "a gentle nudge about the overall approach. No code.",
                 2: "name the technique or key idea and the first concrete step. No full code.",
                 3: "a skeleton or pseudocode with the key lines left for the student to fill in. Never the complete solution."}[req.step]
        job = f"Give hint {req.step} of 3: {depth} Keep it under 60 words."
        shape = 'Return ONLY valid JSON: {"text": "<the hint>"}'
    elif req.mode == "socratic":
        job = "Ask exactly ONE short guiding question that helps the student discover the bug or the next step themselves. Do not state the answer."
        shape = 'Return ONLY valid JSON: {"text": "<the question>"}'
    else:
        job = ("Explain what is wrong with the student's answer: name the mistake, show one concrete input where it fails or "
               "goes wrong, and say how to fix it in words (not the full corrected code). Under 110 words. Then write ONE new, "
               "similar practice question (under 40 words) testing the same idea. Do not answer it.")
        shape = 'Return ONLY valid JSON: {"text": "<the explanation>", "followup": "<the new question>"}'

    prompt = f"""You are a patient CS tutor. Student level: {req.level}. {LEVEL_GUIDE.get(req.level, "")}
TOPIC: {req.title}
TASK: {req.task}
REFERENCE SOLUTION (private, never reveal it): {req.reference}
STUDENT'S ANSWER ({LANG_LABELS.get(req.language.lower(), "Python")}):
{req.answer or "(nothing written yet)"}

{job} Plain text only: no markdown, no asterisks, no emoji.
{shape}"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b", messages=[{"role": "user", "content": prompt}],
        max_tokens=1500, temperature=0.4,
    )
    try:
        text = (response.choices[0].message.content or "").replace("```json", "").replace("```", "").strip()
        data = json.loads(text)
        return {"text": str(data.get("text", "")), "followup": str(data.get("followup", ""))}
    except Exception:
        return {"text": "I could not prepare that just now. Please try again.", "followup": ""}


class ReportRequest(BaseModel):
    title: str = Field(max_length=200)
    task: str = Field(max_length=5000)
    answer: str = Field("", max_length=8000)
    note: str = Field("", max_length=500)


@app.post("/report")
def report(req: ReportRequest, authorization: str | None = Header(default=None)):
    user_id = None
    try:
        if authorization:
            user_id = current_user(authorization)
    except HTTPException:
        pass
    try:
        con = db()
        try:
            con.run("INSERT INTO reports (user_id, title, task, answer, note) VALUES (:u, :t, :k, :a, :n)",
                    u=user_id, t=req.title, k=req.task, a=req.answer, n=req.note)
        finally:
            con.close()
    except Exception as e:
        print("REPORT:", req.title, "|", req.note, "|", e)
    return {"ok": True}
    
@app.post("/dsa/rate")
def dsa_rate(req: DsaRateRequest):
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
