'use client'

import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { demoLessons, demoQuizResults } from '@/lib/demo-data'

export default function StudentQuiz() {
  const lessonsWithQuiz = demoLessons.filter(l => l.is_published && l.quiz_questions && l.quiz_questions.length > 0)
  const resultMap = Object.fromEntries(demoQuizResults.filter(r => r.student_id === 'student-1').map(r => [r.lesson_id, r]))

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Quizzes</h1>
      <p className="text-gray-500 mb-6">Test your knowledge on completed lessons.</p>
      <div className="space-y-4">
        {lessonsWithQuiz.map(lesson => {
          const result = resultMap[lesson.id]
          const score = result ? Math.round((result.score / result.total_questions) * 100) : null
          return (
            <Card key={lesson.id}>
              <CardContent className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {result && <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />}
                  <div>
                    <h3 className="font-medium text-gray-900">{lesson.title}</h3>
                    <p className="text-sm text-gray-500">{lesson.subject} · {lesson.quiz_questions?.length} questions</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {score !== null && <Badge className="bg-green-100 text-green-700 border-0">{score}%</Badge>}
                  <Button size="sm" asChild>
                    <Link href={`/student/lessons/${lesson.id}`}>{result ? 'Retake' : 'Take Quiz'}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
