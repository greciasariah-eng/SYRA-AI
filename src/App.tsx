import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import logo from "./assets/logo-new.png";
import "./App.css";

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
}

interface SavedDocument extends DocumentResult {
  id: string;
  analyzedAt: string;
}

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DocumentResult | null>(null);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState<"overview" | "documents">("overview");

  const [documents, setDocuments] = useState<SavedDocument[]>(() => {
    try {
      const saved = localStorage.getItem("syra-documents");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem("syra-documents", JSON.stringify(documents));
  }, [documents]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file && file.type === "application/pdf") {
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
      const response = await fetch("http://127.0.0.1:8000/upload-pdf", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.detail || "Unable to process the document."
        );
      }

      const data: DocumentResult = await response.json();

      setResult(data);

      const savedDocument: SavedDocument = {
        ...data,
        id: crypto.randomUUID(),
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

  function openDocument(document: SavedDocument) {
    setResult(document);
    setSelectedFile(null);
    setActiveView("overview");
    setError("");
  }

  function deleteDocument(id: string) {
    setDocuments((previousDocuments) =>
      previousDocuments.filter((document) => document.id !== id)
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <img src={logo} alt="SYRA" className="brand-logo" />
          <span>SYRA</span>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <button
            className={`nav-item ${activeView === "overview" ? "active" : ""}`}
            onClick={() => setActiveView("overview")}
          >
            ◈ <span>Overview</span>
          </button>

          <button
            className={`nav-item ${activeView === "documents" ? "active" : ""}`}
            onClick={() => setActiveView("documents")}
          >
            ▤ <span>My documents</span>
          </button>

          <button className="nav-item" disabled title="Coming soon">
            ✧ <span>AI Assistant</span>
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="profile-avatar">S</div>
            <div>
              <strong>Personal workspace</strong>
              <small>Free plan</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span className="breadcrumb">
            Workspace / {activeView === "overview" ? "Overview" : "My documents"}
          </span>

          <div className="status">
            <span className="status-dot"></span>
            All systems operational
          </div>
        </header>

        {activeView === "overview" && (
          <>
            <section className="welcome">
              <p className="eyebrow">YOUR DOCUMENTS, UNDERSTOOD.</p>

              <h1>
                Make sense of
                <br />
                your documents.
              </h1>

              <p className="welcome-description">
                Upload a document and let SYRA help you
                understand what's inside.
              </p>
            </section>

            <section className="upload-section">
              <div className="upload-card">
                <div className="upload-icon">↑</div>

                <h2>Upload a document</h2>

                <p>Choose a PDF to get started with SYRA.</p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleFileChange}
                  hidden
                />

                <button
                  className="upload-button"
                  onClick={() => fileInputRef.current?.click()}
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
                      {loading ? "Processing document..." : "Analyze document"}
                    </button>
                  </>
                )}

                {loading && (
                  <p className="processing-message">
                    SYRA is reading and analyzing your document. Please wait...
                  </p>
                )}

                {error && <p className="error-message">{error}</p>}

                <span className="file-note">PDF files only</span>
              </div>
            </section>

            {result && (
              <section className="results-section">
                <div className="results-heading">
                  <div>
                    <p className="eyebrow">AI DOCUMENT ANALYSIS</p>
                    <h2>Document overview</h2>
                  </div>
                  <span className="success-label">✓ Analysis complete</span>
                </div>

                <div className="document-info">
                  <div className="info-card">
                    <span>DOCUMENT TYPE</span>
                    <strong>{result.analysis.document_type}</strong>
                  </div>

                  <div className="info-card">
                    <span>ORIGINAL LANGUAGE</span>
                    <strong>{result.analysis.original_language}</strong>
                  </div>

                  <div className="info-card">
                    <span>TOTAL PAGES</span>
                    <strong>{result.total_pages}</strong>
                  </div>
                </div>

                <div className="file-summary">
                  <span>PROCESSED FILE</span>
                  <strong>▤ {result.filename}</strong>
                </div>

                <div className="summary-grid">
                  <article className="summary-card">
                    <div className="summary-title">
                      <span>EN</span>
                      <h3>English summary</h3>
                    </div>
                    <p>{result.analysis.summary_en}</p>
                  </article>

                  <article className="summary-card">
                    <div className="summary-title">
                      <span>ES</span>
                      <h3>Resumen en español</h3>
                    </div>
                    <p>{result.analysis.summary_es}</p>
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
                <p className="eyebrow">YOUR WORKSPACE</p>
                <h2>My documents</h2>
              </div>
              <span className="success-label">
                {documents.length} {documents.length === 1 ? "document" : "documents"}
              </span>
            </div>

            {documents.length === 0 ? (
              <div className="empty-documents">
                <div className="upload-icon">▤</div>
                <h3>No documents yet</h3>
                <p>
                  Your analyzed documents will appear here.
                  Upload your first PDF to get started.
                </p>
                <button
                  className="upload-button"
                  onClick={() => setActiveView("overview")}
                >
                  Upload a document <span>↗</span>
                </button>
              </div>
            ) : (
              <div className="document-list">
                {documents.map((document) => (
                  <article className="document-row" key={document.id}>
                    <div className="document-icon">PDF</div>

                    <div className="document-details">
                      <strong>{document.filename}</strong>
                      <span>
                        {document.analysis.document_type} · {document.total_pages} pages
                      </span>
                      <small>
                        {new Date(document.analyzedAt).toLocaleString()}
                      </small>
                    </div>

                    <button
                      className="view-document-button"
                      onClick={() => openDocument(document)}
                    >
                      View
                    </button>

                    <button
                      className="delete-document-button"
                      onClick={() => deleteDocument(document.id)}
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

        <footer className="footer">
          <span>SYRA DOCUMENTS</span>
          <span>INTELLIGENCE, SIMPLIFIED.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;