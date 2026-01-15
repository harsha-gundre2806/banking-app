import { useState } from "react";
import { Mic, MicOff } from "lucide-react";

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");

  const supported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  const toggleListening = () => {
    if (!supported) {
      setMessage("Voice commands are not supported in this browser.");
      return;
    }

    if (!listening) {
      setMessage("Listening… Try saying “Check balance”.");
    } else {
      setMessage("Voice assistant stopped.");
    }

    setListening((v) => !v);
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3 z-50">
      {/* Screen reader announcements */}
      <div
        role="status"
        aria-live="polite"
        className={`bg-blue-900 text-white px-4 py-2 rounded-lg shadow-lg text-sm
          transition-opacity ${message ? "opacity-100" : "opacity-0"}`}
      >
        {message}
      </div>

      <button
        type="button"
        onClick={toggleListening}
        aria-label={listening ? "Stop voice assistant" : "Start voice assistant"}
        className={`p-5 rounded-full shadow-xl transition focus:outline-none
          focus-visible:ring-4 focus-visible:ring-yellow-400
          ${listening ? "bg-red-600 animate-pulse" : "bg-blue-700 hover:bg-blue-800"}`}
      >
        {listening ? (
          <MicOff size={32} className="text-white" aria-hidden="true" />
        ) : (
          <Mic size={32} className="text-white" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
