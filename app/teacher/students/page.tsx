'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Progress } from '@/components/ui/progress'
import { demoStudentProgress, demoUsers, demoLessons } from '@/lib/demo-data'

export default function TeacherStudents() {
  const myLessons = demoLessons.filter(l => l.teacher_id === 'teacher-1')
  const myLessonIds = new Set(myLessons.map(l => l.id))
  const progress = demoStudentProgress.filter(p => myLessonIds.has(p.lesson_id))
  const studentMap = Object.fromEntries(demoUsers.map(u => [u.id, u]))

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Student Progress</h1>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Lesson</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Quiz Score</TableHead>
                <TableHead>Last Watched</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {progress.map(p => {
                const student = studentMap[p.student_id]
                return (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{student?.full_name ?? p.student_id}</TableCell>
                    <TableCell>{p.lesson_title}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={p.progress_percent} className="h-2 w-20" />
                        <span className="text-xs text-gray-500">{p.progress_percent}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{p.quiz_score !== undefined ? `${p.quiz_score}%` : '-'}</TableCell>
                    <TableCell className="text-sm text-gray-500">{new Date(p.last_watched_at).toLocaleDateString()}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
