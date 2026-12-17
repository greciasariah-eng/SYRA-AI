
import { useRef, useState } from "react";
import "./App.css";

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
    } else {
      setSelectedFile(null);
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <img
            src="/src/assets/logo-new.png"
            alt="SYRA"
            className="brand-logo"
          />
          <span>SYRA</span>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">WORKSPACE</p>

          <button className="nav-item active">
            ◈ <span>Overview</span>
          </button>

          <button className="nav-item">
            ▤ <span>My documents</span>
          </button>

          <button className="nav-item">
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
          <span className="breadcrumb">Workspace / Overview</span>

          <div className="status">
            <span className="status-dot"></span>
            All systems operational
          </div>
        </header>

        <section className="welcome">
          <p className="eyebrow">YOUR DOCUMENTS, UNDERSTOOD.</p>

          <h1>
            Make sense of
            <br />
            your documents.
          </h1>

          <p className="welcome-description">
            Upload a document and let SYRA help you understand
            what's inside.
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
              <p className="selected-file">
                Selected: {selectedFile.name}
              </p>
            )}

            <span className="file-note">PDF files only</span>
          </div>
        </section>

        <footer className="footer">
          <span>SYRA DOCUMENTS</span>
          <span>INTELLIGENCE, SIMPLIFIED.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
