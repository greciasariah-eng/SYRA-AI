SYRA Documents

An AI-powered workspace for document understanding and conversational AI.

SYRA Documents is a full-stack application that helps users extract, understand, and interact with information from PDF documents using artificial intelligence.

Built with React, TypeScript, Python, and FastAPI, the application combines document processing, bilingual AI-generated summaries, and a conversational assistant in one workspace.

Overview

The goal of SYRA Documents is to make information easier to access and understand.

Users can upload PDF files, receive AI-generated summaries, and ask questions about the contents of their documents through an integrated AI assistant.

Key Features

Document Intelligence

PDF upload and text extraction using PyMuPDF.

AI-powered document analysis.

Automatic document type identification.

Original language identification.

Summaries in English and Spanish.

Conversational AI

Integrated AI assistant.

Natural language conversations.

Questions and answers based on uploaded PDF content.

General-purpose questions and explanations.

AI responses powered by Google Gemma 4 through Cloudflare Workers AI.

Document Workspace

Document library interface.

Access to previously analyzed documents.

Integrated navigation between document analysis and AI conversations.

How It Works

PDF Processing

The user uploads a PDF document.

The FastAPI backend receives the file.

PyMuPDF extracts the document text.

The AI analyzes the extracted content.

SYRA returns document information and bilingual summaries.

Conversational Document Understanding

The user selects or analyzes a PDF.

The frontend provides the extracted document text to the backend.

The backend combines the document context with the conversation.

Cloudflare Workers AI processes the request using Google Gemma 4.

The assistant returns an answer based on the available document content.

Technology Stack

Layer

Technologies

Frontend

React, TypeScript, Vite, CSS

Backend

Python, FastAPI, Uvicorn

PDF Processing

PyMuPDF

AI Integration

Cloudflare Workers AI, Google Gemma 4

Version Control

Git, GitHub

Development Tools

npm, ESLint

Architecture

                 React + TypeScript
                         |
                    FastAPI API
                         |
             +-----------+-----------+
             |                       |
        PDF Processing          AI Integration
             |                       |
           PyMuPDF              Cloudflare Workers AI
             |                       |
       Extracted Text             Google Gemma 4
             |                       |
             +-----------+-----------+
                         |
                  AI Responses

Project Structure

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

Run Locally

Clone the repository:

git clone https://github.com/greciasariah-eng/SYRA-AI.git
cd SYRA-AI

Set up the backend:

python -m venv .venv

Activate the environment on Windows:

.venv\Scripts\Activate.ps1

Install backend dependencies:

pip install -r backend/requirements.txt

Start the backend:

python -m uvicorn backend.main:app --reload

In a separate terminal, install frontend dependencies and start the development server:

npm install
npm run dev

Local development addresses:

Frontend: http://localhost:5173

Backend: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

The AI integration requires the appropriate Cloudflare Workers AI configuration and credentials.

API Endpoints

Method

Endpoint

Purpose

GET

/

Application information

GET

/health

Health check

POST

/upload-pdf

PDF upload, extraction, and analysis

POST

/chat

Conversational AI

Future Improvements

User authentication and account management.

Persistent document storage.

Support for additional document formats.

Expanded automated testing.

Improved document search and retrieval.

Enhanced conversation management.

Project Status

SYRA Documents is a deployed full-stack AI application.

The project demonstrates PDF processing, API development, frontend and backend integration, and the use of large language models for document understanding.

Built by Grecia Sariah