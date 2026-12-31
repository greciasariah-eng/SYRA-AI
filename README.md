SYRA Documents

AI-Powered Document Understanding & Conversational Assistant

A full-stack application designed to help users extract, understand, and interact with information from PDF documents using artificial intelligence.

About the Project

SYRA Documents is a full-stack application I designed and developed to make document analysis easier and more accessible.

The application allows users to upload PDF files, extract text, generate bilingual summaries, and interact with an AI assistant that answers questions based on the content of uploaded documents.

The main goal of this project was to combine document processing, backend development, and AI integration into one functional application.

Key Features

1. Intelligent PDF Processing

PDF document uploads and text extraction using PyMuPDF.

Automatic document type identification.

Original language identification.

AI-generated document summaries.

2. Conversational AI Assistant

Ask questions about uploaded PDF documents.

Use extracted document text as conversational context.

Generate responses using Google Gemma 4.

Support natural language conversations in English and Spanish.

3. Bilingual Document Analysis

Generate summaries in English and Spanish.

Identify the original document language.

Make document information easier to understand across languages.

4. Document Workspace

View previously analyzed documents.

Access document analysis results.

Navigate between document analysis and AI conversations.

Technologies & Tools

The application was developed using the following technologies:

Technology

Purpose

React

Building the user interface and reusable components.

TypeScript

Adding type safety and structuring frontend logic.

Vite

Frontend development and production builds.

Python

Backend application logic.

FastAPI

Creating API endpoints and handling requests.

PyMuPDF

Extracting text from PDF documents.

Cloudflare Workers AI

Providing access to AI inference.

Google Gemma 4

Powering conversational AI responses.

Git & GitHub

Version control and source code management.

Application Architecture

SYRA Documents follows a frontend-backend architecture, with an external AI service integrated into the backend.

Frontend — React & TypeScript

Handles the user interface, document uploads, document views, and conversations with the AI assistant.

Backend — Python & FastAPI

Processes uploaded files, extracts PDF content, manages API requests, and prepares conversations for the AI service.

AI Integration — Cloudflare Workers AI

Connects the backend to Google Gemma 4, allowing the application to generate responses using document context and conversation history.

Application Workflow

             USER
               |
               v
      REACT + TYPESCRIPT
               |
               v
         FASTAPI BACKEND
               |
        +------+------+
        |             |
        v             v
   PDF PROCESSING   AI ASSISTANT
        |             |
        v             v
     PyMuPDF    Cloudflare Workers AI
        |             |
        v             v
  Extracted Text   Google Gemma 4
        |             |
        +------+------+
               |
               v
        GENERATED RESPONSE

How It Works

PDF Document Processing

The user uploads a PDF document through the frontend.

FastAPI receives and validates the uploaded file.

PyMuPDF extracts the document text.

The backend processes the extracted content.

SYRA generates document information and bilingual summaries.

Document-Based AI Conversations

The user opens an analyzed document.

The frontend sends the extracted text along with the conversation.

FastAPI prepares the document context and user messages.

Cloudflare Workers AI processes the request using Google Gemma 4.

The generated answer is returned and displayed in the chat interface.

Running the Project Locally

1. Clone the Repository

git clone https://github.com/greciasariah-eng/SYRA-AI.git
cd SYRA-AI

2. Set Up the Backend

python -m venv .venv

Activate the virtual environment on Windows:

.venv\Scripts\Activate.ps1

Install dependencies:

pip install -r backend/requirements.txt

Start the backend:

python -m uvicorn backend.main:app --reload

3. Set Up the Frontend

Open a second terminal:

npm install
npm run dev

Local Development URLs:

Frontend: http://localhost:5173

Backend: http://127.0.0.1:8000

API Documentation: http://127.0.0.1:8000/docs

Note: The AI integration requires the appropriate Cloudflare Workers AI credentials and configuration.

What I Learned

Developing SYRA Documents gave me practical experience with:

Full-Stack Development: Connecting a React and TypeScript frontend to a Python backend.

API Development: Creating and managing REST API endpoints with FastAPI.

Document Processing: Handling PDF uploads and extracting document content.

AI Integration: Connecting an application to a large language model.

Context-Based AI: Passing extracted document information to an AI assistant.

Version Control: Managing project changes and deployments using Git and GitHub.

Future Improvements

User authentication and account management.

Persistent document storage.

Support for additional document formats.

Improved document search and retrieval.

Expanded automated testing.

Enhanced conversation management.

Developer

Grecia Sariah