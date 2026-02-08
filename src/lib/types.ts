export interface Parent {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  children: string[]; // child profile IDs
}

export interface ChildProfile {
  id: string;
  parentId: string;
  nickname: string;
  grade: number; // 1-6
  className?: string;
  inviteCode: string;
  avatarEmoji: string;
}

export type QuestionType = "multiple_choice" | "fill_blank" | "open_response";
export type QuestionCategory = "academic" | "emotional";
export type AcademicSubject = "math" | "language_arts" | "geography" | "general_knowledge";

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  category: QuestionCategory;
  subject?: AcademicSubject;
  type: QuestionType;
  prompt: string;
  story?: string; // story context for academic questions
  options?: QuestionOption[];
  gradeLevel: number;
}

export interface StudentResponse {
  questionId: string;
  answer: string; // selected option ID, text input, or open response
  timestamp: number;
}

export interface DailyEntry {
  id: string;
  childId: string;
  date: string; // YYYY-MM-DD
  responses: StudentResponse[];
  completedAt?: number;
}

export type EmotionalState = "positive" | "neutral" | "low_energy";

export interface LearningObservation {
  subject: string;
  observation: string;
  smooth: boolean;
}

export interface DailyReport {
  id: string;
  childId: string;
  childNickname: string;
  date: string;
  emotionalState: EmotionalState;
  emotionalSummary: string;
  learningObservations: LearningObservation[];
  suggestions: string[];
  generatedAt: number;
}

export interface ClassContext {
  totalStudents: number;
  completedToday: number;
  classmates: { nickname: string; completed: boolean }[];
  answerDistribution: { questionIndex: number; summary: string }[];
}
