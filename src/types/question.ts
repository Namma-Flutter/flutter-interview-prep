export interface Question {
  id: number;
  question: string;
  answer: string;
  categories: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  hasCode: boolean;
  hasLinks: boolean;
  resources: (string | { title: string; url: string })[];
}

export interface Category {
  name: string;
  count: number;
  slug: string;
  description: string;
}

export interface Resource {
  title: string;
  url: string;
  description: string;
}

export interface QuestionsData {
  questions: Question[];
  categories: Category[];
  resources: Resource[];
  metadata: {
    totalQuestions: number;
    lastUpdated: string;
    version: string;
  };
}
