import { useState, useEffect, useRef } from "react";

export function useSpeech() {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState(null);

  const recognitionRef = useRef(null);
  const utteranceRef = useRef(null);

  // Map language shortcodes to Speech locales
  const getLocale = (lang) => {
    switch (lang) {
      case "te": return "te-IN";
      case "hi": return "hi-IN";
      case "es": return "es-ES";
      case "en":
      default:
        return "en-US";
    }
  };

  useEffect(() => {
    // Check Speech Recognition support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;
    } else {
      console.warn("Speech recognition is not supported in this browser. Please use Chrome/Safari.");
    }

    return () => {
      // Clean up speaking and listening on unmount
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      window.speechSynthesis.cancel();
    };
  }, []);

  const startListening = (lang = "en", onResultCallback) => {
    if (!recognitionRef.current) {
      setError("Speech recognition not supported in this browser");
      return;
    }

    // Cancel any current speaking so the microphone doesn't pick up computer output
    stopSpeaking();

    const recognition = recognitionRef.current;
    recognition.lang = getLocale(lang);
    setTranscript("");
    setError(null);

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const resultText = event.results[0][0].transcript;
      setTranscript(resultText);
      if (onResultCallback) {
        onResultCallback(resultText);
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setError(event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch (err) {
      console.error("Speech recognition start failed:", err);
      recognition.abort();
      setTimeout(() => recognition.start(), 200);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speak = (text, lang = "en", onEndCallback) => {
    // Cancel current speaking
    window.speechSynthesis.cancel();
    setIsSpeaking(false);

    if (!text || text.trim() === "") return;

    // Remove markdown symbols (asterisks, bullet points) to make speech output clean
    const cleanText = text
      .replace(/[*#_`~]/g, "")
      .replace(/•/g, "")
      .trim();

    const locale = getLocale(lang);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = locale;
    utteranceRef.current = utterance;

    // Pick voices matching language locale
    const voices = window.speechSynthesis.getVoices();
    let selectedVoice = voices.find(v => v.lang === locale);

    // Fallback: match by generic language prefix (e.g. "te" or "hi")
    if (!selectedVoice) {
      const prefix = locale.split("-")[0];
      selectedVoice = voices.find(v => v.lang.startsWith(prefix));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    // Settings for natural pacing
    utterance.rate = lang === "en" ? 1.0 : 0.95; 
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      if (onEndCallback) onEndCallback();
    };

    utterance.onerror = (e) => {
      console.error("Speech synthesis error:", e);
      setIsSpeaking(false);
      if (onEndCallback) onEndCallback();
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return {
    isListening,
    isSpeaking,
    transcript,
    error,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    hasSupport: !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  };
}
