import { useState, useEffect } from "react";
import { X, Key, ShieldCheck, HelpCircle, Trash2 } from "lucide-react";
import { translations } from "../data/translations";

export function SettingsModal({ currentLang, isOpen, onClose }) {
  const [apiKey, setApiKey] = useState("");
  const [isActive, setIsActive] = useState(false);

  const t = translations[currentLang];

  useEffect(() => {
    const savedKey = localStorage.getItem("election_gemini_api_key");
    if (savedKey) {
      setApiKey(savedKey);
      setIsActive(true);
    }
  }, [isOpen]);

  const handleSave = (e) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem("election_gemini_api_key", apiKey.trim());
      setIsActive(true);
      onClose();
    }
  };

  const handleClear = () => {
    localStorage.removeItem("election_gemini_api_key");
    setApiKey("");
    setIsActive(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="w-full max-w-md glass-panel p-6 rounded-3xl border border-slate-800 shadow-2xl relative animate-scaleUp">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 text-slate-400 hover:text-slate-200 transition-all"
        >
          <X size={16} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2.5 pb-4 border-b border-slate-900 mb-5">
          <Key size={18} className="text-election-primary" />
          <h3 className="text-base font-bold text-slate-100">{t.settingsTitle}</h3>
        </div>

        {/* Info Description */}
        <p className="text-xs text-slate-400 leading-relaxed mb-4">
          {t.settingsApiDesc}
        </p>

        {/* Form */}
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Gemini API Key</label>
            <div className="relative flex items-center">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={t.apiKeyPlaceholder}
                className="w-full pl-4 pr-10 py-3 rounded-xl bg-slate-900/60 border border-slate-800 focus:border-election-primary/50 focus:outline-none text-xs text-slate-200"
              />
              <Key size={14} className="absolute right-3.5 text-slate-600" />
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-between text-xs py-1">
            <span className="text-slate-500 font-semibold">Active Status:</span>
            {isActive ? (
              <span className="inline-flex items-center gap-1 font-bold text-green-400 text-[10px]">
                <ShieldCheck size={12} /> {t.apiKeyStatus}
              </span>
            ) : (
              <span className="font-bold text-slate-500 text-[10px] uppercase tracking-wide">
                {t.apiKeyEmpty}
              </span>
            )}
          </div>

          {/* Guide link */}
          <div className="p-3 rounded-xl border border-slate-900 bg-slate-950/40 flex items-start gap-2.5">
            <HelpCircle size={14} className="text-election-accent shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-500 leading-normal">
              Need a key? Visit the{" "}
              <a
                href="https://aistudio.google.com/"
                target="_blank"
                rel="noreferrer"
                className="text-election-accent hover:underline font-bold"
              >
                Google AI Studio
              </a>{" "}
              voter service portal. Generating an API key is free and takes under 30 seconds.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2.5 mt-3 pt-4 border-t border-slate-900">
            {isActive && (
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/25 text-xs font-semibold active:scale-95 transition-all"
                title="Remove API Key"
              >
                <Trash2 size={14} />
              </button>
            )}
            <button
              type="submit"
              disabled={!apiKey.trim()}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-election-primary to-election-secondary text-white text-xs font-bold shadow-md hover:opacity-95 disabled:opacity-40 active:scale-95 transition-all"
            >
              {t.saveSettings}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
