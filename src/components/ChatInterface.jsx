import { useState, useEffect, useRef } from "react";
import { Send, Mic, MicOff, Volume2, VolumeX, ArrowLeft, Bot, User, Sparkles } from "lucide-react";
import { translations } from "../data/translations";

export function ChatInterface({
  currentLang,
  setCurrentTab,
  messages,
  setMessages,
  isGenerating,
  setIsGenerating,
  handleQuerySubmit,
  speech
}) {
  const [inputText, setInputText] = useState("");
  const [autoTTS, setAutoTTS] = useState(false);
  const chatEndRef = useRef(null);
  
  const t = translations[currentLang];

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isGenerating]);

  // Sync transcription with input field
  useEffect(() => {
    if (speech.isListening && speech.transcript) {
      setInputText(speech.transcript);
    }
  }, [speech.isListening, speech.transcript]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim() || isGenerating) return;
    
    const query = inputText;
    setInputText("");
    speech.stopListening();
    handleQuerySubmit(query);
  };

  // Toggle mic for Speech Recognition
  const handleMicToggle = () => {
    if (speech.isListening) {
      speech.stopListening();
    } else {
      speech.startListening(currentLang, (transcribedText) => {
        // Automatically send if transcribed successfully
        if (transcribedText.trim()) {
          setInputText(transcribedText);
        }
      });
    }
  };

  // Click quick action helper
  const handleQuickAction = (actionText) => {
    if (isGenerating) return;
    handleQuerySubmit(actionText);
  };

  // Text formatter to handle markdown/bullet splits
  const formatMessageText = (text) => {
    return text.split("\n").map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("•") || trimmed.startsWith("-")) {
        return (
          <li key={idx} className="ml-4 list-disc mb-1 text-slate-300">
            {trimmed.substring(1).trim()}
          </li>
        );
      }
      if (trimmed.startsWith("*") && trimmed.endsWith("*")) {
        return (
          <p key={idx} className="font-semibold text-election-accent my-1">
            {trimmed.replace(/\*/g, "")}
          </p>
        );
      }
      return trimmed !== "" ? (
        <p key={idx} className="mb-2 leading-relaxed text-slate-200">
          {line}
        </p>
      ) : (
        <div key={idx} className="h-2" />
      );
    });
  };

  const quickActions = [
    { label: t.qaRegister, text: currentLang === "en" ? "How do I register to vote?" : currentLang === "te" ? "నేను ఓటరుగా ఎలా నమోదు చేసుకోవాలి?" : currentLang === "hi" ? "मैं वोट देने के लिए पंजीकरण कैसे करूँ?" : "¿Cómo me registro para votar?" },
    { label: t.qaDates, text: currentLang === "en" ? "What are the election dates and deadlines?" : currentLang === "te" ? "ఎన్నికల తేదీలు మరియు గడువులు ఏమిటి?" : currentLang === "hi" ? "चुनाव की तारीखें और समय सीमा क्या हैं?" : "¿Cuáles son las fechas y plazos electorales?" },
    { label: t.qaPolling, text: currentLang === "en" ? "How do I find my assigned polling station?" : currentLang === "te" ? "నాకు కేటాయించిన పోలింగ్ కేంద్రాన్ని ఎలా కనుగొనాలి?" : currentLang === "hi" ? "मुझे अपना मतदान केंद्र कैसे मिलेगा?" : "¿Cómo encuentro mi centro de votación designado?" },
    { label: t.qaFaqs, text: currentLang === "en" ? "What are the eligibility rules for voting?" : currentLang === "te" ? "ఓటు వేయడానికి అర్హత నిబంధనలు ఏమిటి?" : currentLang === "hi" ? "मतदान के लिए योग्यता नियम क्या हैं?" : "¿Cuáles son las reglas de elegibilidad para votar?" }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-6 h-[calc(100vh-80px)] max-h-[850px] relative z-10">
      
      {/* Left Chat Screen */}
      <div className="flex-1 flex flex-col glass-panel rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl relative">
        
        {/* Chat Header */}
        <div className="px-6 py-4 bg-slate-950/60 border-b border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-election-primary to-election-secondary flex items-center justify-center text-white border border-white/10 shadow-lg">
              <Bot size={20} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                {t.appName}
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              </h2>
              <p className="text-[10px] text-slate-400 font-medium">Multi-lingual AI Guidance</p>
            </div>
          </div>

          {/* Auto Read Back Switch */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoTTS(!autoTTS)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                autoTTS
                  ? "bg-election-primary/10 border-election-primary/30 text-election-primary"
                  : "bg-slate-900/40 border-slate-800 text-slate-500"
              }`}
            >
              {autoTTS ? <Volume2 size={13} className="animate-bounce" /> : <VolumeX size={13} />}
              <span className="hidden sm:inline">Auto Speech</span>
            </button>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth no-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 max-w-[85%] ${
                msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              }`}
            >
              {/* Profile Bubble */}
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center border text-xs shrink-0 ${
                msg.sender === "user" 
                  ? "bg-election-secondary/20 border-election-secondary/30 text-election-secondary"
                  : "bg-slate-900 border-slate-800 text-slate-400"
              }`}>
                {msg.sender === "user" ? <User size={14} /> : <Bot size={14} />}
              </div>

              {/* Message Box */}
              <div className="relative group">
                <div className={`px-4.5 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-gradient-to-br from-election-primary/90 to-election-secondary/90 text-white shadow-lg border border-white/5 rounded-tr-none"
                    : "glass-card rounded-tl-none"
                }`}>
                  {msg.sender === "user" ? (
                    <p className="text-slate-100 font-medium">{msg.text}</p>
                  ) : (
                    <div>{formatMessageText(msg.text)}</div>
                  )}
                </div>

                {/* Read aloud button for assistant replies */}
                {msg.sender === "bot" && (
                  <button
                    onClick={() => {
                      if (speech.isSpeaking) {
                        speech.stopSpeaking();
                      } else {
                        speech.speak(msg.text, currentLang);
                      }
                    }}
                    className={`absolute -right-8 top-2 p-1.5 rounded-lg bg-slate-900 border border-slate-800/80 opacity-0 group-hover:opacity-100 hover:text-white transition-all ${
                      speech.isSpeaking ? "text-election-accent" : "text-slate-500"
                    }`}
                    title="Speak Message"
                  >
                    {speech.isSpeaking ? <VolumeX size={12} /> : <Volume2 size={12} />}
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Typing Loading Indicator */}
          {isGenerating && (
            <div className="flex items-start gap-3 max-w-[80%] mr-auto animate-pulse">
              <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center shrink-0">
                <Bot size={14} />
              </div>
              <div className="glass-card px-4.5 py-3.5 rounded-2xl rounded-tl-none flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-election-primary animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-election-secondary animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-election-accent animate-bounce" />
                </div>
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">{t.typing}</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Bar Form */}
        <form onSubmit={handleSubmit} className="p-4 bg-slate-950/60 border-t border-slate-900">
          <div className="relative flex items-center">
            
            {/* Input field */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={speech.isListening ? t.listening : t.chatPlaceholder}
              disabled={isGenerating}
              className="w-full pl-4 pr-24 py-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 focus:border-election-primary/50 focus:outline-none text-sm text-slate-100 placeholder-slate-500 transition-colors backdrop-blur-sm disabled:opacity-70"
            />
            
            {/* Action buttons inside the input box */}
            <div className="absolute right-2 flex items-center gap-1.5">
              
              {/* Mic Icon */}
              <button
                type="button"
                onClick={handleMicToggle}
                className={`p-2 rounded-xl transition-all ${
                  speech.isListening
                    ? "bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                }`}
                title="Voice Input"
              >
                {speech.isListening ? <MicOff size={16} /> : <Mic size={16} />}
              </button>

              {/* Send Button */}
              <button
                type="submit"
                disabled={!inputText.trim() || isGenerating}
                className="p-2 rounded-xl bg-gradient-to-r from-election-primary to-election-secondary text-white shadow-md disabled:opacity-40 disabled:scale-100 hover:scale-105 active:scale-95 transition-all"
              >
                <Send size={16} />
              </button>

            </div>
          </div>
        </form>

      </div>

      {/* Right Side panel: Quick Actions */}
      <div className="w-full md:w-72 flex flex-col gap-4 shrink-0">
        <div className="glass-panel p-5 rounded-3xl border border-slate-800/80 shadow-xl flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800/80">
            <Sparkles size={16} className="text-election-gold" />
            <h3 className="text-sm font-bold text-slate-200">{t.quickActionsTitle}</h3>
          </div>
          
          <div className="flex flex-col gap-2.5">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickAction(action.text)}
                disabled={isGenerating}
                className="w-full text-left px-3 py-2.5 rounded-xl border border-slate-800 bg-slate-900/10 hover:bg-slate-900/60 hover:border-slate-700/50 hover:text-white text-slate-300 text-xs font-semibold transition-all leading-snug"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
