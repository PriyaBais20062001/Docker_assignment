
import { Dockerfile } from "./models/DockerfileModel.js";

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateDockerfile } from "./aiAgent.js"; // ESM import, include .js
import { connectDB } from "./db.js";



dotenv.config();
connectDB(); // Connect to MongoDB

const app = express();
app.use(cors());
app.use(express.json());









// POST: Generate Dockerfile
app.post("/api/docker/generate", async (req, res) => {
  const { repoUrl, token } = req.body;
  try {
    const dockerfile = await generateDockerfile(repoUrl, token);

    // Save to DB
    const saved = new Dockerfile({ repoUrl, dockerfileContent: dockerfile });
    await saved.save();

    res.json({ dockerfile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate Dockerfile" });
  }
});

// GET: Fetch last 10 generated Dockerfiles (history)
app.get("/api/docker/history", async (req, res) => {
  try {
    const history = await Dockerfile.find().sort({ createdAt: -1 }).limit(10);
    res.json(history);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
