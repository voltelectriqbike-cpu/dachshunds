import React, { useState } from 'react';
import { PromptTemplate, ActiveTab } from '../types';
import { BookOpen, Search, Copy, Check, Sparkles } from 'lucide-react';

interface PromptLibraryProps {
  setActiveTab: (tab: ActiveTab) => void;
}

const templates: PromptTemplate[] = [
  {
    id: '1',
    title: 'SaaS Product Architecture Review',
    category: 'Analysis',
    description: 'Deep architectural assessment of microservices, databases, and scalability bottlenecks.',
    prompt: 'Act as a principal cloud architect. Review the following system design requirements for a high-throughput SaaS application and identify potential bottlenecks in latency, database concurrency, and security. Provide concrete mitigation strategies.'
  },
  {
    id: '2',
    title: 'Viral Social Media Campaign Generator',
    category: 'Marketing',
    description: 'Create a 5-part multi-platform social media campaign with engaging hooks and CTAs.',
    prompt: 'Create a high-impact 5-part social media launch campaign (Twitter/X thread and LinkedIn post) for a new AI productivity tool. Focus on pain points of manual repetitive tasks and highlight time-saving benefits.'
  },
  {
    id: '3',
    title: 'React Custom Hook Optimization',
    category: 'Coding',
    description: 'Refactor React custom hooks for optimal memoization and clean state management.',
    prompt: 'Review and refactor the following React custom hook to eliminate unnecessary re-renders, optimize useEffect dependencies, and ensure strict TypeScript safety.'
  },
  {
    id: '4',
    title: 'Executive Strategic Summary',
    category: 'Writing',
    description: 'Condense complex research or business reports into executive-ready bullet points.',
    prompt: 'Act as an executive chief of staff. Synthesize the following research data into a high-impact executive summary featuring key findings, risk analysis, and recommended strategic action items.'
  },
  {
    id: '5',
    title: 'Sci-Fi World Building & Lore',
    category: 'Creative',
    description: 'Develop rich futuristic worlds, factions, and interstellar lore for creative stories.',
    prompt: 'Develop an intricate science fiction world set in the year 2350, focusing on a subterranean orbital colony and political factions competing for quantum energy resources.'
  },
];

export const PromptLibrary: React.FC<PromptLibraryProps> = ({ setActiveTab }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['All', 'Writing', 'Coding', 'Marketing', 'Analysis', 'Creative'];

  const filtered = templates.filter(t => {
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopy = (prompt: string, id: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Expert Prompt Library</h1>
            <p className="text-xs text-slate-400">Curated high-performance prompts for engineering, marketing, and creation</p>
          </div>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prompts..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex overflow-x-auto space-x-2 pb-4 mb-4 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((t) => (
          <div key={t.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-all">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full font-medium">
                  {t.category}
                </span>
                <span className="text-xs text-slate-500 font-mono">ID: #{t.id}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-1">{t.title}</h3>
              <p className="text-xs text-slate-400 mb-4">{t.description}</p>
              
              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-xs text-slate-300 font-mono line-clamp-3 mb-4">
                {t.prompt}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => handleCopy(t.prompt, t.id)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium flex items-center space-x-1.5 transition-colors"
              >
                {copiedId === t.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === t.id ? 'Copied Prompt' : 'Copy Prompt'}</span>
              </button>

              <button
                onClick={() => setActiveTab('chat')}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-medium flex items-center space-x-1.5 shadow-md shadow-indigo-600/30 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Use in Chat</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
