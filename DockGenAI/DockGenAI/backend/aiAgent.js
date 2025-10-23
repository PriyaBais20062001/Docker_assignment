
// // import OpenAI from "openai";
// // import fs from "fs";
// // import path from "path";
// // import { exec } from "child_process";
// // import simpleGit from "simple-git";
// // import os from "os";
// // import 'dotenv/config';

// // const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// // export async function generateDockerfile(repoUrl) {
// //   const tempDir = path.join(os.tmpdir(), "dockgen_repo");
// //   if (fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });

// //   const git = simpleGit();
// //   await git.clone(repoUrl, tempDir, { "--depth": 1 });
// //   const repoName = path.basename(repoUrl, ".git");

// //   const prompt = `
// // Generate a complete Dockerfile for the JS repo: ${repoName}.
// // Detect frontend (React/Next.js/Vue/Angular) or backend (Node.js/Express).
// // Return ONLY the Dockerfile content.
// // `;

// //   const response = await client.chat.completions.create({
// //     model: "gpt-4o-mini",
// //     messages: [{ role: "user", content: prompt }],
// //   });

// //   const dockerfileContent = response.choices[0].message.content.trim();
// //   fs.writeFileSync(path.join(tempDir, "Dockerfile"), dockerfileContent);

// //   console.log("✅ Dockerfile saved at:", tempDir);

// //   exec(`docker build -t dockgen-image "${tempDir}"`, (err, stdout, stderr) => {
// //     if (err) console.error("❌ Docker build failed:", err);
// //     else console.log("✅ Docker build output:", stdout);
// //     if (stderr) console.error(stderr);
// //   });

// //   return dockerfileContent;
// // }


// // aiAgent.js
// import OpenAI from "openai";
// import fs from "fs";
// import path from "path";
// import { exec } from "child_process";
// import simpleGit from "simple-git";
// import os from "os";
// import 'dotenv/config';

// const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// export async function generateDockerfile(repoUrl, token) {
//   const tempDir = path.join(os.tmpdir(), "dockgen_repo");

//   // Remove previous cloned repo if exists
//   if (fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });

//   const git = simpleGit();

//   // Handle GitHub token for private repos
//   const repoUrlWithToken = token
//     ? repoUrl.replace("https://", `https://${token}@`)
//     : repoUrl;

//   console.log(`🔄 Cloning repository: ${repoUrl} ...`);
//   await git.clone(repoUrlWithToken, tempDir, { "--depth": 1 });

//   const repoName = path.basename(repoUrl, ".git");

//   const prompt = `
// You are an AI DevOps engineer.
// Generate a complete Dockerfile for the JS repository: ${repoName}.
// Detect frontend (React/Next.js/Vue/Angular) or backend (Node.js/Express).
// Ensure the Dockerfile works with:
//   docker build -t myapp .
//   docker run -p 3000:3000 myapp
// Return ONLY the Dockerfile content.
// `;

//   console.log("🤖 Generating Dockerfile using OpenAI...");

//   const response = await client.chat.completions.create({
//     model: "gpt-4o-mini",
//     messages: [{ role: "user", content: prompt }],
//   });

//   const dockerfileContent = response.choices[0].message.content.trim();

//   // Save Dockerfile
//   fs.writeFileSync(path.join(tempDir, "Dockerfile"), dockerfileContent);
//   console.log("✅ Dockerfile saved at:", tempDir);

//   // Build Docker image
//   console.log("🏗️ Building Docker image...");
//   exec(`docker build -t dockgen-image "${tempDir}"`, (err, stdout, stderr) => {
//     if (err) console.error("❌ Docker build failed:", err);
//     else console.log("✅ Docker build output:", stdout);
//     if (stderr) console.error(stderr);
//   });

//   return dockerfileContent;
// }


// aiAgent.js
import OpenAI from "openai";
import fs from "fs";
import path from "path";
import { exec } from "child_process";
import simpleGit from "simple-git";
import os from "os";
import 'dotenv/config';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateDockerfile(repoUrl, token) {
  const tempDir = path.join(os.tmpdir(), "dockgen_repo");

  // Remove previous cloned repo if exists
  if (fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });

  const git = simpleGit();

  // Handle GitHub token for private repos
  const repoUrlWithToken = token
    ? repoUrl.replace("https://", `https://${token}@`)
    : repoUrl;

  console.log(`🔄 Cloning repository: ${repoUrlWithToken} ...`);
  await git.clone(repoUrlWithToken, tempDir, { "--depth": 1 });

  const repoName = path.basename(repoUrl, ".git");

  const prompt = `
You are an AI DevOps engineer.
Generate a complete Dockerfile for the JS repository: ${repoName}.
Detect frontend (React/Next.js/Vue/Angular) or backend (Node.js/Express).
Ensure the Dockerfile works with:
  docker build -t myapp .
  docker run -p 3000:3000 myapp
Return ONLY the Dockerfile content.
`;

  console.log("🤖 Generating Dockerfile using OpenAI...");

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const dockerfileContent = response.choices[0].message.content.trim();

  // Save Dockerfile locally
  fs.writeFileSync(path.join(tempDir, "Dockerfile"), dockerfileContent);
  console.log("✅ Dockerfile saved at:", tempDir);

  // Optionally build Docker image
  console.log("🏗️ Building Docker image...");
  exec(`docker build -t dockgen-image "${tempDir}"`, (err, stdout, stderr) => {
    if (err) console.error("❌ Docker build failed:", err);
    else console.log("✅ Docker build output:", stdout);
    if (stderr) console.error(stderr);
  });

  return dockerfileContent;
}
