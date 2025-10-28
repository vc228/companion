export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface NewellTextRequest {
  project_id: string;
  prompt: string;
  model?: string;
  max_tokens?: number;
  temperature?: number;
  inject_branding?: boolean;
}
