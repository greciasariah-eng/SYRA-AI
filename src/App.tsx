import { useEffect, useRef, useState } from "react";
import type {
  ChangeEvent,
  FormEvent,
  KeyboardEvent,
} from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import logo from "./assets/logo-new.png";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://syra-ai-backend.onrender.com";

// Generate IDs with support for mobile browsers.
function createId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 11)}`;
}

interface DocumentAnalysis {
  document_type: string;
  original_language: string;
  summary_en: string;
  summary_es: string;
}

interface DocumentResult {
  filename: string;
  total_pages: number;
  analysis: DocumentAnalysis;
  extracted_text?: string;
}

interface SavedDocument extends DocumentResult {
  id: string;
  analyzedAt: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_GREETING =
  "Hello! I'm SYRA, your AI assistant. You can ask me questions, explore ideas, or learn about different topics. How can I help you today?";

function App() {
  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [result, setResult] =
    useState<DocumentResult | null>(null);

  const [error, setError] = useState("");

  const [activeView, setActiveView] = useState<
    "overview" | "documents" | "assistant"
  >("assistant");

  const [documents, setDocuments] =
    useState<SavedDocument[]>(() => {
      try {
        const saved =
          localStorage.getItem("syra-documents");

        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    });

  const [chatMessages, setChatMessages] =
    useState<ChatMessage[]>(() => {
      try {
        const savedMessages =
          localStorage.getItem("syra-chat-messages");

        return savedMessages
          ? JSON.parse(savedMessages)
          : [];
      } catch {
        return [];
      }
    });

  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] =
    useState(false);
  const [chatError, setChatError] =
    useState("");

  const fileInputRef =
    useRef<HTMLInputElement>(null);

  const chatMessagesRef =
    useRef<HTMLDivElement>(null);

  const chatInputRef =
    useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        "syra-documents",
        JSON.stringify(documents)
      );
    } catch {
      // The app continues working if storage is unavailable.
    }
  }, [documents]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "syra-chat-messages",
        JSON.stringify(chatMessages)
      );
    } catch {
      // The chat continues working if storage is unavailable.
    }
  }, [chatMessages]);

  useEffect(() => {
    const container = chatMessagesRef.current;

    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatMessages, chatLoading, activeView]);

  // Start a completely new chat.
  // The selected document remains available.
  function handleNewChat() {
    if (chatLoading) return;

    setChatMessages([]);
    setChatInput("");
    setChatError("");
    setActiveView("assistant");

    if (chatInputRef.current) {
      chatInputRef.current.value = "";
      chatInputRef.current.style.height = "42px";
    }

    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = 0;
    }
  }

  function handleFileChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (
      file &&
      (
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
      )
    ) {
      setSelectedFile(file);
      setResult(null);
      setError("");
    } else {
      setSelectedFile(null);
      setResult(null);
      setError("Please select a valid PDF file.");
    }
  }

  async function handleUpload() {
    if (!selectedFile) return;

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch(
        `${API_URL}/upload-pdf`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        const errorData =
          await response.json().catch(() => null);

        throw new Error(
          errorData?.detail ||
            "Unable to process the document."
        );
      }

      const data: DocumentResult =
        await response.json();

      setResult(data);

      const savedDocument: SavedDocument = {
        ...data,
        id: createId(),
        analyzedAt: new Date().toISOString(),
      };

      setDocuments((previousDocuments) => [
        savedDocument,
        ...previousDocuments,
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to SYRA's document server."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleChatInputChange(
    event: ChangeEvent<HTMLTextAreaElement>
  ) {
    const textarea = event.currentTarget;

    setChatInput(textarea.value);

    textarea.style.height = "auto";
    textarea.style.height =
      `${Math.min(textarea.scrollHeight, 180)}px`;
  }

  async function handleSendMessage(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const message = chatInput.trim();

    if (!message || chatLoading) return;

    const updatedMessages: ChatMessage[] = [
      ...chatMessages,
      {
        role: "user",
        content: message,
      },
    ];

    setChatMessages(updatedMessages);
    setChatInput("");
    setChatError("");
    setChatLoading(true);

    if (chatInputRef.current) {
      chatInputRef.current.style.height = "42px";
    }

    try {
      const response = await fetch(
        `${API_URL}/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: updatedMessages,

            // Send the selected document to SYRA.
            document_context:
              result?.extracted_text || null,

            document_filename:
              result?.filename || null,
          }),
        }
      );

      const data =
        await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.detail ||
            "SYRA could not process your message."
        );
      }

      if (!data?.response) {
        throw new Error(
          "SYRA returned an empty response."
        );
      }

      setChatMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          content: data.response,
        },
      ]);
    } catch (err) {
      setChatError(
        err instanceof Error
          ? err.message
          : "Unable to connect to SYRA's AI assistant."
      );
    } finally {
      setChatLoading(false);
    }
  }

  function handleChatKeyDown(
    event: KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  function openDocument(
    document: SavedDocument
  ) {
    setResult(document);
    setSelectedFile(null);
    setActiveView("overview");
    setError("");
  }

  function deleteDocument(id: string) {
    setDocuments((previousDocuments) =>
      previousDocuments.filter(
        (document) => document.id !== id
      )
    );

    if (result && documents.some(
      (document) =>
        document.id === id &&
        document.filename === result.filename
    )) {
      setResult(null);
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <img
            src={logo}
            alt="SYRA"
            className="brand-logo"
          />
          <span>SYRA</span>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">
            WORKSPACE
          </p>

          <button
            className={`nav-item ${
              activeView === "assistant"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveView("assistant")
            }
          >
            ✧ <span>AI Assistant</span>
          </button>

          <button
            className={`nav-item ${
              activeView === "overview"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveView("overview")
            }
          >
            ◈ <span>Overview</span>
          </button>

          <button
            className={`nav-item ${
              activeView === "documents"
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveView("documents")
            }
          >
            ▤ <span>My documents</span>
          </button>

          <button
            type="button"
            className="new-chat-button"
            onClick={handleNewChat}
            disabled={chatLoading}
            title="Start a new conversation"
          >
            + <span>New Chat</span>
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="profile-avatar">
              S
            </div>

            <div>
              <strong>
                Personal workspace
              </strong>
              <small>Free plan</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span className="breadcrumb">
            Workspace /{" "}
            {activeView === "overview"
              ? "Overview"
              : activeView === "documents"
                ? "My documents"
                : "AI Assistant"}
          </span>

          <div className="status">
            <span className="status-dot"></span>
            All systems operational
          </div>
        </header>

        {activeView === "overview" && (
          <>
            <section className="welcome">
              <p className="eyebrow">
                YOUR DOCUMENTS, UNDERSTOOD.
              </p>

              <h1>
                Make sense of
                <br />
                your documents.
              </h1>

              <p className="welcome-description">
                Upload a document and let SYRA
                help you understand what's inside.
              </p>
            </section>

            <section className="upload-section">
              <div className="upload-card">
                <div className="upload-icon">
                  ↑
                </div>

                <h2>Upload a document</h2>

                <p>
                  Choose a PDF to get started
                  with SYRA.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                  hidden
                />

                <button
                  className="upload-button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                >
                  Select PDF <span>↗</span>
                </button>

                {selectedFile && (
                  <>
                    <p className="selected-file">
                      Selected: {selectedFile.name}
                    </p>

                    <button
                      className="upload-button"
                      onClick={handleUpload}
                      disabled={loading}
                    >
                      {loading
                        ? "Processing document..."
                        : "Analyze document"}
                    </button>
                  </>
                )}

                {loading && (
                  <p className="processing-message">
                    SYRA is reading and analyzing
                    your document. Please wait...
                  </p>
                )}

                {error && (
                  <p className="error-message">
                    {error}
                  </p>
                )}

                <span className="file-note">
                  PDF files only
                </span>
              </div>
            </section>

            {result && (
              <section className="results-section">
                <div className="results-heading">
                  <div>
                    <p className="eyebrow">
                      AI DOCUMENT ANALYSIS
                    </p>
                    <h2>Document overview</h2>
                  </div>

                  <span className="success-label">
                    ✓ Analysis complete
                  </span>
                </div>

                <div className="document-info">
                  <div className="info-card">
                    <span>DOCUMENT TYPE</span>
                    <strong>
                      {
                        result.analysis
                          .document_type
                      }
                    </strong>
                  </div>

                  <div className="info-card">
                    <span>
                      ORIGINAL LANGUAGE
                    </span>
                    <strong>
                      {
                        result.analysis
                          .original_language
                      }
                    </strong>
                  </div>

                  <div className="info-card">
                    <span>TOTAL PAGES</span>
                    <strong>
                      {result.total_pages}
                    </strong>
                  </div>
                </div>

                <div className="file-summary">
                  <span>PROCESSED FILE</span>
                  <strong>
                    ▤ {result.filename}
                  </strong>
                </div>

                <div className="summary-grid">
                  <article className="summary-card">
                    <div className="summary-title">
                      <span>EN</span>
                      <h3>English summary</h3>
                    </div>

                    <p>
                      {
                        result.analysis
                          .summary_en
                      }
                    </p>
                  </article>

                  <article className="summary-card">
                    <div className="summary-title">
                      <span>ES</span>
                      <h3>
                        Resumen en español
                      </h3>
                    </div>

                    <p>
                      {
                        result.analysis
                          .summary_es
                      }
                    </p>
                  </article>
                </div>
              </section>
            )}
          </>
        )}

        {activeView === "documents" && (
          <section className="results-section documents-view">
            <div className="results-heading">
              <div>
                <p className="eyebrow">
                  YOUR WORKSPACE
                </p>
                <h2>My documents</h2>
              </div>

              <span className="success-label">
                {documents.length}{" "}
                {documents.length === 1
                  ? "document"
                  : "documents"}
              </span>
            </div>

            {documents.length === 0 ? (
              <div className="empty-documents">
                <div className="upload-icon">
                  ▤
                </div>

                <h3>No documents yet</h3>

                <p>
                  Your analyzed documents will
                  appear here. Upload your
                  first PDF to get started.
                </p>

                <button
                  className="upload-button"
                  onClick={() =>
                    setActiveView("overview")
                  }
                >
                  Upload a document{" "}
                  <span>↗</span>
                </button>
              </div>
            ) : (
              <div className="document-list">
                {documents.map((document) => (
                  <article
                    className="document-row"
                    key={document.id}
                  >
                    <div className="document-icon">
                      PDF
                    </div>

                    <div className="document-details">
                      <strong>
                        {document.filename}
                      </strong>

                      <span>
                        {
                          document.analysis
                            .document_type
                        }{" "}
                        · {document.total_pages} pages
                      </span>

                      <small>
                        {new Date(
                          document.analyzedAt
                        ).toLocaleString()}
                      </small>
                    </div>

                    <button
                      className="view-document-button"
                      onClick={() =>
                        openDocument(document)
                      }
                    >
                      View
                    </button>

                    <button
                      className="delete-document-button"
                      onClick={() =>
                        deleteDocument(document.id)
                      }
                      aria-label={`Delete ${document.filename}`}
                      title="Delete document"
                    >
                      ×
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {activeView === "assistant" && (
          <section className="assistant-view">
            <div className="assistant-heading">
              <p className="eyebrow">
                YOUR AI WORKSPACE
              </p>

              <h1>SYRA AI Assistant</h1>

              <p>{INITIAL_GREETING}</p>

              {result?.extracted_text && (
                <p className="selected-file">
                  Document connected: {result.filename}
                </p>
              )}
            </div>

            <div className="chat-panel">
              <div
                className="chat-messages"
                ref={chatMessagesRef}
              >
                {chatMessages.map(
                  (message, index) => (
                    <div
                      className={`chat-message ${
                        message.role === "user"
                          ? "user-message"
                          : "assistant-message"
                      }`}
                      key={index}
                    >
                      <div className="message-content">
                        {message.role === "user" ? (
                          <>
                            <span>You</span>
                            <p>{message.content}</p>
                          </>
                        ) : (
                          <div className="markdown-content">
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm]}
                              components={{
                                h1: ({ children }) => (
                                  <p className="markdown-heading">
                                    {children}
                                  </p>
                                ),
                                h2: ({ children }) => (
                                  <p className="markdown-heading">
                                    {children}
                                  </p>
                                ),
                                h3: ({ children }) => (
                                  <p className="markdown-heading">
                                    {children}
                                  </p>
                                ),
                                h4: ({ children }) => (
                                  <p className="markdown-heading">
                                    {children}
                                  </p>
                                ),
                              }}
                            >
                              {message.content}
                            </ReactMarkdown>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                )}

                {chatLoading && (
                  <div className="chat-message assistant-message">
                    <div className="message-content">
                      <p className="typing-indicator">
                        Thinking...
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {chatError && (
                <p className="error-message chat-error">
                  {chatError}
                </p>
              )}

              <form
                className="chat-form"
                onSubmit={handleSendMessage}
              >
                <textarea
                  ref={chatInputRef}
                  value={chatInput}
                  onChange={handleChatInputChange}
                  onKeyDown={handleChatKeyDown}
                  placeholder="Message SYRA..."
                  rows={1}
                  disabled={chatLoading}
                />

                <button
                  type="submit"
                  className="chat-send-button"
                  disabled={
                    chatLoading ||
                    !chatInput.trim()
                  }
                  aria-label="Send message"
                >
                  {chatLoading ? "..." : "↑"}
                </button>
              </form>
            </div>
          </section>
        )}

        <footer className="footer">
          <span>SYRA DOCUMENTS</span>
          <span>
            INTELLIGENCE, SIMPLIFIED.
          </span>
        </footer>
      </main>
    </div>
  );
}

export default App;