export type UserRole = 'admin' | 'teacher' | 'student'

export interface User {
  id: string
  email: string
  full_name: string
  role: UserRole
  avatar_url?: string
  created_at: string
}

export interface Lesson {
  id: string
  title: string
  description: string
  subject: string
  class_level: string
  video_url?: string
  thumbnail_url?: string
  teacher_id: string
  teacher_name: string
  duration: number
  is_published: boolean
  created_at: string
  subtitles?: Subtitle[]
  vocabulary?: Vocabulary[]
  quiz_questions?: QuizQuestion[]
  ai_summary?: string
}

export interface Subtitle {
  id: string
  lesson_id: string
  start_time: number
  end_time: number
  text: string
  sign_video_url?: string
}

export interface Vocabulary {
  id: string
  lesson_id: string
  word: string
  definition: string
  sign_image_url?: string
  sign_video_url?: string
}

export interface QuizQuestion {
  id: string
  lesson_id: string
  question: string
  options: string[]
  correct_answer: number
  explanation?: string
}

export interface QuizResult {
  id: string
  student_id: string
  lesson_id: string
  score: number
  total_questions: number
  answers: number[]
  completed_at: string
}

export interface StudentProgress {
  id: string
  student_id: string
  lesson_id: string
  lesson_title: string
  subject: string
  progress_percent: number
  last_watched_at: string
  completed: boolean
  quiz_score?: number
}
