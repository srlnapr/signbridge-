'use client'

import Link from 'next/link'
import { BookOpen, Users, BarChart2, Upload } from 'lucide-react'
import StatsCard from '@/components/dashboard/StatsCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { demoLessons, demoStudentProgress } from '@/lib/demo-data'
import { useAuth } from '@/lib/auth-context'

export default function TeacherDashboard() {
  const { user } = useAuth()
  const myLessons = demoLessons.filter(l => l.teacher_id === 'teacher-1')
  const published = myLessons.filter(l => l.is_published)
  const studentsReached = new Set(demoStudentProgress.filter(p => myLessons.some(l => l.id === p.lesson_id)).map(p => p.student_id)).size
  const scores = demoStudentProgress.filter(p => myLessons.some(l => l.id === p.lesson_id) && p.quiz_score !== undefined).map(p => p.quiz_score!)
  const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0

  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome, {user?.full_name}</p>
        </div>
        <Button asChild><Link href="/teacher/upload"><Upload className="h-4 w-4 mr-2" />Upload Lesson</Link></Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="My Lessons" value={myLessons.length} icon={<BookOpen className="h-6 w-6" />} />
        <StatsCard title="Published" value={published.length} icon={<BarChart2 className="h-6 w-6" />} />
        <StatsCard title="Students Reached" value={studentsReached} icon={<Users className="h-6 w-6" />} />
        <StatsCard title="Avg Quiz Score" value={`${avgScore}%`} icon={<BarChart2 className="h-6 w-6" />} />
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Recent Lessons</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {myLessons.slice(0, 5).map(l => (
              <div key={l.id} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="font-medium text-gray-900">{l.title}</p>
                  <p className="text-xs text-gray-500">{l.subject} · {l.class_level}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={l.is_published ? 'bg-green-100 text-green-700 border-0' : 'bg-gray-100 text-gray-600 border-0'}>{l.is_published ? 'Published' : 'Draft'}</Badge>
                  <Button size="sm" variant="outline" asChild><Link href={`/teacher/lessons/${l.id}`}>Edit</Link></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
