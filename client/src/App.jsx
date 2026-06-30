import { useState } from "react";
import "./App.css";

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} bytes`;

  const kilobytes = bytes / 1024;

  if (kilobytes < 1024) {
    return `${kilobytes.toFixed(2)} KB`;
  }

  return `${(kilobytes / 1024).toFixed(2)} MB`;
}

function App() {
  const [file, setFile] = useState(null);
  const [quality, setQuality] = useState("medium");
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  function selectFile(selectedFile) {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setFile(null);
      setMessage("Please select a PDF file.");
      return;
    }

    if (selectedFile.size > 50 * 1024 * 1024) {
      setFile(null);
      setMessage("The maximum file size is 50 MB.");
      return;
    }

    setFile(selectedFile);
    setMessage("");
  }

  function handleFileChange(event) {
    selectFile(event.target.files[0]);
  }

  function handleDrop(event) {
    event.preventDefault();
    selectFile(event.dataTransfer.files[0]);
  }

  async function handleUpload() {
    if (!file) {
      setMessage("Please select a PDF first.");
      return;
    }

    const formData = new FormData();

    formData.append("quality", quality);
    formData.append("pdf", file);

    try {
      setUploading(true);
      setMessage("Uploading PDF...");

      const response = await fetch(
        "http://localhost:5000/api/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage(
        `${result.file.name} uploaded successfully.`
      );
    } catch (error) {
      setMessage(error.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  function handleRemove() {
    setFile(null);
    setMessage("");
  }

  return (
    <main className="app">
      <section className="compressor-card">
        <header>
          <div className="pdf-icon">PDF</div>

          <h1>PDF Size Reducer</h1>

          <p>
            Upload a PDF and reduce its file size while keeping
            the document readable.
          </p>
        </header>

        <label
          className="drop-zone"
          htmlFor="pdf-upload"
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <span className="upload-icon">⇧</span>
          <strong>Choose a PDF file</strong>
          <span>or drag and drop it here</span>
          <small>Maximum file size: 50 MB</small>
        </label>

        <input
          id="pdf-upload"
          className="file-input"
          type="file"
          accept="application/pdf,.pdf"
          onChange={handleFileChange}
        />

        {file && (
          <section className="file-card">
            <div>
              <strong>{file.name}</strong>
              <span>{formatFileSize(file.size)}</span>
            </div>

            <button
              className="remove-button"
              onClick={handleRemove}
            >
              Remove
            </button>
          </section>
        )}

        <section className="quality-control">
          <label htmlFor="quality">Compression quality</label>

          <select
            id="quality"
            value={quality}
            onChange={(event) =>
              setQuality(event.target.value)
            }
          >
            <option value="low">
              Maximum compression
            </option>

            <option value="medium">
              Balanced
            </option>

            <option value="high">
              High quality
            </option>
          </select>
        </section>

        <button
          className="upload-button"
          onClick={handleUpload}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload PDF"}
        </button>

        <p className="message">{message}</p>
      </section>
    </main>
  );
}

export default App;