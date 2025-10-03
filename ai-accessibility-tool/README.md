# AI Accessibility Tool

A simple hackathon project that provides:
- Speech to Text (browser Web Speech API)
- Text to Speech (browser SpeechSynthesis)
- Image to Audio Description (uploads image → captions with Gemini)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in `ai-accessibility-tool/` with:
```bash
GEMINI_API_KEY=your_google_generative_ai_key
```

3. Run the server:
```bash
npm run dev
```

Then open `http://localhost:5000`.

## Notes
- STT upload route is stubbed; in-browser STT uses `webkitSpeechRecognition`.
- Images are stored under `ai-accessibility-tool/uploads/`.

