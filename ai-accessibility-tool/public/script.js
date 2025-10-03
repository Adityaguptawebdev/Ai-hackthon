// === Text-to-Speech using browser's SpeechSynthesis API ===
document.getElementById("speakBtn").addEventListener("click", () => {
  const text = document.getElementById("ttsInput").value;
  if (text.trim() === "") return;

  const utterance = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(utterance);
});

// === Speech-to-Text using browser's SpeechRecognition API ===
const recordBtn = document.getElementById("recordBtn");
const stopBtn = document.getElementById("stopBtn");
const transcriptEl = document.getElementById("transcript");

if ("webkitSpeechRecognition" in window) {
  const recognition = new webkitSpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;

  recordBtn.addEventListener("click", () => {
    recognition.start();
    transcriptEl.innerText = "Listening...";
    recordBtn.style.display = "none";
    stopBtn.style.display = "inline-block";
  });

  stopBtn.addEventListener("click", () => {
    recognition.stop();
    recordBtn.style.display = "inline-block";
    stopBtn.style.display = "none";
  });

  recognition.onresult = (event) => {
    let finalTranscript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      finalTranscript += event.results[i][0].transcript;
    }
    transcriptEl.innerText = finalTranscript;
  };
} else {
  transcriptEl.innerText = "Speech Recognition not supported in this browser.";
}

// === Text-to-Speech using browser's SpeechSynthesis API ===
document.getElementById("speakBtn").addEventListener("click", () => {
  const text = document.getElementById("ttsInput").value;
  if (text.trim() === "") return;

  const utterance = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(utterance);
});

// === Upload image to backend ===
document.getElementById("sendImage").addEventListener("click", async () => {
  const fileInput = document.getElementById("imageUpload");
  if (!fileInput.files.length) return alert("Please choose an image!");

  const formData = new FormData();
  formData.append("image", fileInput.files[0]);

  const res = await fetch("/api/upload-image", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  if (res.ok) {
    document.getElementById("imageResponse").innerText =
      "Uploaded: " + data.filename + "\n\nDescription: " + data.description;
  } else {
    document.getElementById("imageResponse").innerText =
      "Error: " + (data.error || "Failed to process image");
  }
});

