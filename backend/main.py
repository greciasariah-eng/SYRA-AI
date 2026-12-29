from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Literal
import pymupdf
import asyncio
import json
import urllib.request
import urllib.error


app = FastAPI(
    title="SYRA Documents",
    description="An AI-powered bilingual document understanding platform.",
    version="0.4.0"
)

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"
MODEL_NAME = "qwen2.5:1.5b"


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# CHAT MODELS

class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    messages: list[ChatMessage]


# DOCUMENT ANALYSIS

def analyze_with_ollama(document_text):

    prompt = f"""
You are SYRA, an intelligent bilingual document analysis assistant.

Read the document text carefully and identify its actual content.

Return a JSON object with exactly these four fields:

{{
    "document_type": "The type of document in English",
    "original_language": "The original language",
    "summary_en": "A clear summary in English",
    "summary_es": "Un resumen claro en español"
}}

IMPORTANT RULES:
- All four fields must contain meaningful text.
- Never return empty strings.
- Always write both summaries, in English and Spanish.
- Identify the document based on its actual content.
- Do not invent details that are not present.
- If the document has limited information, explain what can be identified.
- Keep each summary concise, around 2 to 4 sentences.
- Return valid JSON only. Do not include Markdown or explanations outside JSON.

DOCUMENT CONTENT:
{document_text}
"""

    payload = {
        "model": MODEL_NAME,
        "prompt": prompt,
        "stream": False,
        "format": "json",
        "options": {
            "temperature": 0.1,
            "num_predict": 500
        }
    }

    request = urllib.request.Request(
        OLLAMA_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    try:
        with urllib.request.urlopen(request, timeout=300) as response:
            result = json.loads(response.read().decode("utf-8"))

        raw_response = result.get("response", "")

        print("SYRA RAW AI RESPONSE:", raw_response)

        analysis = json.loads(raw_response)

        if not isinstance(analysis, dict):
            raise ValueError("AI response is not a JSON object.")

        required_fields = [
            "document_type",
            "original_language",
            "summary_en",
            "summary_es"
        ]

        cleaned_analysis = {}

        for field in required_fields:
            value = analysis.get(field)

            if not isinstance(value, str) or not value.strip():
                raise ValueError(f"AI returned an empty field: {field}")

            cleaned_analysis[field] = value.strip()

        return cleaned_analysis

    except urllib.error.HTTPError as error:
        print("OLLAMA HTTP ERROR:", error.read().decode("utf-8", errors="replace"))
        raise HTTPException(
            status_code=502,
            detail="Ollama could not complete the document analysis."
        )

    except urllib.error.URLError:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to Ollama. Make sure Ollama is running."
        )

    except (KeyError, json.JSONDecodeError, ValueError) as error:
        print("SYRA ANALYSIS ERROR:", str(error))
        raise HTTPException(
            status_code=502,
            detail="The AI returned an incomplete or invalid analysis. Please try again."
        )

    except TimeoutError:
        raise HTTPException(
            status_code=504,
            detail="The AI analysis took too long. Please try again."
        )


# AI CHAT ASSISTANT

def chat_with_ollama(messages):

    conversation = ""

    for message in messages[-12:]:
        speaker = "User" if message.role == "user" else "SYRA"
        conversation += f"{speaker}: {message.content}\n"

    prompt = f"""
You are SYRA, an intelligent and helpful AI assistant.

Your responsibilities:
- Answer general questions.
- Help with programming and technology.
- Explain difficult topics step by step.
- Help with writing, learning, mathematics, and problem solving.
- Respond in the same language as the user.
- Maintain the context of the conversation.
- Be honest when you do not know something.
- Never invent facts.

Conversation:
{conversation}

SYRA:
"""

    payload = {
        "model": MODEL_NAME,
        "prompt": prompt,
        "stream": False,
        "options": {
            "temperature": 0.3,
            "num_predict": 700
        }
    }

    request = urllib.request.Request(
        OLLAMA_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    try:
        with urllib.request.urlopen(request, timeout=300) as response:
            result = json.loads(response.read().decode("utf-8"))

        answer = result.get("response", "").strip()

        if not answer:
            raise HTTPException(
                status_code=502,
                detail="The AI returned an empty response."
            )

        return answer

    except urllib.error.HTTPError as error:
        print("OLLAMA CHAT HTTP ERROR:", error.read().decode("utf-8", errors="replace"))
        raise HTTPException(
            status_code=502,
            detail="The AI assistant could not complete your request."
        )

    except urllib.error.URLError:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to Ollama. Make sure Ollama is running."
        )

    except TimeoutError:
        raise HTTPException(
            status_code=504,
            detail="The AI response took too long. Please try again."
        )


# API ROUTES

@app.get("/")
def home():
    return {
        "message": "Welcome to SYRA Documents!",
        "status": "running",
        "ai_model": MODEL_NAME,
        "languages": ["English", "Spanish"],
        "version": "0.4.0"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


@app.post("/chat")
async def chat(request: ChatRequest):

    if not request.messages:
        raise HTTPException(
            status_code=400,
            detail="At least one message is required."
        )

    if not request.messages[-1].content.strip():
        raise HTTPException(
            status_code=400,
            detail="The message cannot be empty."
        )

    if request.messages[-1].role != "user":
        raise HTTPException(
            status_code=400,
            detail="The last message must be from the user."
        )

    answer = await asyncio.to_thread(
        chat_with_ollama,
        request.messages
    )

    return {
        "response": answer,
        "model": MODEL_NAME
    }


@app.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):

    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    pdf_bytes = await file.read()

    try:
        with pymupdf.open(
            stream=pdf_bytes,
            filetype="pdf"
        ) as document:

            extracted_pages = []

            for page_number, page in enumerate(document, start=1):
                page_text = page.get_text().strip()

                if page_text:
                    extracted_pages.append(
                        f"Page {page_number}:\n{page_text}"
                    )

            total_pages = len(document)

            extracted_text = "\n\n".join(extracted_pages)

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not read this PDF file."
        )

    finally:
        await file.close()

    if not extracted_text.strip():
        raise HTTPException(
            status_code=422,
            detail="No readable text found. This PDF may contain scanned images."
        )

    # Keep the input manageable for the local AI model.
    text_for_ai = extracted_text[:8000]

    analysis = await asyncio.to_thread(
        analyze_with_ollama,
        text_for_ai
    )

    return {
        "filename": file.filename,
        "total_pages": total_pages,
        "analysis": analysis
    }
