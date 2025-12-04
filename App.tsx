import React, { useState } from 'react';
import { PromptInput } from './components/PromptInput';
import { ResultDisplay } from './components/ResultDisplay';
import { optimizePrompt } from './services/geminiService';
import { OptimizationFramework, OptimizationResponse } from './types';
import { Layers } from 'lucide-react';

export default function App() {
  const [rawPrompt, setRawPrompt] = useState("");
  const [framework, setFramework] = useState<OptimizationFramework>(OptimizationFramework.AUTO);
  const [result, setResult] = useState<OptimizationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!rawPrompt.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await optimizePrompt(rawPrompt, framework);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "优化提示词时出错了。");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-brand-500 selection:text-white pb-12">
      
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-900/10 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/10 rounded-full blur-[128px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-brand-600 p-2 rounded-lg">
               <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">Prompt Architect AI</h1>
              <p className="text-xs text-slate-500 font-mono">CO-STAR & BROKE Frameworks</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs font-mono text-slate-500">
             <span className="flex items-center gap-1.5">
               <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
               Gemini 2.5 Flash
             </span>
             <span className="text-slate-700">|</span>
             <span>System 2 深度推理</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-8">
        
        {error && (
          <div className="mb-8 p-4 rounded-xl bg-red-900/20 border border-red-900/50 text-red-200 flex items-center gap-3">
             <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
             {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-140px)]">
          {/* Left Column: Input */}
          <div className="h-full">
            <PromptInput 
              value={rawPrompt}
              onChange={setRawPrompt}
              selectedFramework={framework}
              onFrameworkChange={setFramework}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>

          {/* Right Column: Result */}
          <div className="h-full min-h-[500px]">
            <ResultDisplay result={result} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
}