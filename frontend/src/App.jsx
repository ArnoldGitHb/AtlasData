import { useState } from "react";
import axios from "axios";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔥 IMPORTANT: replace with YOUR backend URL (port 8000 from Codespaces)
  const BACKEND_URL = "https://opulent-computing-machine-g4g6vj4pgrv2w54j-8000.app.github.dev/upload";

  const handleUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await axios.post(BACKEND_URL, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Upload failed — check backend or URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>AtlasData 🚀</h1>

      <p>Upload an Excel file to analyze and preview data.</p>

      <input type="file" onChange={handleUpload} />

      {loading && <p style={{ color: "blue" }}>Processing...</p>}

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h2>📊 Columns</h2>
          <ul>
            {result.columns.map((col, i) => (
              <li key={i}>{col}</li>
            ))}
          </ul>

          <h2>🧠 Detected Types</h2>
          <ul>
            {Object.entries(result.detected_types).map(([col, type]) => (
              <li key={col}>
                <strong>{col}</strong> → {type}
              </li>
            ))}
          </ul>

          <h2>⚡ Preview</h2>
          <pre
            style={{
              background: "#f4f4f4",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            {JSON.stringify(result.preview, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;
