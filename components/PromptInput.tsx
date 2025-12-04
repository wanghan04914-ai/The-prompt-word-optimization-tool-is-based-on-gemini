import React from 'react';
import { FRAMEWORKS } from '../constants';
import { OptimizationFramework } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';

interface PromptInputProps {
  value: string;
  onChange: (val: string) => void;
  selectedFramework: OptimizationFramework;
  onFrameworkChange: (fw: OptimizationFramework) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  value,
  onChange,
  selectedFramework,
  onFrameworkChange,
  onSubmit,
  isLoading
}) => {
  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      <div className="p-6 border-b border-slate-800 bg-slate-900/50">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-500" />
          输入配置 (Input Configuration)
        </h2>
        <p className="text-slate-400 text-sm mt-1">定义您的原始想法并选择优化策略。</p>
      </div>

      <div className="p-6 flex-1 flex flex-col gap-6 overflow-y-auto">
        {/* Framework Selector */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            优化框架 (Optimization Framework)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                onClick={() => onFrameworkChange(fw.id)}
                className={`relative p-3 rounded-xl border text-left transition-all duration-200 ${
                  selectedFramework === fw.id
                    ? 'bg-brand-900/20 border-brand-500 ring-1 ring-brand-500'
                    : 'bg-slate-800/50 border-slate-700 hover:border-slate-600 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{fw.icon}</span>
                  <span className={`font-medium ${selectedFramework === fw.id ? 'text-brand-400' : 'text-slate-200'}`}>
                    {fw.label}
                  </span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {fw.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Text Area */}
        <div className="flex-1 flex flex-col space-y-3 min-h-[200px]">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            原始提示词 (Raw Prompt)
          </label>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="例如：为我的新咖啡店写一封营销邮件..."
            className="flex-1 w-full bg-slate-950 p-4 rounded-xl border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 resize-none font-mono text-sm leading-relaxed"
          />
        </div>
      </div>

      <div className="p-6 border-t border-slate-800 bg-slate-900/50">
        <button
          onClick={onSubmit}
          disabled={!value.trim() || isLoading}
          className={`w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
            !value.trim() || isLoading
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-lg shadow-brand-900/20 hover:shadow-brand-500/20 active:scale-[0.98]'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              正在构建...
            </>
          ) : (
            <>
              优化提示词 <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};