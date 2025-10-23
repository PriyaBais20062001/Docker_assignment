"use client";
import { useState } from "react";
import axios from "axios";

export default function DockGenForm() {
  const [repoUrl, setRepoUrl] = useState("");
  const [token, setToken] = useState("");
  const [dockerfile, setDockerfile] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/docker/generate", {
        repoUrl,
        token
      });
      setDockerfile(res.data.dockerfile);
    } catch (err) {
      alert("Error generating Dockerfile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-lg">
      <input
        type="text"
        placeholder="GitHub Repository URL"
        value={repoUrl}
        onChange={(e) => setRepoUrl(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      />
      <input
        type="password"
        placeholder="GitHub Personal Access Token"
        value={token}
        onChange={(e) => setToken(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      />
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Generating..." : "Generate & Build Image"}
      </button>

      {dockerfile && (
        <pre className="bg-gray-900 text-green-400 p-3 mt-4 rounded">
          {dockerfile}
        </pre>
      )}
    </div>
  );
}
