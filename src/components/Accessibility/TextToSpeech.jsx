import { useState } from "react";

function TextToSpeech() {
  const [text, setText] = useState("");
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-speech not supported in this browser");
    }
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>🔊 Text-to-Speech</h2>
      <p>Navigate the app with audio assistance</p>

      <div style={{ marginTop: "20px" }}>
        <textarea
          placeholder="Enter text to read aloud..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "100%", padding: "10px", minHeight: "100px" }}
        />
      </div>

      <div style={{ marginTop: "15px" }}>
        <button
          onClick={speak}
          disabled={!text || speaking}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            marginRight: "10px",
            cursor: (!text || speaking) ? "not-allowed" : "pointer",
          }}
        >
          {speaking ? "Speaking..." : "Speak"}
        </button>

        <button
          onClick={stop}
          disabled={!speaking}
          style={{
            padding: "10px 20px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            cursor: !speaking ? "not-allowed" : "pointer",
          }}
        >
          Stop
        </button>
      </div>
    </div>
  );
}

export default TextToSpeech;
