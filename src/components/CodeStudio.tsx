import React, { useState } from 'react';
import { SavedItem } from '../types';
import { Code2, Sparkles, Copy, Check, Bookmark, RefreshCw, AlertCircle, Terminal } from 'lucide-react';

interface CodeStudioProps {
  onSaveItem: (item: Omit<SavedItem, 'id' | 'timestamp'>) => void;
}

export const CodeStudio: React.FC<CodeStudioProps> = ({ onSaveItem }) => {
  const [codeTask, setCodeTask] = useState('refactor');
  const [language, setLanguage] = useState('TypeScript');
  const [sourceCode, setSourceCode] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleRunCodeAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceCode.trim() || loading) return;

    setLoading(true);
    setError(null);
    setResult('');

    try {
      const prompt = `Perform a ${codeTask} task on the following ${language} code. Provide clean, production-ready code with explanations of changes and optimizations.\n\n\`\`\`${language.toLowerCase()}\n${sourceCode}\n\`\`\``;

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'gemini-4-neon',
          contents: prompt,
          systemInstruction: 'You are an elite senior software architect and code reviewer.',
          thinkingLevel: 'HIGH'
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to process code');
      }

      setResult(data.text);
    } catch (err: any) {
      setError(err.message || 'Error processing code');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">AI Code Assistant & Refactor Studio</h1>
            <p className="text-xs text-slate-400">Refactor, debug, optimize, and document code with advanced reasoning models</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Code Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col h-[600px]">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>Source Input</span>
            </h2>

            <div className="flex items-center space-x-3">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl px-3 py-1.5 font-medium focus:outline-none"
              >
                <option value="TypeScript">TypeScript</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Python">Python</option>
                <option value="React / JSX">React / JSX</option>
                <option value="SQL">SQL</option>
                <option value="Go">Go</option>
              </select>

              <select
                value={codeTask}
                onChange={(e) => setCodeTask(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl px-3 py-1.5 font-medium focus:outline-none"
              >
                <option value="refactor">Refactor & Optimize</option>
                <option value="debug">Find Bugs & Fix</option>
                <option value="explain">Explain Code</option>
                <option value="tests">Generate Unit Tests</option>
              </select>
            </div>
          </div>

          <textarea
            value={sourceCode}
            onChange={(e) => setSourceCode(e.target.value)}
            placeholder={`// Paste your ${language} code here...\nfunction calculateMetrics(data: any[]) {\n  return data.map(item => item.value * 2);\n}`}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
          />

          <button
            onClick={handleRunCodeAI}
            disabled={!sourceCode.trim() || loading}
            className="mt-4 w-full py-3 px-4 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-cyan-600/30 flex items-center justify-center space-x-2 disabled:opacity-50 transition-all text-sm"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{loading ? 'Analyzing Code...' : `Run AI Code ${codeTask.charAt(0).toUpperCase() + codeTask.slice(1)}`}</span>
          </button>
        </div>

        {/* Output Code Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col h-[600px]">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">AI Analysis & Output</h2>
            {result && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  onClick={() => onSaveItem({
                    type: 'code',
                    title: `Code ${codeTask}: ${language}`,
                    content: result,
                    meta: `Language: ${language}`
                  })}
                  className="px-3 py-1.5 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 border border-cyan-500/30 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-colors"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 text-xs font-mono leading-relaxed whitespace-pre-wrap">
            {error ? (
              <div className="flex items-center space-x-2 text-red-400 font-sans">
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            ) : loading ? (
              <div className="h-full flex flex-col items-center justify-center space-y-3 text-slate-400 font-sans">
                <RefreshCw className="w-8 h-8 animate-spin text-cyan-500" />
                <p className="text-xs">Running advanced code reasoning on Gemini 4 Neon...</p>
              </div>
            ) : result ? (
              result
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-600 text-center space-y-2 font-sans">
                <Code2 className="w-10 h-10 stroke-1 text-slate-700" />
                <p>Paste your code on the left and click Run AI Code to refactor or debug.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
