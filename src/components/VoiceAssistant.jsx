import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, X, Globe, MessageSquare, Volume2, Sparkles } from "lucide-react";
import { translations } from "../data/translations";
import { getAIResponse } from "../utils/aiEngine";

export function VoiceAssistant({
  currentLang,
  setCurrentLang,
  setCurrentTab,
  speech
}) {
  const canvasRef = useRef(null);
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [aiSpeechOutput, setAiSpeechOutput] = useState("");
  const [avatarState, setAvatarState] = useState("idle");

  const t = translations[currentLang];

  // 1. Audio Waveform Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = 150;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let phase = 0;

    const drawWave = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      // Determine wave parameters based on state
      let lines = 3;
      let amplitude = 6;
      let speed = 0.05;
      let frequency = 0.015;

      if (speech.isListening) {
        amplitude = 35;
        speed = 0.18;
        frequency = 0.035;
      } else if (avatarState === "thinking") {
        amplitude = 15;
        speed = 0.25;
        frequency = 0.08;
      } else if (speech.isSpeaking) {
        amplitude = 25;
        speed = 0.12;
        frequency = 0.025;
      }

      // Draw multiple overlapping sine waves
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const waveOffset = i * (Math.PI / 3);
        const waveAmp = amplitude * (1 - i * 0.25);
        const waveFreq = frequency * (1 + i * 0.1);

        for (let x = 0; x < width; x++) {
          const y = centerY + Math.sin(x * waveFreq + phase + waveOffset) * waveAmp;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        // Palette gradients
        let strokeColor = "rgba(99, 102, 241, 0.4)"; // Indigo
        if (i === 1) strokeColor = "rgba(168, 85, 247, 0.5)"; // Violet
        if (i === 2) strokeColor = "rgba(6, 182, 212, 0.6)"; // Cyan

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = i === 2 ? 2.5 : 1.5;
        ctx.stroke();
      }

      phase += speed;
      animationFrameId = requestAnimationFrame(drawWave);
    };

    drawWave();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [speech.isListening, speech.isSpeaking, avatarState]);

  // Synchronise recognition with local view
  useEffect(() => {
    if (speech.isListening && speech.transcript) {
      setVoiceTranscript(speech.transcript);
    }
  }, [speech.isListening, speech.transcript]);

  // Process Speech Query when recognition is done
  const triggerVoiceQuery = async (transcribedText) => {
    if (!transcribedText.trim()) return;
    
    setAvatarState("thinking");
    setAiSpeechOutput("");
    
    try {
      const response = await getAIResponse(transcribedText, currentLang);
      
      setAiSpeechOutput(response);
      setAvatarState("speaking");
      
      // Speak the answer aloud
      speech.speak(response, currentLang, () => {
        setAvatarState("idle");
      });
    } catch (e) {
      console.error("Voice response failed:", e);
      setAvatarState("idle");
    }
  };

  const handleMicToggle = () => {
    if (speech.isListening) {
      speech.stopListening();
    } else {
      speech.stopSpeaking();
      setVoiceTranscript("");
      setAiSpeechOutput("");
      setAvatarState("idle");
      
      speech.startListening(currentLang, (result) => {
        triggerVoiceQuery(result);
      });
    }
  };

  const handleLangToggle = () => {
    // Cycles language: en -> te -> hi -> es -> en
    const langs = ["en", "te", "hi", "es"];
    const nextIdx = (langs.indexOf(currentLang) + 1) % langs.length;
    
    speech.stopSpeaking();
    speech.stopListening();
    setCurrentLang(langs[nextIdx]);
    
    setVoiceTranscript("");
    setAiSpeechOutput("");
    setAvatarState("idle");
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#04040a]/95 backdrop-blur-2xl p-6 text-slate-100 animate-fadeIn">
      
      {/* Top Controls */}
      <div className="w-full max-w-4xl flex items-center justify-between mt-4">
        
        {/* Language Indicator */}
        <button
          onClick={handleLangToggle}
          className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-semibold shadow-md active:scale-95 transition-all"
        >
          <Globe size={14} className="text-election-accent" />
          <span>{t.activeLanguage}</span>
        </button>

        {/* Floating animated icon badge */}
        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800 text-xs font-semibold text-slate-400">
          <Sparkles size={12} className="text-election-gold" />
          <span>Voice Translation Active</span>
        </div>

        {/* Exit Button */}
        <button
          onClick={() => {
            speech.stopListening();
            speech.stopSpeaking();
            setCurrentTab("dashboard");
          }}
          className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 shadow-md active:scale-95 transition-all"
          title={t.exitVoice}
        >
          <X size={18} />
        </button>

      </div>

      {/* Middle: Visualization Orb & Status */}
      <div className="flex-1 w-full max-w-lg flex flex-col items-center justify-center gap-8 my-8">
        
        {/* Speech Visualizer Stage */}
        <div className="relative flex items-center justify-center">
          
          {/* Outer glowing layers */}
          <div className={`absolute w-36 h-36 rounded-full bg-election-primary/10 blur-xl transition-all duration-700 ${
            speech.isListening ? "scale-150 opacity-100 bg-red-500/10" :
            speech.isSpeaking ? "scale-130 opacity-80 bg-election-accent/10" : "scale-100 opacity-30"
          }`} />

          {/* Core Mic Ring */}
          <button
            onClick={handleMicToggle}
            className={`relative z-10 w-28 h-28 rounded-full flex items-center justify-center border shadow-2xl transition-all duration-300 active:scale-95 ${
              speech.isListening
                ? "bg-red-500 text-white border-red-400 shadow-red-500/30 pulse-glow-violet scale-105"
                : speech.isSpeaking
                ? "bg-election-accent text-white border-cyan-400 shadow-cyan-500/20"
                : "bg-gradient-to-tr from-election-primary to-election-secondary text-white border-white/10 shadow-indigo-500/10 hover:shadow-indigo-500/30"
            }`}
          >
            {speech.isListening ? <MicOff size={36} /> : <Mic size={36} />}
          </button>

        </div>

        {/* Audio Waveform Canvas */}
        <div className="w-full flex flex-col items-center gap-2">
          <div className="w-full h-[150px] relative">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>
          
          {/* Status Headline */}
          <h2 className="text-xl font-extrabold tracking-wide bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            {speech.isListening ? t.listening : avatarState === "thinking" ? t.thinking : speech.isSpeaking ? t.speaking : t.speakInstruction}
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            {currentLang === "te" ? "తెలుగు గుర్తించబడింది" : currentLang === "hi" ? "हिंदी पहचानी गई" : currentLang === "es" ? "Español detectado" : "English Detected"}
          </p>
        </div>

      </div>

      {/* Bottom Subtitles Box */}
      <div className="w-full max-w-2xl glass-panel p-6 rounded-3xl border border-slate-800/80 shadow-2xl mb-8 flex flex-col gap-4">
        
        {/* User Transcript Subtitle */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Spoken Input</span>
          <p className={`text-sm ${voiceTranscript ? "text-slate-200 font-medium" : "text-slate-600 italic"}`}>
            {voiceTranscript || `"${t.askAnything}"`}
          </p>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-slate-900" />

        {/* Assistant Response Subtitle */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">AI Translation Response</span>
            {speech.isSpeaking && <Volume2 size={10} className="text-election-accent animate-bounce" />}
          </div>
          <p className={`text-sm leading-relaxed ${aiSpeechOutput ? "text-slate-300" : "text-slate-600 italic"}`}>
            {aiSpeechOutput || '"Answers will display and read aloud here..."'}
          </p>
        </div>

      </div>

    </div>
  );
}
