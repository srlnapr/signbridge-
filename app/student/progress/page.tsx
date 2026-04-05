'use client'

import { CheckCircle, XCircle } from 'lucide-react'
import StatsCard from '@/components/dashboard/StatsCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { SubjectProgressChart, WeeklyActivityChart } from '@/components/charts/ProgressChart'
import { demoStudentProgress } from '@/lib/demo-data'
import { BookOpen, Trophy, Clock } from 'lucide-react'

export default function StudentProgress() {
  const progress = demoStudentProgress.filter(p => p.student_id === 'student-1')
  const completed = progress.filter(p => p.completed).length
  const scores = progress.filter(p => p.quiz_score !== undefined).map(p => p.quiz_score!)
  const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Progress</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatsCard title="Completed Lessons" value={completed} icon={<BookOpen className="h-6 w-6" />} />
        <StatsCard title="Avg Quiz Score" value={`${avgScore}%`} icon={<Trophy className="h-6 w-6" />} />
        <StatsCard title="Total Time" value="4.5 hrs" icon={<Clock className="h-6 w-6" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader><CardTitle className="text-base">Score by Subject</CardTitle></CardHeader>
          <CardContent><SubjectProgressChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Weekly Activity</CardTitle></CardHeader>
          <CardContent><WeeklyActivityChart /></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Lesson Progress</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            {progress.map(p => (
              <div key={p.id} className="flex items-center gap-4">
                {p.completed ? <CheckCircle className="h-5 w-5 text-green-500 shrink-0" /> : <XCircle className="h-5 w-5 text-gray-300 shrink-0" />}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-900 truncate">{p.lesson_title}</span>
                    <span className="text-gray-500 shrink-0 ml-2">{p.progress_percent}%</span>
                  </div>
                  <Progress value={p.progress_percent} className="h-2" />
                </div>
                {p.quiz_score !== undefined && <span className="text-xs text-gray-500 shrink-0">Quiz: {p.quiz_score}%</span>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
