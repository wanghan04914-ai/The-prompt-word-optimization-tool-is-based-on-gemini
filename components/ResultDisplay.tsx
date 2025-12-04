import React, { useState } from 'react';
import { OptimizationResponse } from '../types';
import { BrainCircuit, CheckCircle2, Copy, Check, Terminal } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ResultDisplayProps {
  result: OptimizationResponse | null;
  isLoading: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (result?.optimized_prompt) {
      navigator.clipboard.writeText(result.optimized_prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-900/50 border border-slate-800 rounded-2xl border-dashed">
        <div className="relative">
          <div className="absolute inset-0 bg-brand-500/20 blur-xl rounded-full animate-pulse"></div>
          <BrainCircuit className="w-16 h-16 text-brand-500 relative z-10 animate-bounce" />
        </div>
        <h3 className="mt-6 text-xl font-medium text-white">正在分析意图...</h3>
        <p className="text-slate-400 mt-2 text-center max-w-md">
          正在应用架构模式重构您的请求...
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-900 border border-slate-800 rounded-2xl opacity-60">
        <Terminal className="w-16 h-16 text-slate-700 mb-4" />
        <p className="text-slate-500 font-medium">准备优化</p>
        <p className="text-slate-600 text-sm mt-2">请在左侧输入您的提示词以开始。</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full gap-6 overflow-y-auto pr-2">
      
      {/* Thought Process Card */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="px-5 py-3 bg-indigo-950/30 border-b border-indigo-900/30 flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-bold text-indigo-200 uppercase tracking-wide">架构分析 (Architectural Analysis)</h3>
        </div>
        <div className="p-5 text-slate-300 text-sm leading-relaxed">
           {result.thought_process}
        </div>
      </div>

      {/* Main Result Card */}
      <div className="bg-slate-900 rounded-2xl border border-brand-900/50 ring-1 ring-brand-500/20 overflow-hidden shadow-xl flex flex-col relative group">
        <div className="px-5 py-3 bg-brand-950/30 border-b border-brand-900/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <h3 className="text-sm font-bold text-brand-100 uppercase tracking-wide">优化后的超级提示词 (Super-Prompt)</h3>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-500/10 hover:bg-brand-500/20 text-brand-300 text-xs font-medium transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? '已复制' : '复制'}
          </button>
        </div>
        
        <div className="p-6 bg-slate-950 font-mono text-sm text-slate-300 overflow-x-auto">
          <ReactMarkdown
             components={{
                p: ({node, ...props}) => <p className="mb-4 last:mb-0 leading-relaxed" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc pl-4 mb-4 space-y-1" {...props} />,
                ol: ({node, ...props}) => <ol className="list-decimal pl-4 mb-4 space-y-1" {...props} />,
                h1: ({node, ...props}) => <h1 className="text-lg font-bold text-white mb-3 mt-4" {...props} />,
                h2: ({node, ...props}) => <h2 className="text-base font-bold text-white mb-2 mt-3" {...props} />,
                h3: ({node, ...props}) => <h3 className="text-sm font-bold text-white mb-2 mt-2" {...props} />,
                code: ({node, ...props}) => <code className="bg-slate-800 px-1 py-0.5 rounded text-brand-200" {...props} />,
             }}
          >
            {result.optimized_prompt}
          </ReactMarkdown>
        </div>
      </div>

      {/* Enhancements Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="px-5 py-3 bg-slate-800/50 border-b border-slate-800 flex items-center gap-2">
           <CheckCircle2 className="w-4 h-4 text-emerald-500" />
           <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wide">优化详情 (Optimization Details)</h3>
        </div>
        <div className="divide-y divide-slate-800/50">
          {result.enhancements.map((enhancement, index) => (
            <div key={index} className="px-5 py-3 flex items-start gap-3 hover:bg-slate-800/20 transition-colors">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-[10px] font-medium text-slate-400">
                {index + 1}
              </span>
              <p className="text-sm text-slate-400">{enhancement}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};