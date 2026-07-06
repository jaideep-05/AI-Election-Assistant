import { useState } from "react";
import { Vote, Bell, Settings, Globe, Home, X } from "lucide-react";
import { translations } from "../data/translations";

export function Navbar({
  currentLang,
  setCurrentLang,
  onOpenSettings,
  currentTab,
  setCurrentTab,
  notifications,
  setNotifications
}) {
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const t = translations[currentLang];
  const unreadCount = notifications.filter(n => !n.read).length;

  const languages = [
    { code: "en", label: "English" },
    { code: "te", label: "తెలుగు" },
    { code: "hi", label: "हिंदी" },
    { code: "es", label: "Español" }
  ];

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleLanguageChange = (code) => {
    setCurrentLang(code);
    setShowLangDropdown(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/60 backdrop-blur-md px-4 py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Side: Brand Logo / Back Button */}
        <div className="flex items-center gap-3">
          {currentTab !== "dashboard" && currentTab !== "landing" ? (
            <button
              onClick={() => setCurrentTab("dashboard")}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/80 transition-all text-xs font-semibold text-slate-300"
            >
              <Home size={14} className="text-election-primary" />
              {t.backToDashboard}
            </button>
          ) : (
            <div 
              onClick={() => setCurrentTab("landing")}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="p-2 rounded-xl bg-gradient-to-tr from-election-primary to-election-secondary text-white shadow-lg border border-white/10 group-hover:scale-105 transition-transform duration-300">
                <Vote size={20} className="animate-pulse-slow" />
              </div>
              <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent group-hover:text-white transition-colors duration-200">
                {t.appName}
              </span>
            </div>
          )}
        </div>

        {/* Right Side: Options (Notifications, Languages, Settings) */}
        <div className="flex items-center gap-2 sm:gap-4 relative">
          
          {/* Notifications Widget */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowLangDropdown(false);
              }}
              className="relative p-2 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700/60 hover:bg-slate-800/40 text-slate-400 hover:text-slate-200 transition-all"
              aria-label="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping border-glow-primary border border-red-500" />
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-slate-800 bg-slate-950/95 backdrop-blur-xl shadow-2xl p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-2">
                  <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                    <Bell size={14} className="text-election-secondary" /> Alerts & Notifications
                  </h4>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-[10px] text-election-primary hover:text-white font-medium transition-colors"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-60 overflow-y-auto space-y-2 no-scrollbar">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-slate-500 py-6 text-center">No active notifications</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2.5 rounded-xl border text-xs transition-all ${
                          n.read
                            ? "bg-slate-900/10 border-slate-900 text-slate-400"
                            : "bg-slate-900/50 border-slate-800/80 text-slate-200 border-l-2 border-l-election-secondary"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-1">
                          <p className="leading-relaxed">{n.text}</p>
                          <span className="text-[9px] text-slate-600 shrink-0">{n.time}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                setShowLangDropdown(!showLangDropdown);
                setShowNotifications(false);
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700/60 hover:bg-slate-800/40 text-slate-400 hover:text-slate-200 text-xs font-medium transition-all"
            >
              <Globe size={14} className="text-election-accent" />
              <span className="hidden sm:inline">{t.activeLanguage}</span>
            </button>

            {/* Language Dropdown */}
            {showLangDropdown && (
              <div className="absolute right-0 mt-3 w-40 rounded-2xl border border-slate-800 bg-slate-950/95 backdrop-blur-xl shadow-2xl overflow-hidden z-50">
                <div className="p-1.5 space-y-0.5">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                        currentLang === lang.code
                          ? "bg-gradient-to-r from-election-primary to-election-secondary text-white shadow-md"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/80"
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Connection Settings Gear */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700/60 hover:bg-slate-800/40 text-slate-400 hover:text-slate-200 transition-all"
            title="AI Config Settings"
          >
            <Settings size={18} />
          </button>
          
        </div>

      </div>
    </nav>
  );
}
