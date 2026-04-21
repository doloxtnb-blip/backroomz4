import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  PlayCircle, 
  Menu, 
  X,
  ArrowRight,
  Award,
  Lightbulb,
  Camera,
  Layers,
  Zap,
  Terminal,
  RefreshCw,
  Eye,
  ChevronLeft,
  Copy,
  Check,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { courseData, capstoneProject, promptGeneratorSystem, Module, Lesson } from './courseData';
import { refinePrompt } from './services/geminiService';

export default function App() {
  const [activeModuleId, setActiveModuleId] = useState<string>(courseData[0].id);
  const [activeLessonIndex, setActiveLessonIndex] = useState<number>(0);
  const [isRefining, setIsRefining] = useState(false);
  const [customPrompt, setCustomPrompt] = useState<string | null>(null);
  const [generatorSelections, setGeneratorSelections] = useState<Record<string, string>>(
    Object.fromEntries(promptGeneratorSystem.variables.map(v => [v.name, v.options[0]]))
  );
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<'modules' | 'lesson' | 'generator' | 'capstone'>('modules');
  const [promptHistory, setPromptHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('prompt_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [capstoneBrief, setCapstoneBrief] = useState<Record<string, string>>({});

  const activeModule = courseData.find(m => m.id === activeModuleId) || courseData[0];
  const activeLesson = activeModule.lessons[activeLessonIndex];
  const currentModuleIndex = courseData.findIndex(m => m.id === activeModuleId);
  const totalLessons = courseData.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessonsCount = courseData.slice(0, currentModuleIndex).reduce((acc, m) => acc + m.lessons.length, 0) + activeLessonIndex + 1;
  const overallProgress = Math.round((completedLessonsCount / totalLessons) * 100);

  const formulaPrompt = `${generatorSelections['Scene Type'] || 'Unspecified Scene'}, ${generatorSelections['Number of People'] || 'Lone figure'}, ${generatorSelections['Tone'] || 'Mundane'}, ${generatorSelections['Main Action'] || 'Standing still'}, ${generatorSelections['Dialogue Style'] || 'Eerie silence'}, handheld shaky VHS camcorder, early 90s magnetic tape quality, no cuts, continuous recording, amateur framing, tracking errors.`;
  const generatedPrompt = customPrompt || formulaPrompt;

  const handleRefine = async () => {
    setIsRefining(true);
    const result = await refinePrompt(generatorSelections);
    
    if (result === "CONFIG_REQUIRED") {
      // Access the window.aistudio helper if it exists
      const aistudio = (window as any).aistudio;
      if (aistudio) {
        await aistudio.openSelectKey();
        // After opening, we assume success or let the user try again
        alert("API Config window opened. Please choose a key then click Refine again.");
      } else {
        alert("API Configuration needed. Please set GEMINI_API_KEY in your environment variables.");
      }
      setIsRefining(false);
      return;
    }

    setCustomPrompt(result);
    setIsRefining(false);
  };

  useEffect(() => {
    localStorage.setItem('prompt_history', JSON.stringify(promptHistory));
  }, [promptHistory]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    if (!promptHistory.includes(generatedPrompt)) {
      setPromptHistory(prev => [generatedPrompt, ...prev].slice(0, 10));
    }
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRandomize = () => {
    const newSelections: Record<string, string> = {};
    promptGeneratorSystem.variables.forEach(v => {
      newSelections[v.name] = v.options[Math.floor(Math.random() * v.options.length)];
    });
    setGeneratorSelections(newSelections);
  };

  const handleModuleSelect = (id: string) => {
    setActiveModuleId(id);
    setActiveLessonIndex(0);
    setView('lesson');
    window.scrollTo(0, 0);
  };

  const handleNext = () => {
    if (activeLessonIndex < activeModule.lessons.length - 1) {
      setActiveLessonIndex(prev => prev + 1);
    } else {
      const currentModuleIndex = courseData.findIndex(m => m.id === activeModuleId);
      if (currentModuleIndex < courseData.length - 1) {
        setActiveModuleId(courseData[currentModuleIndex + 1].id);
        setActiveLessonIndex(0);
      } else {
        setView('generator');
      }
    }
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen transition-colors duration-700 font-sans selection:bg-red-500/30 bg-[#0A0A0A] text-[#FDFDFD] relative">
      {/* Visual Artifacts */}
      <div className="crt-overlay" />
      <div className="vignette" />

      {/* Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b bg-black/80 border-white/5">
        <div className="max-w-screen-xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setView('modules')}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center transition-all group-hover:scale-105 bg-red-600 text-white">
              <Camera className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm uppercase tracking-[0.2em] text-white">The Method</span>
              <span className="text-[10px] text-red-500 uppercase tracking-[0.1em] font-bold">Uncanny Realism</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-10">
            {[
              { id: 'modules', label: 'The Archive' },
              { id: 'capstone', label: 'Final Proof' }
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setView(item.id as any)}
                className={`text-[11px] font-bold uppercase tracking-widest transition-all relative py-2 ${
                  (view === item.id || (view === 'lesson' && item.id === 'modules'))
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-200'
                }`}
              >
                {item.label}
                {(view === item.id || (view === 'lesson' && item.id === 'modules')) && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setView('generator')}
              className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all ${
                view === 'generator' 
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              <Zap className="w-4 h-4" />
              Generator
            </button>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-24">
        <AnimatePresence mode="wait">
          {view === 'modules' && (
            <motion.div 
              key="modules"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-screen-xl mx-auto px-6"
            >
              <div className="mb-20 grid lg:grid-cols-[1fr_350px] gap-12 items-end">
                <div>
                  <motion.h1 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-[12vw] sm:text-[8vw] font-black leading-[0.85] tracking-tighter uppercase mb-6 text-white flicker-text"
                  >
                    The Art of<br />Uncanny Realism
                  </motion.h1>
                  <p className="text-xl text-gray-400 max-w-2xl font-medium leading-relaxed">
                    Sora isn't here, but the Method is. Unlock the secret architecture of footage that feels discovered, not generated.
                  </p>
                </div>
                
                <div className="bg-white/5 rounded-[2.5rem] p-8 space-y-6 border border-white/5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Access Level: Unlocked</span>
                    <span className="text-sm font-black text-white">{currentModuleIndex + 1} of {courseData.length} Phases</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${overallProgress}%` }}
                      className="h-full bg-red-600" 
                    />
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1 bg-black rounded-2xl p-4 border border-white/5 text-center">
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Fragments</span>
                      <span className="text-xl font-black text-white">{completedLessonsCount}/{totalLessons}</span>
                    </div>
                    <div className="flex-1 bg-black rounded-2xl p-4 border border-white/5 text-center">
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Status</span>
                      <span className="text-xl font-black text-red-500 italic">
                        {overallProgress === 100 ? 'Deep' : 'Synchronizing'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-px bg-white/5 border border-white/5 overflow-hidden rounded-[3rem]">
                {courseData.map((module, idx) => (
                  <motion.div 
                    key={module.id}
                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                    onClick={() => handleModuleSelect(module.id)}
                    className="bg-black p-10 flex flex-col md:flex-row md:items-center justify-between gap-8 cursor-pointer group"
                  >
                    <div className="flex items-start gap-8">
                      <span className="w-12 h-12 rounded-full bg-white text-black text-2xl font-black flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors duration-500">
                        {(idx + 1).toString().padStart(2, '0')}
                      </span>
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold group-hover:translate-x-2 transition-transform duration-500 text-white">
                            {module.title.split(': ')[1]}
                          </h3>
                          {currentModuleIndex >= idx && (
                            <span className={`px-2 py-0.5 text-[8px] font-bold uppercase tracking-widest rounded-full ${
                              currentModuleIndex > idx ? 'bg-red-900/20 text-red-400' : 'bg-white/10 text-white'
                            }`}>
                              {currentModuleIndex > idx ? 'Synchronized' : 'Active'}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-sm max-w-md">
                          {module.lessons[0].content.substring(0, 100)}...
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-all duration-500">
                        <ArrowUpRight className="w-5 h-5 text-gray-600 group-hover:text-white" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'lesson' && (
            <motion.div 
              key="lesson"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-screen-xl mx-auto px-6 grid lg:grid-cols-[300px_1fr] gap-16"
            >
              {/* Sidebar Navigation for Lessons */}
              <aside className="space-y-8 lg:sticky lg:top-32 h-fit">
                <div className="bg-black lg:bg-transparent p-6 lg:p-0 rounded-3xl border border-white/5 lg:border-none">
                  <button 
                    onClick={() => setView('modules')}
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white mb-10 transition-colors"
                  >
                    <ChevronLeft className="w-3 h-3" />
                    Back to The Archive
                  </button>
                  
                  {/* Progress Indicator */}
                  <div className="mb-10 space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-600">
                      <span>Phase Progress</span>
                      <span>{Math.round(((activeLessonIndex + 1) / activeModule.lessons.length) * 100)}%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${((activeLessonIndex + 1) / activeModule.lessons.length) * 100}%` }}
                        className="h-full bg-red-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 max-h-[400px] lg:max-h-none overflow-y-auto pr-2 custom-scrollbar">
                    <span className="text-[10px] font-bold text-red-500/50 uppercase tracking-widest block mb-4">
                      {activeModule.title.split(': ')[0]}
                    </span>
                    {activeModule.lessons.map((lesson, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveLessonIndex(idx);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-between group ${
                          activeLessonIndex === idx 
                            ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' 
                            : 'text-gray-500 hover:bg-white/5 hover:text-gray-200'
                        }`}
                      >
                        <span className="truncate mr-2">{idx + 1}. {lesson.title}</span>
                        {activeLessonIndex > idx && <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />}
                        {activeLessonIndex === idx && <PlayCircle className="w-4 h-4 text-white/50 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              <div className="space-y-12">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-red-900/20 text-red-400 text-[10px] font-bold uppercase tracking-widest rounded-full border border-red-500/20">
                      Fragment {activeLessonIndex + 1} of {activeModule.lessons.length}
                    </span>
                  </div>
                  <h2 className="text-5xl font-black tracking-tighter leading-tight text-white">
                    {activeLesson.title}
                  </h2>
                  <div className="h-1 w-20 bg-red-600" />
                </div>

                <div className="prose prose-xl prose-invert max-w-none">
                  <p className="text-xl text-gray-400 leading-relaxed font-medium">
                    {activeLesson.content}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  {activeLesson.steps && (
                    <div className="bg-white/5 rounded-3xl p-8 space-y-6 border border-white/5">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 text-red-500">
                        <Terminal className="w-4 h-4" />
                        Operation
                      </h4>
                      <ul className="space-y-4">
                        {activeLesson.steps.map((step, i) => (
                          <li key={i} className="flex gap-4 text-sm font-medium text-gray-400 items-baseline">
                            <span className="w-6 h-6 rounded-md bg-white text-black flex items-center justify-center font-black text-[10px] shrink-0">
                              0{i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-8">
                    {activeLesson.examples && (
                      <div className="border border-white/5 rounded-3xl p-8 space-y-4 bg-black">
                        <h4 className="text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 text-white">
                          <Eye className="w-4 h-4" />
                          Visual Manifest
                        </h4>
                        <div className="space-y-4">
                          {activeLesson.examples.map((ex, i) => (
                            <p key={i} className="text-sm font-bold italic text-gray-500 border-l-2 border-red-600 pl-4 py-2 bg-white/5">
                              "{ex}"
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeLesson.mistakes && (
                      <div className="bg-red-950/20 rounded-3xl p-8 space-y-4 border border-red-500/10">
                        <h4 className="text-[11px] font-bold uppercase tracking-widest text-red-400 flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          Detection Risks
                        </h4>
                        <ul className="space-y-2">
                          {activeLesson.mistakes.map((mistake, i) => (
                            <li key={i} className="text-xs font-bold text-red-300/80 flex gap-2">
                              <span>•</span>
                              {mistake}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex justify-between items-center">
                  <button 
                    onClick={() => {
                      if (activeLessonIndex > 0) setActiveLessonIndex(prev => prev - 1);
                    }}
                    disabled={activeLessonIndex === 0}
                    className="text-[11px] font-bold uppercase tracking-widest text-gray-600 hover:text-white disabled:opacity-0 transition-all"
                  >
                    Withdraw
                  </button>
                  
                  <button 
                    onClick={handleNext}
                    className="bg-white text-black px-10 py-4 rounded-full text-[11px] font-bold uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-3"
                  >
                    {activeLessonIndex < activeModule.lessons.length - 1 ? 'Next Fragment' : 'Next Phase'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'generator' && (
            <motion.div 
              key="generator"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-screen-xl mx-auto px-6"
            >
              <div className="grid lg:grid-cols-[1fr_400px] gap-12">
                <div className="bg-[#111111] rounded-[3rem] p-12 lg:p-16 text-white border border-white/5 relative overflow-hidden">
                  {/* Subtle Background Effect */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 blur-[100px] -mr-32 -mt-32" />
                  
                  <div className="space-y-16 relative z-10">
                    <div className="space-y-6">
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-500/10 text-red-400 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border border-red-500/20">
                        <Terminal className="w-3 h-3" />
                        System Generator
                      </div>
                      <h1 className="text-7xl font-black tracking-tighter leading-none text-white">The<br />Factory</h1>
                      <p className="text-xl text-gray-400 font-medium max-w-lg leading-relaxed">
                        Synthesize ultra-realistic prompts for Severance, Kling, Runway, or Luma. Forget the UI, focus on the methodology.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
                      {promptGeneratorSystem.variables.map((v, i) => (
                        <div key={i} className="space-y-4 group">
                          <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest flex justify-between group-focus-within:text-red-500 transition-colors">
                            {v.name}
                            <span className="text-[8px] text-gray-800 tracking-normal">Unlocked</span>
                          </label>
                          <input 
                            type="text"
                            list={`list-${i}`}
                            value={generatorSelections[v.name]}
                            onChange={(e) => setGeneratorSelections(prev => ({ ...prev, [v.name]: e.target.value }))}
                            placeholder={`Define ${v.name.toLowerCase()}...`}
                            className="w-full bg-transparent border-b border-white/10 py-4 text-xl font-bold focus:border-red-600 outline-none transition-all placeholder:text-gray-800 text-white"
                          />
                          <datalist id={`list-${i}`}>
                            {v.options.map((opt, j) => (
                              <option key={j} value={opt} />
                            ))}
                          </datalist>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-6 pt-8">
                      <button 
                        onClick={handleRefine}
                        disabled={isRefining}
                        className={`flex items-center gap-3 px-8 py-4 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all ${isRefining ? 'bg-red-900/50 text-red-300 animate-pulse' : 'bg-red-600 text-white hover:bg-red-700 hover:scale-105 active:scale-95'}`}
                      >
                        {isRefining ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Refining via Archive...
                          </>
                        ) : (
                          <>
                            <Zap className="w-4 h-4" />
                            Refine with AI
                          </>
                        )}
                      </button>

                      {customPrompt && (
                        <button 
                          onClick={() => setCustomPrompt(null)}
                          className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-red-500 hover:text-red-400 transition-all underline underline-offset-8"
                        >
                          Reset to Formula
                        </button>
                      )}

                      <div className="h-4 w-px bg-white/10 hidden sm:block" />

                      <button 
                        onClick={handleRandomize}
                        className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-all underline underline-offset-8"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Scramble Data
                      </button>
                      <button 
                        onClick={() => {
                          setGeneratorSelections(Object.fromEntries(promptGeneratorSystem.variables.map(v => [v.name, ''])));
                          setCustomPrompt(null);
                        }}
                        className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-all underline underline-offset-8"
                      >
                        <X className="w-4 h-4" />
                        Wipe Inputs
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/10 sticky top-32">
                    <div className="flex justify-between items-center mb-10">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">Decoded Method Prompt</span>
                      <button 
                        onClick={handleCopy}
                        className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors text-gray-500"
                      >
                        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Captured' : 'Capture'}
                      </button>
                    </div>
                    <div className="relative group">
                      <textarea 
                        readOnly
                        value={generatedPrompt}
                        className="w-full bg-transparent text-xl font-bold leading-relaxed mb-12 selection:bg-red-600/30 resize-none outline-none border-none h-64 text-white/90 placeholder:text-gray-800 font-mono"
                      />
                      <div className="absolute -bottom-6 left-0 text-[10px] font-black uppercase tracking-[0.2em] text-red-600 flex items-center gap-2">
                        <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                        Platform Ready
                      </div>
                    </div>
                    <div className="pt-14 border-t border-white/5 space-y-6">
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-gray-600 italic">Method Verification</h5>
                      <div className="space-y-4">
                        {promptGeneratorSystem.checklist.slice(0, 3).map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <Check className="w-3 h-3 text-red-600 mt-1" />
                            <p className="text-[10px] font-bold text-gray-500 leading-relaxed uppercase tracking-tighter">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {promptHistory.length > 0 && (
                    <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/10">
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-gray-700 mb-6 font-black">History Log</h5>
                      <div className="space-y-4">
                        {promptHistory.map((h, i) => (
                          <div key={i} className="group cursor-pointer" onClick={() => {
                            navigator.clipboard.writeText(h);
                            setCopied(true);
                            setTimeout(() => setCopied(false), 2000);
                          }}>
                            <p className="text-[9px] text-gray-600 line-clamp-2 group-hover:text-red-400 transition-colors font-mono">
                              {h}
                            </p>
                            <div className="h-px w-full bg-white/5 mt-4" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {view === 'capstone' && (
            <motion.div 
              key="capstone"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="max-w-screen-xl mx-auto px-6 space-y-20"
            >
              <div className="max-w-3xl mx-auto text-center space-y-8">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.3em] text-red-500">The Final Proof</span>
                <h1 className="text-7xl sm:text-8xl font-black tracking-tighter leading-[0.9] text-white">
                  {capstoneProject.title}
                </h1>
                <p className="text-2xl text-gray-500 font-medium leading-relaxed">
                  {capstoneProject.description}
                </p>
              </div>

              <div className="grid lg:grid-cols-[1fr_450px] gap-16">
                <div className="space-y-12">
                  <div className="grid sm:grid-cols-2 gap-8">
                    {capstoneProject.requirements.map((req, i) => (
                      <div key={i} className="bg-black border border-white/5 p-8 rounded-[2rem] space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-bold">
                            {i + 1}
                          </span>
                          <h4 className="text-lg font-bold text-white">{req.split(' (')[0]}</h4>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                          {req.includes('(') ? req.split('(')[1].replace(')', '') : 'Integrate the secret methodology.'}
                        </p>
                        <textarea 
                          placeholder={`Document ${req.split(' (')[0].toLowerCase()}...`}
                          value={capstoneBrief[req] || ''}
                          onChange={(e) => setCapstoneBrief(prev => ({ ...prev, [req]: e.target.value }))}
                          className="w-full bg-white/5 border-none rounded-2xl p-4 text-sm font-medium focus:ring-2 ring-red-600/20 transition-all h-32 resize-none text-white outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="bg-white/5 backdrop-blur-xl rounded-[3rem] p-10 sticky top-32 space-y-10 border border-white/5">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-red-500">Production Archive</span>
                      <h3 className="text-3xl font-black tracking-tight text-white">Project: The Method</h3>
                    </div>
                    
                    <div className="space-y-6 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                      {capstoneProject.requirements.map((req, i) => (
                        <div key={i} className="space-y-2">
                          <h5 className="text-[10px] font-bold uppercase tracking-widest text-gray-700 font-black">{req.split(' (')[0]}</h5>
                          <p className="text-sm font-medium leading-relaxed text-gray-400">
                            {capstoneBrief[req] || <span className="text-gray-950 italic">Waiting for synchronization...</span>}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <button 
                        onClick={() => {
                          const briefText = capstoneProject.requirements.map(req => `${req.split(' (')[0]}: ${capstoneBrief[req] || 'N/A'}`).join('\n\n');
                          navigator.clipboard.writeText(briefText);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        }}
                        className="w-full bg-red-600 text-white py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-xl shadow-red-900/20"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Archive Captured' : 'Capture Production Archive'}
                      </button>
                      <div className="text-center">
                        <p className="text-[10px] font-bold text-gray-700 uppercase tracking-widest">You don't need Sora. You needed the method.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-20 border-t border-white/5 bg-black/50">
        <div className="max-w-screen-xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white">
              <Camera className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600 italic">The Archive | Realism Method</span>
          </div>
          <div className="flex gap-10">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-800">You don't need Sora. You needed the method.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
