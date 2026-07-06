import { BookOpen, FileCheck, Calendar, HelpCircle, MessageSquare, Mic, Sparkles } from "lucide-react";
import { translations } from "../data/translations";

export function Dashboard({ currentLang, setCurrentTab }) {
  const t = translations[currentLang];

  const cards = [
    {
      id: "guide",
      title: t.cardGuideTitle,
      desc: t.cardGuideDesc,
      icon: <BookOpen className="w-8 h-8 text-election-primary group-hover:scale-110 transition-transform duration-300" />,
      colorClass: "hover:border-election-primary/30"
    },
    {
      id: "eligibility",
      title: t.cardEligTitle,
      desc: t.cardEligDesc,
      icon: <FileCheck className="w-8 h-8 text-election-secondary group-hover:scale-110 transition-transform duration-300" />,
      colorClass: "hover:border-election-secondary/30"
    },
    {
      id: "timeline",
      title: t.cardTimeTitle,
      desc: t.cardTimeDesc,
      icon: <Calendar className="w-8 h-8 text-election-gold group-hover:scale-110 transition-transform duration-300" />,
      colorClass: "hover:border-election-gold/30"
    },
    {
      id: "faq",
      title: t.cardFaqTitle,
      desc: t.cardFaqDesc,
      icon: <HelpCircle className="w-8 h-8 text-election-accent group-hover:scale-110 transition-transform duration-300" />,
      colorClass: "hover:border-election-accent/30"
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 md:py-16 relative z-10 flex flex-col gap-16">
      
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-6 mt-4">
        
        {/* Floating animated icon badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-300 backdrop-blur-md animate-float">
          <Sparkles size={12} className="text-election-gold animate-pulse" />
          <span>Interactive Voter Center</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          🗳️ AI Election Assistant
        </h1>
        
        {/* Tagline */}
        <p className="text-base md:text-xl text-slate-400 font-medium max-w-2xl leading-relaxed">
          "Your Smart Election Guide" — {t.tagline}
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full justify-center">
          <button
            onClick={() => setCurrentTab("chat")}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-election-primary to-election-secondary text-white font-semibold text-sm shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/25 border border-white/10 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <MessageSquare size={16} />
            <span>{t.startChat}</span>
          </button>
          
          <button
            onClick={() => setCurrentTab("voice")}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/60 text-slate-200 font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all backdrop-blur-md"
          >
            <Mic size={16} className="text-election-accent" />
            <span>{t.voiceMode}</span>
          </button>
        </div>

      </div>

      {/* Dashboard 4-Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto w-full">
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => setCurrentTab(card.id)}
            className={`group glass-card p-6 rounded-3xl flex items-start gap-5 cursor-pointer relative overflow-hidden ${card.colorClass}`}
          >
            {/* Visual gradient accent on cards */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-white/[0.03] pointer-events-none" />
            
            {/* Icon housing */}
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800/80 shadow-md group-hover:border-slate-700/50 transition-colors">
              {card.icon}
            </div>
            
            {/* Description */}
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-slate-400 group-hover:text-slate-300 leading-relaxed transition-colors">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
