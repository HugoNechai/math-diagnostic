export type Topic =
  | 'algebra'
  | 'equations'
  | 'geometry'
  | 'trigonometry'
  | 'functions';

export interface Question {
  id: number;
  topic: Topic;
  difficulty: 1 | 2 | 3;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Answer {
  questionId: number;
  selectedAnswer: number;
}

export interface TopicResult {
  topic: Topic;
  correct: number;
  total: number;
  percentage: number;
  status: 'strong' | 'medium' | 'weak';
}

export interface DiagnosticResult {
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  topics: TopicResult[];
  weakTopics: Topic[];
}