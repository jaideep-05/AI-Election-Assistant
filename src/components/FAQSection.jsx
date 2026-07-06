import { useState } from "react";
import { Search, HelpCircle, ChevronDown, ChevronUp, Tag } from "lucide-react";
import { translations } from "../data/translations";
import { electionKnowledge } from "../data/electionKnowledge";

export function FAQSection({ currentLang }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedFaq, setExpandedFaq] = useState(null);

  const t = translations[currentLang];
  const faqs = electionKnowledge.faqs;

  const categories = [
    { code: "all", label: { en: "All Categories", te: "అన్ని విభాగాలు", hi: "सभी श्रेणियां", es: "Todas las Categorías" } },
    { code: "registration", label: { en: "Registration", te: "ఓటరు నమోదు", hi: "पंजीकरण", es: "Registro" } },
    { code: "documentation", label: { en: "Voter ID & Docs", te: "గుర్తింపు పత్రాలు", hi: "दस्तावेज", es: "Documentación" } },
    { code: "voting", label: { en: "Voting Day", te: "పోలింగ్ రోజు", hi: "मतदान दिवस", es: "Día de Votación" } },
    { code: "accessibility", label: { en: "Accessibility", te: "సౌలభ్యం", hi: "सुलभता", es: "Accesibilidad" } }
  ];

  const handleToggle = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    
    const query = searchQuery.toLowerCase();
    const matchesQuery =
      faq.q[currentLang].toLowerCase().includes(query) ||
      faq.a[currentLang].toLowerCase().includes(query) ||
      faq.keywords.some((kw) => kw.toLowerCase().includes(query));
      
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 relative z-10 flex flex-col gap-6">
      
      {/* FAQ Header & Search */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl flex flex-col gap-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-900">
          <HelpCircle size={20} className="text-election-accent" />
          <h2 className="text-lg font-bold text-slate-100">{t.cardFaqTitle}</h2>
        </div>

        {/* Search bar input */}
        <div className="relative flex items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. passport, age, Form 6)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900/60 border border-slate-800 focus:border-election-accent/50 focus:outline-none text-xs text-slate-200 placeholder-slate-500 transition-colors"
          />
          <Search size={16} className="absolute left-4 text-slate-500" />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.code}
              onClick={() => setSelectedCategory(cat.code)}
              className={`px-3 py-1.5 rounded-xl border text-[10px] font-extrabold uppercase tracking-wide transition-all ${
                selectedCategory === cat.code
                  ? "bg-gradient-to-r from-election-primary to-election-secondary text-white border-white/5 shadow-md scale-105"
                  : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat.label[currentLang] || cat.label["en"]}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion FAQ list */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="glass-panel p-10 rounded-3xl text-center text-slate-500 text-xs border border-slate-900">
            No matching questions found in knowledge base.
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isExpanded = expandedFaq === faq.id;
            
            return (
              <div
                key={faq.id}
                className={`glass-card rounded-2xl border transition-all overflow-hidden ${
                  isExpanded ? "border-slate-800/80 bg-slate-900/10 shadow-lg" : "border-slate-800/40"
                }`}
              >
                {/* Accordion header button */}
                <button
                  onClick={() => handleToggle(faq.id)}
                  className="w-full flex items-center justify-between text-left px-5 py-4.5 gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="p-1 rounded-lg bg-slate-900 border border-slate-850/50 text-slate-400 shrink-0">
                      <Tag size={10} className="text-election-secondary" />
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                      {faq.q[currentLang]}
                    </h4>
                  </div>
                  {isExpanded ? (
                    <ChevronUp size={16} className="text-slate-400" />
                  ) : (
                    <ChevronDown size={16} className="text-slate-400" />
                  )}
                </button>

                {/* Accordion Panel Body */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-900/50 text-xs sm:text-sm leading-relaxed text-slate-400 bg-slate-950/20 animate-slideDown">
                    {faq.a[currentLang]}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
