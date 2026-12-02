import React, { useState } from 'react';
import { SavedItem } from '../types';
import { FileText, Sparkles, Copy, Check, Bookmark, RefreshCw, Send, AlertCircle } from 'lucide-react';

interface ContentStudioProps {
  onSaveItem: (item: Omit<SavedItem, 'id' | 'timestamp'>) => void;
}

export const ContentStudio: React.FC<ContentStudioProps> = ({ onSaveItem }) => {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState('Blog Post');
  const [tone, setTone] = useState('Professional & Engaging');
  const [length, setLength] = useState('Medium (~500 words)');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || loading) return;

    setLoading(true);
    setError(null);
    setResult('');

    try {
      const prompt = `Write a high-quality ${contentType} about "${topic}". Tone should be ${tone}. Length: ${length}. Format with clear headings, engaging introduction, and impactful conclusion.`;

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'gemini-4-hydrogen',
          contents: prompt,
          systemInstruction: 'You are an elite copywriter and content strategist.',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate content');
      }

      setResult(data.text);
    } catch (err: any) {
      setError(err.message || 'Error generating content');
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
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-violet-500/10 text-violet-400 border border-violet-500/20">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Content & Copywriting Studio</h1>
            <p className="text-xs text-slate-400">Generate professional blog posts, marketing copy, and essays instantly</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Content Type</label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            >
              <option value="Blog Post">Blog Post</option>
              <option value="Marketing Email">Marketing Email</option>
              <option value="Social Media Thread">Social Media Thread (Twitter/LinkedIn)</option>
              <option value="Product Description">Product Description</option>
              <option value="Essay / Article">Essay / Article</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Topic / Keywords</label>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. The future of autonomous electric vehicles and urban mobility in 2030..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Tone & Voice</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            >
              <option value="Professional & Engaging">Professional & Engaging</option>
              <option value="Casual & Friendly">Casual & Friendly</option>
              <option value="Persuasive & Sales-driven">Persuasive & Sales-driven</option>
              <option value="Witty & Humorous">Witty & Humorous</option>
              <option value="Authoritative & Academic">Authoritative & Academic</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Length</label>
            <select
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            >
              <option value="Short (~250 words)">Short (~250 words)</option>
              <option value="Medium (~500 words)">Medium (~500 words)</option>
              <option value="Detailed (~1000 words)">Detailed (~1000 words)</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!topic.trim() || loading}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 disabled:opacity-50 transition-all"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            <span>{loading ? 'Generating Content...' : 'Generate Content'}</span>
          </button>
        </div>

        {/* Output Panel */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col h-[600px]">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Generated Output</h2>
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
                    type: 'content',
                    title: `${contentType}: ${topic.slice(0, 30)}...`,
                    content: result,
                    meta: `Tone: ${tone}`
                  })}
                  className="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 border border-indigo-500/30 rounded-lg text-xs font-medium flex items-center space-x-1.5 transition-colors"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-950/60 border border-slate-800 rounded-xl p-5 text-slate-200 text-sm leading-relaxed font-sans whitespace-pre-wrap">
            {error ? (
              <div className="flex items-center space-x-2 text-red-400">
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            ) : loading ? (
              <div className="h-full flex flex-col items-center justify-center space-y-3 text-slate-400">
                <RefreshCw className="w-8 h-8 animate-spin text-indigo-500" />
                <p className="text-xs">Crafting your professional {contentType.toLowerCase()}...</p>
              </div>
            ) : result ? (
              result
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center space-y-2">
                <FileText className="w-10 h-10 stroke-1" />
                <p>Configure your content type and topic on the left, then click Generate.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
