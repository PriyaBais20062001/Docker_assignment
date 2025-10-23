
import mongoose from "mongoose";

const dockerfileSchema = new mongoose.Schema({
  content: String,
  repoName: String,
});

export const Dockerfile = mongoose.model("Dockerfile", dockerfileSchema);
