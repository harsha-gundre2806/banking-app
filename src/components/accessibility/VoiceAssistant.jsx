import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState("");

  const toggleListening = () => {
    setIsListening(!isListening);
    // Logic for Web Speech API would go here
    if (!isListening) {
      setFeedback("Listening for commands like 'Check Balance'...");
    } else {
      setFeedback("");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3">
      {/* Aria-live region for status messages (WCAG 4.1.3) */}
      <div 
        role="status" 
        aria-live="polite" 
        className="bg-blue-900 text-white p-3 rounded-lg shadow-xl text-sm max-w-xs transition-opacity"
        style={{ opacity: feedback ? 1 : 0 }}
      >
        {feedback}
      </div>

      <button
        onClick={toggleListening}
        className={`p-5 rounded-full shadow-2xl transition-all focus:ring-4 focus:ring-yellow-400 
          ${isListening ? 'bg-red-600 animate-pulse' : 'bg-blue-700 hover:bg-blue-800'}`}
        aria-label={isListening ? "Stop Voice Assistant" : "Start Voice Assistant"}
      >
        {isListening ? (
          <MicOff size={32} className="text-white" aria-hidden="true" />
        ) : (
          <Mic size={32} className="text-white" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}