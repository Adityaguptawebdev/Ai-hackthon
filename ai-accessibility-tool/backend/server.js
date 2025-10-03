// server.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const dotenv = require("dotenv");
const fs = require("fs");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
const PORT = 5000;

// Validate required env vars
if (!process.env.GEMINI_API_KEY) {
  console.warn("Warning: GEMINI_API_KEY is not set. /api/ask and /api/upload-image will fail until it's provided in a .env file.");
}

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Ensure uploads directory exists and configure multer to use project uploads dir
const uploadsDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
const upload = multer({ dest: uploadsDir });

// Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Test route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Backend working fine! 🚀" });
});


// ✅ 1. Normal AI text response
app.post("/api/ask", async (req, res) => {
  try {
    const { prompt } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);

    res.json({ response: result.response.text() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gemini request failed" });
  }
});


// ✅ 2. Upload Audio (Speech-to-Text in next step)
app.post("/api/upload-audio", upload.single("audio"), async (req, res) => {
  try {
    console.log("Uploaded audio:", req.file);

    // TODO: Gemini currently does not do STT (speech-to-text) directly.
    // Here, you can connect Google Cloud Speech-to-Text API.
    res.json({ message: "Audio received! (STT integration pending)", file: req.file });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Audio processing failed" });
  }
});


// ✅ 3. Upload Image (Gemini image captioning)
app.post("/api/upload-image", upload.single("image"), async (req, res) => {
  try {
    console.log("Uploaded image:", req.file);

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Convert image to Base64
    const imageBase64 = fs.readFileSync(req.file.path, { encoding: "base64" });

    const result = await model.generateContent([
      "Describe this image for a visually impaired person in detail:",
      {
        inlineData: {
          mimeType: req.file.mimetype,
          data: imageBase64,
        },
      },
    ]);

    res.json({
      filename: req.file.originalname,
      description: result.response.text(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Image processing failed" });
  }
});


app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
