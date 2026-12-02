import React, { useState, useEffect } from 'react';
import { ActiveTab, SavedItem } from './types';
import { Navbar } from './components/Navbar';
import { ChatStudio } from './components/ChatStudio';
import { ContentStudio } from './components/ContentStudio';
import { CodeStudio } from './components/CodeStudio';
import { ImageStudio } from './components/ImageStudio';
import { PromptLibrary } from './components/PromptLibrary';
import { SavedLibrary } from './components/SavedLibrary';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() => {
    try {
      const local = localStorage.getItem('omnimind_saved_items');
      return local ? JSON.parse(local) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('omnimind_saved_items', JSON.stringify(savedItems));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [savedItems]);

  const handleSaveItem = (item: Omit<SavedItem, 'id' | 'timestamp'>) => {
    const newItem: SavedItem = {
      ...item,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    setSavedItems(prev => [newItem, ...prev]);
  };

  const handleDeleteItem = (id: string) => {
    setSavedItems(prev => prev.filter(i => i.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all saved items?')) {
      setSavedItems([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} savedCount={savedItems.length} />

      <main className="flex-1 pb-12">
        {activeTab === 'chat' && <ChatStudio onSaveItem={handleSaveItem} />}
        {activeTab === 'content' && <ContentStudio onSaveItem={handleSaveItem} />}
        {activeTab === 'code' && <CodeStudio onSaveItem={handleSaveItem} />}
        {activeTab === 'image' && <ImageStudio onSaveItem={handleSaveItem} />}
        {activeTab === 'prompts' && <PromptLibrary setActiveTab={setActiveTab} />}
        {activeTab === 'saved' && (
          <SavedLibrary
            savedItems={savedItems}
            onDeleteItem={handleDeleteItem}
            onClearAll={handleClearAll}
          />
        )}
      </main>
    </div>
  );
}
