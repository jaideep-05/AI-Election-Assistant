import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./components/Dashboard";
import { ChatInterface } from "./components/ChatInterface";
import { VoiceAssistant } from "./components/VoiceAssistant";
import { EligibilityChecker } from "./components/EligibilityChecker";
import { RegistrationGuide } from "./components/RegistrationGuide";
import { TimelineView } from "./components/TimelineView";
import { FAQSection } from "./components/FAQSection";
import { AIAvatar } from "./components/AIAvatar";
import { SettingsModal } from "./components/SettingsModal";
import { ParticleBackground } from "./components/ParticleBackground";
import { useSpeech } from "./hooks/useSpeech";
import { translations } from "./data/translations";
import { getAIResponse } from "./utils/aiEngine";
import { Menu, X, Sparkles, MessageSquare, Mic, FileCheck, Calendar, BookOpen, HelpCircle } from "lucide-react";

export default function App() {
  const [currentLang, setCurrentLang] = useState("en");
  const [currentTab, setCurrentTab] = useState("dashboard"); // 'dashboard', 'chat', 'voice', 'guide', 'eligibility', 'timeline', 'faq'
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Quick action sidebar status
  const [showAvatarActions, setShowAvatarActions] = useState(false);

  // Initialize Speech synthesis/recognition hook
  const speech = useSpeech();

  // App notifications state
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: "Voter Registration Closes in 4 months (October 15, 2026). Ensure your status is active.",
      time: "2h ago",
      read: false
    },
    {
      id: 2,
      text: "Mail-in ballot requests open. Check details in the Timeline Section.",
      time: "1d ago",
      read: true
    }
  ]);

  // Messages log for AI Assistant Chat
  const [messages, setMessages] = useState([]);

  // Initialize/Reset Welcome Message on language change
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        text: translations[currentLang].chatWelcome,
        sender: "bot",
        timestamp: new Date().toLocaleTimeString(currentLang, { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  }, [currentLang]);

  // Dispatch alert to notifications list
  const addNotification = (text) => {
    const newAlert = {
      id: Date.now(),
      text,
      time: "Just now",
      read: false
    };
    setNotifications([newAlert, ...notifications]);
  };

  // Submit Text Query to local/Gemini AI
  const handleQuerySubmit = async (queryText) => {
    if (!queryText.trim()) return;

    // Append User Message
    const userMsg = {
      id: Date.now(),
      text: queryText,
      sender: "user",
      timestamp: new Date().toLocaleTimeString(currentLang, { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsGenerating(true);

    try {
      // Get Response
      const response = await getAIResponse(queryText, currentLang, messages);
      
      // Append AI Reply
      const botMsg = {
        id: Date.now() + 1,
        text: response,
        sender: "bot",
        timestamp: new Date().toLocaleTimeString(currentLang, { hour: "2-digit", minute: "2-digit" })
      };
      
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("AI Generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Determine Avatar state dynamically
  const getAvatarState = () => {
    if (speech.isListening) return "listening";
    if (isGenerating) return "thinking";
    if (speech.isSpeaking) return "speaking";
    return "idle";
  };

  return (
    <div className="relative min-h-screen text-slate-200 overflow-x-hidden pb-20 select-none">
      
      {/* 1. Animated background elements */}
      <ParticleBackground />

      {/* Floating Emojis */}
      <div className="absolute top-24 left-10 text-3xl opacity-20 animate-float pointer-events-none select-none">🗳️</div>
      <div className="absolute top-80 right-16 text-3xl opacity-25 animate-float pointer-events-none select-none" style={{ animationDelay: "2s" }}>📅</div>
      <div className="absolute bottom-40 left-12 text-3xl opacity-15 animate-float pointer-events-none select-none" style={{ animationDelay: "4s" }}>📍</div>
      <div className="absolute bottom-24 right-24 text-3xl opacity-20 animate-float pointer-events-none select-none" style={{ animationDelay: "1s" }}>📣</div>

      {/* 2. Top Sticky Navbar (Not rendered in voice mode) */}
      {currentTab !== "voice" && (
        <Navbar
          currentLang={currentLang}
          setCurrentLang={setCurrentLang}
          onOpenSettings={() => setIsSettingsOpen(true)}
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          notifications={notifications}
          setNotifications={setNotifications}
        />
      )}

      {/* 3. Main Route Switcher */}
      <main className="relative z-10 w-full">
        {currentTab === "dashboard" && (
          <Dashboard currentLang={currentLang} setCurrentTab={setCurrentTab} />
        )}

        {currentTab === "chat" && (
          <ChatInterface
            currentLang={currentLang}
            setCurrentTab={setCurrentTab}
            messages={messages}
            setMessages={setMessages}
            isGenerating={isGenerating}
            setIsGenerating={setIsGenerating}
            handleQuerySubmit={handleQuerySubmit}
            speech={speech}
          />
        )}

        {currentTab === "voice" && (
          <VoiceAssistant
            currentLang={currentLang}
            setCurrentLang={setCurrentLang}
            setCurrentTab={setCurrentTab}
            speech={speech}
          />
        )}

        {currentTab === "guide" && (
          <div className="animate-fadeIn">
            <RegistrationGuide currentLang={currentLang} />
          </div>
        )}

        {currentTab === "eligibility" && (
          <div className="animate-fadeIn">
            <EligibilityChecker currentLang={currentLang} setCurrentTab={setCurrentTab} />
          </div>
        )}

        {currentTab === "timeline" && (
          <div className="animate-fadeIn">
            <TimelineView currentLang={currentLang} onAddNotification={addNotification} />
          </div>
        )}

        {currentTab === "faq" && (
          <div className="animate-fadeIn">
            <FAQSection currentLang={currentLang} />
          </div>
        )}
      </main>

      {/* 4. Settings Configuration Panel */}
      <SettingsModal
        currentLang={currentLang}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* 5. Holographic 3D AI Avatar Overlay (Anchor in bottom-right corner) */}
      {currentTab !== "voice" && (
        <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 pointer-events-auto">
          
          {/* Quick Actions Panel next to Avatar */}
          {showAvatarActions && (
            <div className="glass-panel p-4.5 rounded-3xl border border-slate-800 shadow-2xl flex flex-col gap-2.5 w-60 animate-scaleUp mr-2 mb-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-white/[0.03] pointer-events-none" />
              
              <div className="flex items-center justify-between pb-2 border-b border-slate-900 mb-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Quick Commands</span>
                <button
                  onClick={() => setShowAvatarActions(false)}
                  className="p-1 rounded-lg hover:bg-slate-900 text-slate-500 hover:text-slate-300"
                >
                  <X size={10} />
                </button>
              </div>

              {/* Grid actions */}
              <div className="flex flex-col gap-1.5 text-left">
                <button
                  onClick={() => { setCurrentTab("guide"); setShowAvatarActions(false); }}
                  className="flex items-center gap-2 text-[11px] font-semibold text-slate-300 hover:text-white px-2.5 py-1.5 rounded-xl hover:bg-slate-900/60 transition-colors"
                >
                  <BookOpen size={12} className="text-election-primary" /> Register to Vote
                </button>
                <button
                  onClick={() => { setCurrentTab("timeline"); setShowAvatarActions(false); }}
                  className="flex items-center gap-2 text-[11px] font-semibold text-slate-300 hover:text-white px-2.5 py-1.5 rounded-xl hover:bg-slate-900/60 transition-colors"
                >
                  <Calendar size={12} className="text-election-gold" /> Key Election Dates
                </button>
                <button
                  onClick={() => { setCurrentTab("eligibility"); setShowAvatarActions(false); }}
                  className="flex items-center gap-2 text-[11px] font-semibold text-slate-300 hover:text-white px-2.5 py-1.5 rounded-xl hover:bg-slate-900/60 transition-colors"
                >
                  <FileCheck size={12} className="text-election-secondary" /> Check Eligibility
                </button>
                <button
                  onClick={() => { setCurrentTab("voice"); setShowAvatarActions(false); }}
                  className="flex items-center gap-2 text-[11px] font-semibold text-slate-300 hover:text-white px-2.5 py-1.5 rounded-xl hover:bg-slate-900/60 transition-colors"
                >
                  <Mic size={12} className="text-election-accent" /> Speak with AI Voice
                </button>
              </div>
            </div>
          )}

          {/* Core Avatar Widget */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setShowAvatarActions(!showAvatarActions)}
              className="px-3.5 py-2 rounded-2xl bg-slate-950/90 border border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-300 hover:text-white hover:border-slate-700/80 transition-all flex items-center gap-1.5 shadow-xl backdrop-blur-md"
            >
              <Sparkles size={11} className="text-election-gold" />
              <span>Menu</span>
            </button>

            {/* Avatar Orb canvas bubble */}
            <div 
              onClick={() => setCurrentTab("chat")}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-slate-800/80 bg-slate-950/65 backdrop-blur-md shadow-2xl hover:border-slate-700/80 hover:bg-slate-950/85 transition-all flex items-center justify-center cursor-pointer relative overflow-hidden"
              title="Click to chat with AI"
            >
              <AIAvatar state={getAvatarState()} />
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
