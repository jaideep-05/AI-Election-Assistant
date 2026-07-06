import { useState, useEffect } from "react";
import { Calendar, Bell, Clock, CheckCircle } from "lucide-react";
import { translations } from "../data/translations";
import { electionKnowledge } from "../data/electionKnowledge";

export function TimelineView({ currentLang, onAddNotification }) {
  const t = translations[currentLang];
  const schedule = electionKnowledge.dates;

  // Find the Election Day target date
  const electionDate = new Date(
    schedule.find(s => s.id === "election-day")?.dateStr || "2026-11-03T07:00:00"
  );

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [activeAlerts, setActiveAlerts] = useState({}); // Mapped by date id

  // Countdown timer calculations
  useEffect(() => {
    const updateCountdown = () => {
      const difference = +electionDate - +new Date();
      
      let tempTimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        tempTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }

      setTimeLeft(tempTimeLeft);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSetAlert = (item) => {
    if (activeAlerts[item.id]) return; // Already set

    setActiveAlerts({ ...activeAlerts, [item.id]: true });
    
    // Add alert notification to navbar alerts
    const notificationText = `${t.alertSet}: "${item.labelKey}" (${new Date(item.dateStr).toLocaleDateString(currentLang)})`;
    onAddNotification(notificationText);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 relative z-10 flex flex-col gap-10">
      
      {/* COUNTDOWN TIMER WIDGET */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-24 h-24 bg-election-primary/5 blur-xl pointer-events-none" />
        
        <h3 className="text-xs uppercase tracking-widest font-extrabold text-slate-500 mb-6 flex items-center justify-center gap-1.5">
          <Clock size={14} className="text-election-gold animate-spin-slow" />
          {t.timeCountdown}
        </h3>

        {/* Digit Block display */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto">
          {[
            { value: timeLeft.days, label: t.days },
            { value: timeLeft.hours, label: t.hours },
            { value: timeLeft.minutes, label: t.minutes },
            { value: timeLeft.seconds, label: t.seconds }
          ].map((digit, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <div className="glass-card py-4 sm:py-6 rounded-2xl border border-slate-800/60 shadow-lg text-glow-primary relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-white/[0.03]" />
                <span className="text-xl sm:text-3xl font-extrabold font-mono text-slate-100">
                  {String(digit.value).padStart(2, "0")}
                </span>
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wide">
                {digit.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* VERTICAL TIMELINE ROADMAP */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl relative">
        <div className="flex items-center gap-2 pb-5 border-b border-slate-900 mb-8">
          <Calendar size={20} className="text-election-gold" />
          <h2 className="text-lg font-bold text-slate-100">{t.timeTitle}</h2>
        </div>

        {/* Timeline Line & Milestones */}
        <div className="relative border-l-2 border-slate-900 ml-3 pl-6 space-y-8 pb-2">
          {schedule.map((item) => {
            const dateObj = new Date(item.dateStr);
            const isPast = dateObj < new Date();
            const alertActive = activeAlerts[item.id];

            return (
              <div key={item.id} className="relative group">
                
                {/* Checkpoint Dot */}
                <div className={`absolute -left-[33px] top-1.5 w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-all ${
                  isPast
                    ? "bg-slate-950 border-green-500 shadow-md text-green-400 scale-105"
                    : "bg-slate-950 border-slate-800 group-hover:border-election-gold"
                }`}>
                  {isPast && <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />}
                </div>

                {/* Milestone Content Card */}
                <div className="glass-card p-5 rounded-2xl border border-slate-800/50 hover:border-slate-800 hover:bg-slate-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all">
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[10px] font-bold font-mono text-election-gold tracking-wide">
                      {dateObj.toLocaleDateString(currentLang, {
                        weekday: 'short',
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                    <h4 className="text-sm font-bold text-slate-100">{item.labelKey}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
                      {item.desc[currentLang]}
                    </p>
                  </div>

                  {/* Actions (Set Alerts) */}
                  <div className="shrink-0 flex items-center">
                    {isPast ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-green-500 font-bold bg-green-500/5 border border-green-500/20 px-2.5 py-1 rounded-lg">
                        <CheckCircle size={10} /> Completed
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSetAlert(item)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-extrabold uppercase tracking-wider transition-all ${
                          alertActive
                            ? "bg-election-primary/10 border-election-primary/30 text-election-primary cursor-default"
                            : "bg-slate-900/60 border-slate-800 hover:border-slate-700/60 text-slate-400 hover:text-slate-200 active:scale-95"
                        }`}
                      >
                        <Bell size={11} className={alertActive ? "animate-pulse" : ""} />
                        <span>{alertActive ? "Alert Scheduled" : "Set Reminder"}</span>
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
