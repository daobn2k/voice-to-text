import { useState, useEffect } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

function App() {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(transcript);
  }, [transcript]);

  if (!browserSupportsSpeechRecognition) {
    return <p>Trình duyệt không hỗ trợ Speech Recognition</p>;
  }

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>🎙️ Voice to Text (React + Vite + TS)</h2>

      <div style={{ marginBottom: 10 }}>
        <button
          onClick={() =>
            SpeechRecognition.startListening({
              continuous: true,
              language: "vi-VN",
            })
          }
        >
          Start
        </button>
        <button
          onClick={SpeechRecognition.stopListening}
          style={{ marginLeft: 8 }}
        >
          Stop
        </button>
        <button onClick={resetTranscript} style={{ marginLeft: 8 }}>
          Reset
        </button>
      </div>

      <p>Micro: {listening ? "Đang nghe..." : "Đang tắt"}</p>

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)} // cho phép edit thủ công
        style={{ width: "100%", padding: "8px", fontSize: "16px" }}
      />
    </div>
  );
}

export default App;
