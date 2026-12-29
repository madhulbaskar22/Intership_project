import { useEffect, useState } from "react";

const API_BASE = "http://localhost:5003";

export default function App() {
  const [singleFile, setSingleFile] = useState(null);
  const [singlePreview, setSinglePreview] = useState("");
  const [multiFiles, setMultiFiles] = useState([]);
  const [multiPreviews, setMultiPreviews] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchGallery() {
    try {
      const res = await fetch(`${API_BASE}/api/uploads`);
      const data = await res.json();
      setGallery(data.files || []);
    } catch {
      setStatus("Backend not reachable on http://localhost:5003. Start backend first.");
    }
  }

  useEffect(() => {
    fetchGallery();
  }, []);

  function onSingleChange(e) {
    const file = e.target.files?.[0] || null;
    setSingleFile(file);
    setSinglePreview(file ? URL.createObjectURL(file) : "");
  }

  function onMultiChange(e) {
    const files = Array.from(e.target.files || []);
    setMultiFiles(files);
    setMultiPreviews(files.map((f) => URL.createObjectURL(f)));
  }

  async function handleSingleUpload(e) {
    e.preventDefault();
    if (!singleFile) return;
    setLoading(true);
    setStatus("");
    try {
      const formData = new FormData();
      formData.append("image", singleFile);

      const res = await fetch(`${API_BASE}/api/uploads/single`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");

      setStatus(data.message || "Single image uploaded!");
      setSingleFile(null);
      setSinglePreview("");
      await fetchGallery();
    } catch (err) {
      setStatus(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleMultiUpload(e) {
    e.preventDefault();
    if (multiFiles.length === 0) return;
    setLoading(true);
    setStatus("");
    try {
      const formData = new FormData();
      multiFiles.forEach((file) => formData.append("images", file));

      const res = await fetch(`${API_BASE}/api/uploads/multiple`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");

      setStatus(data.message || "Multiple images uploaded!");
      setMultiFiles([]);
      setMultiPreviews([]);
      await fetchGallery();
    } catch (err) {
      setStatus(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(filename) {
    try {
      const res = await fetch(`${API_BASE}/api/uploads/${encodeURIComponent(filename)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Delete failed");
      setStatus(`Deleted ${filename}`);
      await fetchGallery();
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>ImageVault — Week 3 Assignment 2</h1>
        <p className="subtitle">Multer Single &amp; Multiple Image Upload with React Preview</p>

        <form onSubmit={handleSingleUpload} style={{ marginBottom: 20 }}>
          <h3>Single Image Upload</h3>
          <div className="row">
            <input type="file" accept="image/*" onChange={onSingleChange} />
            <button type="submit" disabled={!singleFile || loading}>
              Upload Single
            </button>
          </div>
          {singlePreview && (
            <div className="previews">
              <img src={singlePreview} alt="Single preview" />
            </div>
          )}
        </form>

        <form onSubmit={handleMultiUpload}>
          <h3>Multiple Image Upload (up to 10)</h3>
          <div className="row">
            <input type="file" accept="image/*" multiple onChange={onMultiChange} />
            <button type="submit" className="secondary" disabled={multiFiles.length === 0 || loading}>
              Upload Multiple ({multiFiles.length})
            </button>
          </div>
          {multiPreviews.length > 0 && (
            <div className="previews">
              {multiPreviews.map((src, idx) => (
                <img key={idx} src={src} alt={`Preview ${idx + 1}`} />
              ))}
            </div>
          )}
        </form>

        {status && <div className="status">{status}</div>}
      </div>

      <div className="card">
        <h2>Uploaded Gallery ({gallery.length})</h2>
        {gallery.length === 0 ? (
          <p className="subtitle">No images uploaded yet.</p>
        ) : (
          <div className="grid">
            {gallery.map((item) => (
              <div className="tile" key={item.filename}>
                <img src={item.url} alt={item.filename} />
                <div className="tile-body">
                  <div className="tile-name">{item.filename}</div>
                  <button className="danger" onClick={() => handleDelete(item.filename)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
