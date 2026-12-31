SYRA Documents

A full-stack AI application designed to help people understand and interact with their documents.

About the Project

I designed and built SYRA Documents to explore how artificial intelligence can make working with documents easier and more accessible.

The application allows users to upload PDF files, extract their text, generate summaries in English and Spanish, and ask questions about the information contained in their documents.

I wanted to build more than a basic chatbot. My goal was to create a workspace where document processing and conversational AI work together in one application.

What I Built

The project focuses on three main areas:

1. PDF Document Processing

I implemented a document upload system that accepts PDF files and extracts their text using PyMuPDF. The extracted content is then used for document analysis, including identifying the document type, detecting its original language, and generating summaries.

2. AI-Powered Document Assistant

I integrated an AI assistant that can answer general questions and use the content of an uploaded document as context.

When a user asks a question about a document, the frontend sends the conversation and extracted document text to the backend. The backend passes this information to the AI model and returns the generated response.

3. Bilingual Document Summaries

I designed the analysis workflow to provide summaries in both English and Spanish, making document information easier to understand across languages.

Technologies I Used

I chose different technologies for specific parts of the application.

Technology

How I used it

React

Built the user interface and application components.

TypeScript

Added type safety and structured the frontend code.

Vite

Configured and built the frontend application.

Python

Implemented the backend logic.

FastAPI

Created the API endpoints and handled communication between the frontend and backend.

PyMuPDF

Extracted text from uploaded PDF documents.

Cloudflare Workers AI

Connected the application to an AI inference service.

Google Gemma 4

Powered the conversational AI functionality.

Git and GitHub

Managed source control and project development.

How the Application Works

The application follows a frontend and backend architecture.

Frontend — React and TypeScript

The frontend provides the workspace where users upload documents, view analysis results, manage their documents, and interact with the AI assistant.

Backend — Python and FastAPI

The backend handles PDF uploads, text extraction, document analysis requests, and AI conversations. It also connects the frontend to the external AI service.

AI Integration — Cloudflare Workers AI

The backend sends the conversation and relevant document context to Google Gemma 4 through Cloudflare Workers AI. The generated response is then returned to the frontend.

Application Flow

User
 |
 v
React + TypeScript
 |
 v
FastAPI Backend
 |
 +---- PDF Upload
 |        |
 |        v
 |      PyMuPDF
 |        |
 |        v
 |   Extracted Text
 |
 +---- AI Assistant
          |
          v
   Cloudflare Workers AI
          |
          v
      Google Gemma 4
          |
          v
    Generated Response

Running the Project Locally

Clone the repository:

git clone https://github.com/greciasariah-eng/SYRA-AI.git
cd SYRA-AI

Set up the backend:

python -m venv .venv

Activate the environment on Windows:

.venv\Scripts\Activate.ps1

Install dependencies:

pip install -r backend/requirements.txt

Start the backend:

python -m uvicorn backend.main:app --reload

In a separate terminal, install and start the frontend:

npm install
npm run dev

The application uses a Cloudflare Workers AI integration, which requires the appropriate credentials and configuration.

What I Learned

Through this project, I worked with:

Building a full-stack application with React, TypeScript, and Python.

Designing API endpoints with FastAPI.

Processing uploaded PDF documents and extracting text.

Connecting frontend components to backend services.

Integrating a large language model into an application.

Passing document context to an AI assistant.

Managing source code with Git and GitHub.

Building and deploying frontend and backend services.

Future Development

Some areas I would like to explore next include persistent document storage, user authentication, support for additional file formats, improved document retrieval, and expanded automated testing.

Developed by Grecia Sariah