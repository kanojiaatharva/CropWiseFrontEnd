
export interface NavLink {
  name: string;
  path: string;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export interface DiseaseAnalysis {
  disease: string;
  description: string;
  causes: string[];
  recommendations: string[];
}
