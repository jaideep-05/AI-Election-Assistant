import { useState } from "react";
import { MapPin, Search, Navigation, Compass, AlertCircle, Sparkles } from "lucide-react";
import { translations } from "../data/translations";
import { electionKnowledge } from "../data/electionKnowledge";

export function PollingStation({ currentLang }) {
  const [zipInput, setZipInput] = useState("");
  const [searched, setSearched] = useState(false);
  const [stations, setStations] = useState([]);

  const t = translations[currentLang];

  const handleSearch = (e) => {
    e.preventDefault();
    if (!zipInput.trim()) return;

    const trimmed = zipInput.trim();
    let matchedPrefix = "default";

    // Match prefix mappings
    Object.keys(electionKnowledge.pollingStations).forEach(prefix => {
      if (prefix !== "default" && trimmed.startsWith(prefix)) {
        matchedPrefix = prefix;
      }
    });

    setStations(electionKnowledge.pollingStations[matchedPrefix]);
    setSearched(true);
  };

  const getQueueBadge = (statusKey) => {
    switch (statusKey) {
      case "pollQueueLow":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-500/10 text-green-400 border border-green-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
            {t.pollQueueLow}
          </span>
        );
      case "pollQueueMed":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
            {t.pollQueueMed}
          </span>
        );
      case "pollQueueHigh":
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-500/10 text-red-400 border border-red-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            {t.pollQueueHigh}
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left Side: Zip Form & Results */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl">
            
            {/* Header */}
            <div className="flex flex-col gap-2 pb-5 border-b border-slate-900 mb-6">
              <div className="flex items-center gap-2">
                <MapPin size={20} className="text-election-accent" />
                <h2 className="text-lg font-bold text-slate-100">{t.pollTitle}</h2>
              </div>
              <p className="text-xs text-slate-400">{t.pollSubtitle}</p>
            </div>

            {/* Input Search Form */}
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={zipInput}
                onChange={(e) => setZipInput(e.target.value)}
                placeholder="ZIP / PIN Code (e.g. 500033, 110024, 90024)"
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-900/60 border border-slate-800 focus:border-election-accent/50 focus:outline-none text-xs text-slate-200 placeholder-slate-500 transition-colors"
                maxLength={8}
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-election-primary to-election-secondary text-white font-semibold text-xs hover:opacity-95 shadow-md active:scale-95 transition-all"
              >
                <Search size={14} />
                <span>{t.pollSearch}</span>
              </button>
            </form>

            <div className="p-3.5 rounded-xl border border-slate-800/60 bg-slate-900/10 flex items-start gap-2.5 mt-4">
              <AlertCircle className="text-slate-500 shrink-0 mt-0.5" size={14} />
              <p className="text-[10px] text-slate-500 leading-normal font-medium">
                Try searching code "500033" for Hyderabad region booths, "110024" for Delhi booths, or "90024" for Los Angeles booths.
              </p>
            </div>

          </div>

          {/* Search Result Cards List */}
          {searched && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 px-1">
                {t.pollResultTitle}
              </h3>
              
              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1 no-scrollbar">
                {stations.map((station) => (
                  <div
                    key={station.id}
                    className="glass-card p-5 rounded-2xl border border-slate-800/60 flex items-start gap-4"
                  >
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-election-accent">
                      <Navigation size={18} className="animate-pulse" />
                    </div>
                    
                    <div className="flex flex-col gap-2 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-slate-100">{station.name}</h4>
                        {getQueueBadge(station.waitState)}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {t.pollAddress}: {station.address}
                      </p>
                      <p className="text-[10px] text-slate-500 font-bold tracking-wide">
                        🕒 {t.pollHours}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Mock Interactive Radar */}
        <div className="lg:col-span-2 flex flex-col justify-start">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 shadow-2xl flex flex-col items-center gap-6 relative overflow-hidden">
            
            <div className="w-full flex items-center gap-2 pb-3 border-b border-slate-900">
              <Compass size={16} className="text-election-accent animate-pulse" />
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                Live Radar Scanner
              </h3>
            </div>

            {/* SVG Radar Compass */}
            <div className="relative w-64 h-64 rounded-full border border-slate-800 bg-slate-950/40 flex items-center justify-center shadow-inner">
              
              {/* Spinning scanning sweeps */}
              <div className="absolute inset-0 rounded-full border border-white/5 animate-spin-slow pointer-events-none" />
              
              {/* Sweeper beam */}
              <div className="absolute inset-1.5 rounded-full bg-gradient-to-tr from-transparent via-transparent to-election-accent/15 animate-spin pointer-events-none origin-center" style={{ animationDuration: "4s" }} />

              {/* Concentric rings */}
              <div className="absolute w-44 h-44 rounded-full border border-slate-900/60 pointer-events-none" />
              <div className="absolute w-24 h-24 rounded-full border border-slate-900/40 pointer-events-none" />

              {/* Grid crosshairs */}
              <div className="absolute inset-x-0 h-[1px] bg-slate-900/50 pointer-events-none" />
              <div className="absolute inset-y-0 w-[1px] bg-slate-900/50 pointer-events-none" />

              {/* Glowing Coordinate Target Blips */}
              {searched && stations.map((st, idx) => {
                // Calculate random coordinate shifts around center for display
                const angle = (idx * 135 + 45) * (Math.PI / 180);
                const distance = 55 + idx * 30;
                const x = 128 + Math.cos(angle) * distance;
                const y = 128 + Math.sin(angle) * distance;
                
                return (
                  <div
                    key={st.id}
                    className="absolute group/blip cursor-pointer"
                    style={{ left: `${x - 6}px`, top: `${y - 6}px` }}
                  >
                    {/* Ring ping */}
                    <span className="absolute w-3.5 h-3.5 bg-election-accent/30 rounded-full animate-ping -left-0.5 -top-0.5" />
                    {/* Core dot */}
                    <div className="w-2.5 h-2.5 rounded-full bg-election-accent border border-white shadow-lg" />
                    
                    {/* Blip Tooltip */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-44 opacity-0 group-hover/blip:opacity-100 transition-opacity bg-slate-950 border border-slate-800 text-[9px] font-bold p-2.5 rounded-xl pointer-events-none shadow-2xl z-20 leading-relaxed text-center">
                      <span className="text-election-accent block mb-0.5">TARGET MATCH #{idx+1}</span>
                      <span className="text-slate-300 truncate block">{st.name}</span>
                    </div>
                  </div>
                );
              })}

              <div className="w-4 h-4 rounded-full bg-election-primary/30 border border-indigo-400/50 flex items-center justify-center text-[7px] text-white font-extrabold relative shadow-lg">
                ★
              </div>
            </div>

            {/* Radar Coordinates Status */}
            <div className="flex flex-col items-center gap-1.5 text-center mt-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles size={11} className="text-election-gold" />
                {t.pollMapRadar}
              </span>
              <p className="text-[9px] font-mono text-slate-600">
                {searched ? `LOCKED: ${stations.length} STATIONS SECURED` : "STANDBY: SCAN SECTOR INPUT CODE"}
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
