import { useRef, useState } from "react";
import { useChat } from "../hooks/useChat";

export const UI = ({ hidden, ...props }) => {
  const input = useRef();
  const { chat, loading, cameraZoomed, setCameraZoomed, message } = useChat();
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);

  // Initialize Web Speech API's SpeechRecognition
  const initSpeechRecognition = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Sorry, your browser doesn't support speech recognition.");
      return;
    }

    const SpeechRecognition = window.webkitSpeechRecognition;
    const recognizer = new SpeechRecognition();
    recognizer.lang = "en-US";
    recognizer.continuous = false;
    recognizer.interimResults = false;

    recognizer.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      sendMessage(transcript);
    };

    recognizer.onerror = (error) => {
      console.error("Speech recognition error:", error);
    };

    setRecognition(recognizer);
  };

  const startVoiceInput = () => {
    if (!recognition) {
      initSpeechRecognition();
    }

    if (recognition) {
      recognition.start();
      setIsRecording(true);
      recognition.onend = () => setIsRecording(false);
    }
  };

  const sendMessage = (text) => {
    if (!loading && !message) {
      chat(text);
      input.current.value = "";
    }
  };

  if (hidden) {
    return null;
  }

  return (
    <>
      <div className="fixed top-0 left-0 right-0 bottom-0 z-10 flex justify-between p-4 flex-col pointer-events-none">
        <div className="self-start backdrop-blur-md bg-white bg-opacity-50 p-4 rounded-lg">
          <h1 className="font-black text-xl">VIRTUAL HOST</h1>
          <p>Co-Host for AIKYAM</p>
        </div>
        <div className="w-full flex flex-col items-end justify-center gap-4">
          {/* Camera Zoom Button */}
          <button
            onClick={() => setCameraZoomed(!cameraZoomed)}
            className="pointer-events-auto bg-orange-500 hover:bg-pink-600 text-white p-4 rounded-md"
          >
            {/* SVG Icon for Camera Zoom Toggle */}
          </button>
          {/* Green Screen Toggle Button */}
          <button
            onClick={() => {
              const body = document.querySelector("body");
              body.classList.toggle("greenScreen");
            }}
            className="pointer-events-auto bg-orange-500 hover:bg-pink-600 text-white p-4 rounded-md"
          >
            {/* SVG Icon for Green Screen Toggle */}
          </button>
        </div>
        <div className="flex items-center gap-2 pointer-events-auto max-w-screen-sm w-full mx-auto">
          {/* Text Input */}
          <input
            className="w-full placeholder:text-orange-800 placeholder:italic p-4 rounded-md bg-opacity-10 bg-white backdrop-blur-md ref:text-orange-800"
            placeholder="Type a message..."
            ref={input}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage(input.current.value);
              }
            }}
          />
          {/* Send Text Button */}
          <button
            disabled={loading || message}
            onClick={() => sendMessage(input.current.value)}
            className={`bg-pink-500 text-white p-4 bg-opacity-10 px-10 font-semibold uppercase rounded-md ${
              loading || message ? "cursor-not-allowed opacity-10" : ""
            }`}
          >
            Send
          </button>
          {/* Voice Input Button
          <button
            onClick={startVoiceInput}
            disabled={loading || message || isRecording}
            className={`bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-md ${
              isRecording ? "cursor-not-allowed opacity-30" : ""
            }`}
          >
            {isRecording ? "Recording..." : "🎤 Voice"}
          </button> */}
        </div>
      </div>
    </>
  );
};