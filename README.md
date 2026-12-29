<div align="center">

# SYRA AI

**Intelligent document understanding meets conversational AI.**

A full-stack AI workspace built with React, TypeScript, Python and FastAPI.

</div>

---

## Overview

SYRA AI is a full-stack application designed to make information more accessible through artificial intelligence.

It combines PDF document processing, bilingual summaries and a conversational AI assistant in a single workspace. The project explores how modern AI can simplify the way users interact with information.

## Key Features

**Document intelligence**

- PDF upload and text extraction.
- AI-generated document summaries.
- Automatic document type identification.
- Original language identification.
- English and Spanish summaries.

**Conversational AI**

- Interactive AI assistant.
- Natural language conversations.
- General-purpose questions and explanations.

**Document workspace**

- Dedicated document library interface.
- Access to analyzed document information.
- Integrated navigation between documents and AI conversations.

## How It Works

### Document analysis

1. The user uploads a PDF document.
2. The backend extracts its text using PyMuPDF.
3. The AI analyzes the extracted content.
4. SYRA returns the document type, original language and summaries in English and Spanish.

### AI Assistant

1. The user enters a question.
2. The React frontend sends the message to the FastAPI backend.
3. The backend processes the conversation through the AI integration.
4. The response is displayed in the assistant interface.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, CSS |
| Backend | Python, FastAPI, Uvicorn |
| Document processing | PyMuPDF |
| Development | Git, GitHub, npm, ESLint |

## Architecture

```text
             React + TypeScript
                    |
               FastAPI Backend
                /           \
         PDF Processing    AI Integration
             PyMuPDF       Analysis & Chat
```

## Project Structure

```text
SYRA-AI/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── docs/
├── public/
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
├── package.json
├── README.md
└── vite.config.ts
```

## Run Locally

Clone the repository:

```bash
git clone https://github.com/greciasariah-eng/SYRA-AI.git
cd SYRA-AI
```

Set up the backend:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --reload
```

In a separate terminal, start the frontend:

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://127.0.0.1:8000`
- API documentation: `http://127.0.0.1:8000/docs`

The AI features may require additional environment configuration.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API information |
| GET | `/health` | Health check |
| POST | `/upload-pdf` | PDF processing and analysis |
| POST | `/chat` | AI conversations |

## Future Improvements

- Persistent document storage.
- User authentication.
- AI conversations about uploaded documents.
- Support for additional file formats.
- Advanced document search.
- Conversation history.
- Automated testing and deployment.

## Project Status

SYRA AI is under active development. The project focuses on building a practical, integrated AI workspace while exploring full-stack software engineering and intelligent document processing.

---

<div align="center">

Built by [Grecia Sariah](https://github.com/greciasariah-eng)

</div>