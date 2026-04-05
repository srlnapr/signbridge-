'use client'

import StatsCard from '@/components/dashboard/StatsCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SubjectProgressChart, WeeklyActivityChart } from '@/components/charts/ProgressChart'
import { demoLessons, demoStudentProgress } from '@/lib/demo-data'
import { BookOpen, Users, TrendingUp, BarChart2 } from 'lucide-react'

export default function TeacherAnalytics() {
  const myLessons = demoLessons.filter(l => l.teacher_id === 'teacher-1')
  const myLessonIds = new Set(myLessons.map(l => l.id))
  const progress = demoStudentProgress.filter(p => myLessonIds.has(p.lesson_id))
  const scores = progress.filter(p => p.quiz_score !== undefined).map(p => p.quiz_score!)
  const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Analytics</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Lessons" value={myLessons.length} icon={<BookOpen className="h-6 w-6" />} />
        <StatsCard title="Students" value={new Set(progress.map(p => p.student_id)).size} icon={<Users className="h-6 w-6" />} />
        <StatsCard title="Avg Quiz Score" value={`${avgScore}%`} icon={<TrendingUp className="h-6 w-6" />} />
        <StatsCard title="Completions" value={progress.filter(p => p.completed).length} icon={<BarChart2 className="h-6 w-6" />} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Score by Subject</CardTitle></CardHeader>
          <CardContent><SubjectProgressChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Weekly Activity</CardTitle></CardHeader>
          <CardContent><WeeklyActivityChart /></CardContent>
        </Card>
      </div>
    </div>
  )
}
