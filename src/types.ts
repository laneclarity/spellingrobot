/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StudentProfile {
  id: string;
  name: string;
  avatarUrl: string;
  grade: string;
  xp: number;
  level: number;
  pin: string;
}

export interface WordItem {
  id: string;
  word: string;
  definition?: string;
  sentence?: string;
}

export interface WordList {
  id: string;
  title: string;
  category: string;
  icon: string; // e.g. "description", "history_edu", "science"
  words: WordItem[];
}

export interface ActivityItem {
  id: string;
  studentName: string;
  studentAvatar: string;
  type: 'completed_list' | 'award' | 'report';
  title: string;
  timeAgo: string;
  details: string;
  badge?: string;
  score?: string;
  xpEarned?: number;
}

export interface TestAttemptWord {
  word: string;
  userTyped: string;
  isCorrect: boolean;
  correctWord: string;
}

export interface TestSession {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  listId: string;
  listTitle: string;
  score: number;
  totalWords: number;
  timeSpent: string; // MM:SS
  streak: number;
  date: string;
  accuracy: number; // percentage
  attempts: TestAttemptWord[];
}

export type AppScreen =
  | 'LANDING'
  | 'PROFILE_SELECT'
  | 'PARENT_PIN'
  | 'PARENT_DASHBOARD'
  | 'UPLOAD_SPELLING'
  | 'ASSIGN_TEST'
  | 'STUDENT_READY'
  | 'SPELLING_TEST'
  | 'LEVEL_COMPLETE'
  | 'RESULTS_SUMMARY';
