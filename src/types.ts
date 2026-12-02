export type ActiveTab = 'chat' | 'content' | 'code' | 'image' | 'prompts' | 'saved';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface SavedItem {
  id: string;
  type: 'chat' | 'content' | 'code' | 'image';
  title: string;
  content: string;
  meta?: string;
  timestamp: number;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: 'Writing' | 'Coding' | 'Marketing' | 'Analysis' | 'Creative';
  prompt: string;
  description: string;
}
