'use client'

import { BookOpen, CheckCircle, Flame, Clock } from 'lucide-react'
import StatsCard from '@/components/dashboard/StatsCard'
import LessonCard from '@/components/dashboard/LessonCard'
import { useAuth } from '@/lib/auth-context'
import { demoLessons, demoStudentProgress } from '@/lib/demo-data'

export default function StudentDashboard() {
  const { user } = useAuth()
  const progress = demoStudentProgress.filter(p => p.student_id === 'student-1')
  const completed = progress.filter(p => p.completed).length
  const scores = progress.filter(p => p.quiz_score !== undefined).map(p => p.quiz_score!)
  const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0
  const recent = progress.slice(0, 3)
  const lessonMap = Object.fromEntries(demoLessons.map(l => [l.id, l]))

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.full_name ?? 'Student'}! 👋</h1>
        <p className="text-gray-500 mt-1">Continue your learning journey today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Lessons Completed" value={completed} icon={<CheckCircle className="h-6 w-6" />} />
        <StatsCard title="Avg Quiz Score" value={`${avgScore}%`} icon={<BookOpen className="h-6 w-6" />} />
        <StatsCard title="Learning Streak" value="5 days" icon={<Flame className="h-6 w-6" />} />
        <StatsCard title="Pending Lessons" value={demoLessons.filter(l => l.is_published).length - completed} icon={<Clock className="h-6 w-6" />} />
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recent.map(p => {
            const lesson = lessonMap[p.lesson_id]
            if (!lesson) return null
            return <LessonCard key={p.id} lesson={lesson} progress={p.progress_percent} showProgress />
          })}
        </div>
      </div>
    </div>
  )
}
