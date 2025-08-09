import { useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE;

export default function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setShortUrl("");
    try {
      const res = await axios.post(`${API_BASE}/api/shorten`, { longUrl });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      setError(err?.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '48px auto', padding: '24px 24px', backgroundColor: '#f9f9f9' }}>
      <h1 style={{ fontSize: 24, marginBottom: 24 }}>URL Shortener</h1>


      <form onSubmit={submit}>
        <input
          type="url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          placeholder="Enter a long URL to shorten"
          required
          style={{ width: '100%', padding: '8px 12px', fontSize: 16 }}
        />
        <button type="submit" style={{ marginTop: 12, padding: '10px 16px', fontSize: 16 }}>
          Shorten
        </button>
      </form>


      {shortUrl && (
        <div style={{ marginTop: 16 }}>
          <p>Short URL:</p>
          <a href={shortUrl} target="_blank">{shortUrl}</a>
        </div>
      )}
    </div>
  );
}
