import React, { useState } from 'react';
import { SavedItem } from '../types';
import { Sparkles, Download, Bookmark, RefreshCw, AlertCircle, Image as ImageIcon, Wand2 } from 'lucide-react';

interface ImageStudioProps {
  onSaveItem: (item: Omit<SavedItem, 'id' | 'timestamp'>) => void;
}

export const ImageStudio: React.FC<ImageStudioProps> = ({ onSaveItem }) => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError(null);
    setImageUrl(null);
    setDescription(null);

    try {
      const res = await fetch('/api/gemini/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          aspectRatio,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate image');
      }

      if (data.imageUrl) {
        setImageUrl(data.imageUrl);
      }
      if (data.text) {
        setDescription(data.text);
      }
    } catch (err: any) {
      setError(err.message || 'Error generating image');
    } finally {
      setLoading(false);
    }
  };

  const handleEnhancePrompt = () => {
    if (!prompt.trim()) return;
    setPrompt(prev => `Cinematic photorealistic 8k resolution, highly detailed lighting, masterpiece: ${prev}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20">
            <ImageIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">AI Image Generation Studio</h1>
            <p className="text-xs text-slate-400">Generate stunning photorealistic artwork, illustrations, and design concepts</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Image Prompt</label>
              <button
                type="button"
                onClick={handleEnhancePrompt}
                className="text-xs text-pink-400 hover:text-pink-300 flex items-center space-x-1"
                title="Enhance Prompt for Cinematic Quality"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Enhance</span>
              </button>
            </div>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A futuristic cyberpunk city with neon holograms reflecting in rain puddles, cinematic lighting..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">Aspect Ratio</label>
            <div className="grid grid-cols-3 gap-2">
              {['1:1', '16:9', '9:16', '4:3', '3:4'].map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setAspectRatio(ratio)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                    aspectRatio === ratio
                      ? 'bg-pink-600 border-pink-500 text-white shadow-md shadow-pink-600/30'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || loading}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-semibold rounded-xl shadow-lg shadow-pink-600/30 flex items-center justify-center space-x-2 disabled:opacity-50 transition-all"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            <span>{loading ? 'Creating Artwork...' : 'Generate Image'}</span>
          </button>
        </div>

        {/* Display Image Panel */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col items-center justify-center min-h-[500px]">
          {error ? (
            <div className="flex items-center space-x-2 text-red-400 text-sm">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          ) : loading ? (
            <div className="flex flex-col items-center justify-center space-y-3 text-slate-400">
              <RefreshCw className="w-10 h-10 animate-spin text-pink-500" />
              <p className="text-sm font-medium">Generating your masterpiece with Gemini Image model...</p>
            </div>
          ) : imageUrl ? (
            <div className="w-full flex flex-col items-center space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl max-h-[450px]">
                <img src={imageUrl} alt={prompt} className="object-contain max-h-[450px] w-full" />
              </div>

              <div className="flex items-center space-x-3 w-full justify-between px-2">
                <p className="text-xs text-slate-400 truncate max-w-[60%]">Prompt: {prompt}</p>
                <div className="flex items-center space-x-2">
                  <a
                    href={imageUrl}
                    download="omnimind-artwork.png"
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium flex items-center space-x-1.5 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </a>
                  <button
                    onClick={() => onSaveItem({
                      type: 'image',
                      title: `Image: ${prompt.slice(0, 30)}...`,
                      content: imageUrl,
                      meta: `Aspect Ratio: ${aspectRatio}`
                    })}
                    className="px-3 py-2 bg-pink-600/20 hover:bg-pink-600/30 text-pink-400 border border-pink-500/30 rounded-xl text-xs font-medium flex items-center space-x-1.5 transition-colors"
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            </div>
          ) : description ? (
            <div className="text-slate-200 text-sm p-4 bg-slate-950 rounded-xl border border-slate-800 max-w-md text-center">
              {description}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-500 text-center space-y-3">
              <ImageIcon className="w-12 h-12 stroke-1 text-slate-700" />
              <p className="text-sm">Describe your vision on the left and click Generate Image.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
