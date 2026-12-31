# SYRA Documents

### AI-Powered Document Understanding and Conversational Assistant

**SYRA Documents is a full-stack project I designed and developed to explore how artificial intelligence can help people work with documents more easily.**

---

## **About the Project**

I created SYRA Documents because I wanted to build an application that could do more than simply upload and store files. I wanted users to be able to interact with their documents and find information without having to read every page manually.

The application allows users to upload PDF documents, extract their text, generate summaries in English and Spanish, and ask questions about the information contained in their files.

My goal was to bring document processing and conversational AI together in one workspace while gaining practical experience with full-stack development and AI integration.

## **What I Built**

### **1. PDF Document Processing**

I implemented a PDF upload system using Python and FastAPI. When a user uploads a document, the backend processes the file and uses PyMuPDF to extract its text.

I also developed functionality to analyze the extracted content, identify the document type and original language, and generate summaries in English and Spanish.

### **2. AI Assistant**

I wanted users to be able to do more than just read an AI-generated summary, so I integrated a conversational assistant into the application.

The assistant can answer general questions and use the content of an uploaded document to provide more specific answers.

I connected the backend to Cloudflare Workers AI, using Google's Gemma 4 model to generate responses based on the conversation and the extracted document content.

### **3. Document Workspace**

I developed the frontend to bring the main features together in one interface.

Users can upload documents, view their analysis results, access saved documents, and navigate between the document workspace and the AI assistant.

### **4. Bilingual Support**

I included English and Spanish support so users can receive document summaries and interact with the assistant in either language.

---

## **Technologies I Used**

I chose these technologies based on the role they would play in the application.

| Technology | How I Used It |
|---|---|
| **React** | I used React to build the user interface and organize the application into components. |
| **TypeScript** | I used TypeScript to define data types and make the frontend code more structured. |
| **Vite** | I used Vite to run the frontend during development and build the production application. |
| **Python** | I used Python to implement the backend logic. |
| **FastAPI** | I used FastAPI to create API endpoints and handle communication between the frontend and backend. |
| **PyMuPDF** | I used PyMuPDF to extract text from uploaded PDF documents. |
| **Cloudflare Workers AI** | I integrated Cloudflare Workers AI to connect the application to an AI model. |
| **Google Gemma 4** | I used Gemma 4 to generate conversational responses. |
| **Git and GitHub** | I used Git and GitHub to manage the code, track changes, and maintain the project repository. |

---

## **How I Designed the Application**

I organized SYRA Documents into a frontend, a backend, and an external AI service.

### **Frontend — React and TypeScript**

I built the frontend with React and TypeScript. It handles the user interface, document uploads, document views, and conversations with the AI assistant.

### **Backend — Python and FastAPI**

I developed the backend with Python and FastAPI. It receives uploaded files, validates PDF documents, extracts their text, and handles requests from the frontend.

### **AI Integration — Cloudflare Workers AI**

I connected the backend to Cloudflare Workers AI to use Google's Gemma 4 model. The backend sends the conversation and relevant document content to the model and receives a response to display in the application.

### **Application Architecture**

```text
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
```

---

## **How the Application Works**

### **PDF Processing**

1. A user uploads a PDF through the frontend.
2. FastAPI receives and validates the file.
3. I use PyMuPDF to extract the document text.
4. The backend processes the extracted content.
5. SYRA returns document information and summaries in English and Spanish.

### **Conversational AI**

1. A user opens an analyzed document and goes to the AI assistant.
2. The frontend sends the conversation and extracted document text to the backend.
3. FastAPI prepares the messages and document context.
4. The backend sends the request to Cloudflare Workers AI.
5. Gemma 4 generates a response using the available context.
6. The frontend displays the response in the chat.

---

## **What I Learned**

Building SYRA Documents gave me the opportunity to work with different areas of software engineering.

Throughout the project, I gained practical experience with:

- **Frontend Development:** Building an interactive application with React and TypeScript.
- **Backend Development:** Creating API endpoints and handling application logic with Python and FastAPI.
- **API Integration:** Connecting frontend and backend services.
- **Document Processing:** Working with file uploads and extracting information from PDFs.
- **AI Integration:** Connecting a large language model to a full-stack application.
- **Context-Based AI:** Providing document content to an AI assistant so it can answer questions about specific files.
- **Version Control:** Using Git and GitHub to track development and manage code changes.
- **Deployment:** Publishing the frontend and backend so the application can be accessed online.

---

## **Future Improvements**

There are several areas I would like to continue improving as I develop this project:

- Adding user authentication and account management.
- Implementing persistent document storage.
- Supporting additional document formats.
- Improving document search and information retrieval.
- Expanding automated testing.
- Improving conversation management.

---

## **Developer**

**Grecia Sariah**