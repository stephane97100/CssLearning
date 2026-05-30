/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed index
  explanation: string;
}

export interface CSSLesson {
  id: string;
  title: string;
  part: string; // "Partie 1", "Partie 2", etc.
  content: string; // Markdown formatted description
  order: number;
  questions: QuizQuestion[];
  updatedAt?: string;
}

export interface UserProgress {
  lessonId: string;
  completed: boolean;
  score: number; // Correct answers out of total (e.g. 5)
  validatedAt: string; // ISO string
}

export interface UserProfile {
  uid: string;
  email: string;
  role: 'student' | 'admin';
  createdAt: string;
}
