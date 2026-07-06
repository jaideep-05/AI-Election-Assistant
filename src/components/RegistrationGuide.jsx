import { useState } from "react";
import { BookOpen, Check, ShieldCheck, ArrowRight, UserCheck, CreditCard, UploadCloud, RefreshCw } from "lucide-react";
import { translations } from "../data/translations";
import { electionKnowledge } from "../data/electionKnowledge";

export function RegistrationGuide({ currentLang }) {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: "",
    state: "Delhi",
    idFile: null,
    addressFile: null
  });
  
  // Simulation states
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyProgress, setVerifyProgress] = useState(0);
  const [verifyLog, setVerifyLog] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);

  const t = translations[currentLang];
  const stepsData = electionKnowledge.voterGuideSteps;

  const handleTextChange = (e) => {
    setFormData({ ...formData, fullName: e.target.value });
  };

  const handleFileUpload = (field, name) => {
    setFormData({ ...formData, [field]: name });
  };

  const startSimulation = () => {
    setIsVerifying(true);
    setVerifyProgress(0);
    setVerifyLog("Initializing verification sequence...");

    const logs = [
      { p: 20, l: "Uploading documents to National Voter Database..." },
      { p: 45, l: "Hashing document signatures..." },
      { p: 70, l: "Booth Level Officer (BLO) reviewing identity & address proof..." },
      { p: 90, l: "Applying secure cryptographic signature..." },
      { p: 100, l: "Registration Completed. EPIC ID Issued!" }
    ];

    logs.forEach((item, idx) => {
      setTimeout(() => {
        setVerifyProgress(item.p);
        setVerifyLog(item.l);
        if (item.p === 100) {
          setIsVerifying(false);
          setIsRegistered(true);
          setActiveStep(3); // Go to last step (Card display)
        }
      }, (idx + 1) * 1200);
    });
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      state: "Delhi",
      idFile: null,
      addressFile: null
    });
    setIsVerifying(false);
    setVerifyProgress(0);
    setVerifyLog("");
    setIsRegistered(false);
    setActiveStep(0);
  };

  // Generate a mock EPIC voter ID number
  const generateEpicNumber = () => {
    let hash = 0;
    const nameStr = formData.fullName || "VOTER";
    for (let i = 0; i < nameStr.length; i++) {
      hash = nameStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    const num = Math.abs(hash).toString().substring(0, 7);
    return `IND${num}`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Side: Step Indicators */}
        <div className="flex flex-col gap-4">
          <div className="glass-panel p-5 rounded-3xl border border-slate-800/80 shadow-lg flex flex-col gap-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800/80">
              <BookOpen size={16} className="text-election-primary" />
              <h3 className="text-sm font-bold text-slate-200">Registration Steps</h3>
            </div>

            <div className="flex flex-col gap-3">
              {stepsData.map((step, idx) => {
                const isCompleted = activeStep > idx || isRegistered;
                const isActive = activeStep === idx;
                
                return (
                  <div
                    key={step.step}
                    className={`flex items-start gap-3 p-2.5 rounded-2xl border transition-all ${
                      isActive
                        ? "bg-slate-900/60 border-election-primary text-slate-100"
                        : isCompleted
                        ? "bg-slate-900/20 border-slate-800/50 text-slate-400"
                        : "border-transparent text-slate-500"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 border ${
                      isCompleted
                        ? "bg-green-500/10 border-green-500/30 text-green-400"
                        : isActive
                        ? "bg-election-primary/10 border-election-primary/30 text-election-primary"
                        : "bg-slate-950 border-slate-900 text-slate-600"
                    }`}>
                      {isCompleted ? <Check size={12} /> : step.step}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-bold leading-normal">{step.title[currentLang]}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Panel */}
        <div className="md:col-span-2 flex">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl flex-1 flex flex-col justify-between">
            
            {/* Step 1: Info */}
            {activeStep === 0 && (
              <div className="flex flex-col gap-5 animate-fadeIn">
                <h4 className="text-base font-bold text-slate-200">{stepsData[0].title[currentLang]}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{stepsData[0].desc[currentLang]}</p>
                <div className="p-4 rounded-2xl border border-slate-800/50 bg-slate-900/30 flex items-start gap-3 mt-2">
                  <ShieldCheck className="text-election-accent shrink-0 mt-0.5" size={18} />
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Note: If you have recently changed residences or just turned 18, you are required to submit an application. 
                    Let's simulate the application below.
                  </p>
                </div>
                <div className="flex justify-end mt-4">
                  <button
                    onClick={() => setActiveStep(1)}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-election-primary to-election-secondary text-white text-xs font-semibold hover:opacity-95 shadow-md active:scale-95 transition-all"
                  >
                    Simulate Application <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Form submission */}
            {activeStep === 1 && (
              <div className="flex flex-col gap-4 animate-fadeIn">
                <h4 className="text-base font-bold text-slate-200">{stepsData[1].title[currentLang]}</h4>
                <p className="text-xs text-slate-400 leading-relaxed mb-2">{stepsData[1].desc[currentLang]}</p>

                {/* Form fields */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Full Name</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={handleTextChange}
                      placeholder="Enter citizen full name"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800 focus:border-election-primary/50 focus:outline-none text-xs text-slate-200"
                    />
                  </div>
                  
                  {/* Mock file uploads */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Proof of Age (ID)</label>
                      <button
                        type="button"
                        onClick={() => handleFileUpload("idFile", "passport_copy.pdf")}
                        className={`flex items-center gap-2 justify-center py-3.5 border-dashed border rounded-xl text-xs transition-all ${
                          formData.idFile
                            ? "bg-election-primary/5 border-election-primary/50 text-election-primary font-semibold"
                            : "border-slate-800 hover:border-slate-700 bg-slate-900/20 text-slate-400"
                        }`}
                      >
                        <UploadCloud size={14} />
                        <span>{formData.idFile ? "passport_copy.pdf" : "Upload Passport / Birth ID"}</span>
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Proof of Residence</label>
                      <button
                        type="button"
                        onClick={() => handleFileUpload("addressFile", "utility_bill.pdf")}
                        className={`flex items-center gap-2 justify-center py-3.5 border-dashed border rounded-xl text-xs transition-all ${
                          formData.addressFile
                            ? "bg-election-primary/5 border-election-primary/50 text-election-primary font-semibold"
                            : "border-slate-800 hover:border-slate-700 bg-slate-900/20 text-slate-400"
                        }`}
                      >
                        <UploadCloud size={14} />
                        <span>{formData.addressFile ? "utility_bill.pdf" : "Upload Utility Bill"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-6">
                  <button
                    onClick={() => setActiveStep(0)}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-400 transition-all"
                  >
                    {t.back}
                  </button>
                  <button
                    disabled={!formData.fullName || !formData.idFile || !formData.addressFile}
                    onClick={() => setActiveStep(2)}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-election-primary to-election-secondary text-white text-xs font-semibold hover:opacity-95 shadow-md disabled:opacity-40 disabled:pointer-events-none transition-all"
                  >
                    Submit Form 6 <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: BLO Verification Simulation */}
            {activeStep === 2 && (
              <div className="flex flex-col gap-5 py-2 animate-fadeIn">
                <h4 className="text-base font-bold text-slate-200">{stepsData[2].title[currentLang]}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{stepsData[2].desc[currentLang]}</p>

                {/* Progress bar container */}
                <div className="mt-4 flex flex-col gap-3">
                  {!isVerifying && verifyProgress === 0 ? (
                    <button
                      onClick={startSimulation}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-election-primary text-white text-sm font-bold shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/25 active:scale-95 transition-all"
                    >
                      <UserCheck size={16} /> Run Automated BLO Verification
                    </button>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-300">BLO Review Process</span>
                        <span className="text-election-accent">{verifyProgress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800/80">
                        <div
                          className="h-full bg-gradient-to-r from-election-primary via-election-secondary to-election-accent transition-all duration-500 rounded-full"
                          style={{ width: `${verifyProgress}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 font-semibold italic mt-1.5 text-center">
                        {verifyLog}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex justify-start mt-4">
                  <button
                    disabled={isVerifying}
                    onClick={() => setActiveStep(1)}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-400 disabled:opacity-40 transition-all"
                  >
                    {t.back}
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Card Display */}
            {activeStep === 3 && (
              <div className="flex flex-col items-center gap-6 animate-scaleUp">
                <div className="text-center">
                  <h4 className="text-base font-bold text-slate-200 flex items-center justify-center gap-1.5">
                    <CreditCard size={18} className="text-green-400" />
                    {stepsData[3].title[currentLang]}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1 max-w-sm">
                    Your digital voter ID card has been issued. An offline copy has been dispatched.
                  </p>
                </div>

                {/* HOLOGRAPHIC EPIC CARD */}
                <div className="relative w-full max-w-[340px] h-[210px] rounded-2xl p-5 border border-white/10 bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950 shadow-2xl overflow-hidden group">
                  
                  {/* Glowing background reflections */}
                  <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-election-primary/10 blur-xl group-hover:scale-125 transition-transform" />
                  <div className="absolute bottom-0 left-0 w-28 h-28 rounded-full bg-election-accent/5 blur-xl" />

                  {/* Top card header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/5 relative z-10">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-election-primary to-election-secondary text-white flex items-center justify-center text-[10px]">
                        🗳️
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                        Election Commission
                      </span>
                    </div>
                    <span className="text-[9px] font-bold text-slate-400 tracking-wider">
                      EPIC CARD
                    </span>
                  </div>

                  {/* Card Content body */}
                  <div className="grid grid-cols-3 gap-3 pt-4 relative z-10 h-32">
                    
                    {/* Portrait Frame */}
                    <div className="col-span-1 border border-white/10 bg-slate-900/50 rounded-lg flex items-center justify-center text-[24px] shadow-inner select-none">
                      👨
                    </div>

                    {/* Details column */}
                    <div className="col-span-2 flex flex-col justify-between text-[10px] leading-tight">
                      <div className="flex flex-col gap-1.5">
                        <div>
                          <span className="text-[8px] text-slate-500 uppercase font-bold">Voter ID Number</span>
                          <p className="text-election-accent font-extrabold font-mono text-[11px] tracking-wide mt-0.5">
                            {generateEpicNumber()}
                          </p>
                        </div>
                        <div>
                          <span className="text-[8px] text-slate-500 uppercase font-bold">Name</span>
                          <p className="text-slate-200 font-bold truncate">
                            {formData.fullName || "VOTER NAME"}
                          </p>
                        </div>
                        <div>
                          <span className="text-[8px] text-slate-500 uppercase font-bold">Residency Constituency</span>
                          <p className="text-slate-300 font-medium">
                            {formData.state} Constituency
                          </p>
                        </div>
                      </div>

                      {/* Seal / Authenticator sign */}
                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-white/5">
                        <span className="text-[7px] text-slate-600 italic">Crypto-BLO Certified</span>
                        <div className="w-4 h-4 rounded-full bg-election-gold/20 border border-amber-500/30 flex items-center justify-center text-[8px]">
                          🛡️
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Reset button */}
                <button
                  onClick={resetForm}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-400 transition-all mt-2"
                >
                  <RefreshCw size={12} /> Restart Simulator
                </button>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
