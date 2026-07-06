import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, RefreshCw, HelpCircle, ShieldAlert } from "lucide-react";
import confetti from "canvas-confetti";
import { translations } from "../data/translations";

export function EligibilityChecker({ currentLang, setCurrentTab }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    citizenship: null,
    age: null,
    residency: null,
    disqualified: null
  });
  const [result, setResult] = useState(null); // 'success' or 'fail'

  const t = translations[currentLang];

  const handleAnswer = (key, value) => {
    setAnswers({ ...answers, [key]: value });
  };

  const triggerConfetti = () => {
    // Elegant fireworks burst
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#6366f1", "#a855f7", "#06b6d4"]
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#6366f1", "#a855f7", "#06b6d4"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const evaluateEligibility = () => {
    // Logic: Citizenship=true, Age=true, Residency=true, Disqualified=false
    if (
      answers.citizenship === true &&
      answers.age === true &&
      answers.residency === true &&
      answers.disqualified === false
    ) {
      setResult("success");
      setStep(5);
      triggerConfetti();
    } else {
      setResult("fail");
      setStep(5);
    }
  };

  const restartChecker = () => {
    setAnswers({
      citizenship: null,
      age: null,
      residency: null,
      disqualified: null
    });
    setResult(null);
    setStep(1);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="flex flex-col gap-5 animate-fadeIn">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-election-primary text-white flex items-center justify-center text-xs">1</span>
              {t.eligCitizenship}
            </h3>
            <div className="flex gap-4">
              <button
                onClick={() => handleAnswer("citizenship", true)}
                className={`flex-1 py-4.5 rounded-2xl font-bold border transition-all text-sm ${
                  answers.citizenship === true
                    ? "bg-election-primary/10 border-election-primary text-election-primary"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/60 text-slate-300"
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer("citizenship", false)}
                className={`flex-1 py-4.5 rounded-2xl font-bold border transition-all text-sm ${
                  answers.citizenship === false
                    ? "bg-red-500/10 border-red-500 text-red-400"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/60 text-slate-300"
                }`}
              >
                No
              </button>
            </div>
            <div className="flex justify-end mt-4">
              <button
                disabled={answers.citizenship === null}
                onClick={() => setStep(2)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 disabled:opacity-40 disabled:pointer-events-none transition-all"
              >
                {t.next} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="flex flex-col gap-5 animate-fadeIn">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-election-primary text-white flex items-center justify-center text-xs">2</span>
              {t.eligAge}
            </h3>
            <div className="flex gap-4">
              <button
                onClick={() => handleAnswer("age", true)}
                className={`flex-1 py-4.5 rounded-2xl font-bold border transition-all text-sm ${
                  answers.age === true
                    ? "bg-election-primary/10 border-election-primary text-election-primary"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/60 text-slate-300"
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer("age", false)}
                className={`flex-1 py-4.5 rounded-2xl font-bold border transition-all text-sm ${
                  answers.age === false
                    ? "bg-red-500/10 border-red-500 text-red-400"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/60 text-slate-300"
                }`}
              >
                No
              </button>
            </div>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setStep(1)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-400 transition-all"
              >
                <ArrowLeft size={14} /> {t.back}
              </button>
              <button
                disabled={answers.age === null}
                onClick={() => setStep(3)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 disabled:opacity-40 disabled:pointer-events-none transition-all"
              >
                {t.next} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="flex flex-col gap-5 animate-fadeIn">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-election-primary text-white flex items-center justify-center text-xs">3</span>
              {t.eligResidency}
            </h3>
            <div className="flex gap-4">
              <button
                onClick={() => handleAnswer("residency", true)}
                className={`flex-1 py-4.5 rounded-2xl font-bold border transition-all text-sm ${
                  answers.residency === true
                    ? "bg-election-primary/10 border-election-primary text-election-primary"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/60 text-slate-300"
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer("residency", false)}
                className={`flex-1 py-4.5 rounded-2xl font-bold border transition-all text-sm ${
                  answers.residency === false
                    ? "bg-red-500/10 border-red-500 text-red-400"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/60 text-slate-300"
                }`}
              >
                No
              </button>
            </div>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setStep(2)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-400 transition-all"
              >
                <ArrowLeft size={14} /> {t.back}
              </button>
              <button
                disabled={answers.residency === null}
                onClick={() => setStep(4)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 disabled:opacity-40 disabled:pointer-events-none transition-all"
              >
                {t.next} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="flex flex-col gap-5 animate-fadeIn">
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-election-primary text-white flex items-center justify-center text-xs">4</span>
              {t.eligDisqualified}
            </h3>
            <div className="flex gap-4">
              <button
                onClick={() => handleAnswer("disqualified", true)}
                className={`flex-1 py-4.5 rounded-2xl font-bold border transition-all text-sm ${
                  answers.disqualified === true
                    ? "bg-red-500/10 border-red-500 text-red-400"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/60 text-slate-300"
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer("disqualified", false)}
                className={`flex-1 py-4.5 rounded-2xl font-bold border transition-all text-sm ${
                  answers.disqualified === false
                    ? "bg-election-primary/10 border-election-primary text-election-primary"
                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700/60 text-slate-300"
                }`}
              >
                No
              </button>
            </div>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setStep(3)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-400 transition-all"
              >
                <ArrowLeft size={14} /> {t.back}
              </button>
              <button
                disabled={answers.disqualified === null}
                onClick={evaluateEligibility}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-election-primary to-election-secondary text-white text-xs font-semibold hover:opacity-95 shadow-md transition-all"
              >
                {t.checkEligibility}
              </button>
            </div>
          </div>
        );

      case 5: // Results Panel
        return result === "success" ? (
          <div className="flex flex-col items-center text-center gap-5 py-4 animate-scaleUp">
            <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center border border-green-500/30 border-glow-primary">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-xl font-bold text-green-400 text-glow-primary">
              Eligible to Vote!
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {t.eligSuccess}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-4">
              <button
                onClick={() => setCurrentTab("guide")}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 transition-all"
              >
                voter guide
              </button>
              <button
                onClick={restartChecker}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-all"
              >
                <RefreshCw size={13} /> {t.restart}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center gap-5 py-4 animate-scaleUp">
            <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/30">
              <AlertTriangle size={36} />
            </div>
            <h3 className="text-xl font-bold text-red-400">
              Not Qualified to Vote
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {t.eligFail}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-4">
              <button
                onClick={() => setCurrentTab("chat")}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 transition-all"
              >
                Ask Assistant
              </button>
              <button
                onClick={restartChecker}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-all"
              >
                <RefreshCw size={13} /> {t.restart}
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8 relative z-10">
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl relative">
        
        {/* Header */}
        <div className="flex flex-col gap-2 pb-5 border-b border-slate-900 mb-6">
          <div className="flex items-center gap-2">
            <ShieldAlert size={20} className="text-election-secondary" />
            <h2 className="text-lg font-bold text-slate-100">{t.eligTitle}</h2>
          </div>
          <p className="text-xs text-slate-400">{t.eligSubtitle}</p>
        </div>

        {/* Progress Tracker (only visible in quiz phase 1-4) */}
        {step <= 4 && (
          <div className="flex items-center justify-between mb-8 px-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex-1 flex items-center last:flex-none">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold transition-all border ${
                    step === s
                      ? "bg-election-secondary text-white border-white/10 shadow-lg scale-110 border-glow-secondary"
                      : step > s
                      ? "bg-slate-900 text-election-secondary border-slate-800"
                      : "bg-slate-950 text-slate-600 border-slate-900"
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 transition-all ${
                      step > s ? "bg-election-secondary/50" : "bg-slate-900"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Dynamic Step Content */}
        <div className="min-h-[160px] flex flex-col justify-center">
          {renderStep()}
        </div>

      </div>
    </div>
  );
}
