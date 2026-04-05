export type UserRole = "student" | "teacher" | "admin";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  school_name: string | null;
  avatar_url: string | null;
  created_at: string;
}

export interface Lesson {
  id: string;
  teacher_id: string;
  title: string;
  description: string;
  subject: string;
  class_level: string;
  thumbnail_url: string | null;
  video_url: string | null;
  transcript: string | null;
  ai_summary: string | null;
  created_at: string;
  teacher?: Profile;
}

export interface Subtitle {
  id: string;
  lesson_id: string;
  start_time: number;
  end_time: number;
  text: string;
  simplified_text: string | null;
}

export interface VocabularyTerm {
  id: string;
  lesson_id: string;
  term: string;
  meaning: string;
  sign_media_url: string | null;
}

export interface Quiz {
  id: string;
  lesson_id: string;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: "a" | "b" | "c" | "d";
}

export interface QuizResult {
  id: string;
  student_id: string;
  lesson_id: string;
  score: number;
  submitted_at: string;
  lesson?: Lesson;
}

export interface LessonProgress {
  id: string;
  student_id: string;
  lesson_id: string;
  completed: boolean;
  progress_percent: number;
  last_opened_at: string;
  lesson?: Lesson;
}

export interface DashboardStats {
  totalLessons?: number;
  completedLessons?: number;
  averageScore?: number;
  streak?: number;
  pendingLessons?: number;
  totalStudents?: number;
  activeStudents?: number;
  completionRate?: number;
  totalUsers?: number;
  totalTeachers?: number;
}
