import Link from 'next/link'
import { User, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Lesson } from '@/types'

const subjectColors: Record<string, string> = {
  Mathematics: 'bg-blue-100 text-blue-700',
  Science: 'bg-green-100 text-green-700',
  'Bahasa Indonesia': 'bg-purple-100 text-purple-700',
  'Social Studies': 'bg-orange-100 text-orange-700',
}

interface LessonCardProps {
  lesson: Lesson
  progress?: number
  showProgress?: boolean
}

export default function LessonCard({ lesson, progress, showProgress }: LessonCardProps) {
  const colorClass = subjectColors[lesson.subject] || 'bg-gray-100 text-gray-700'
  const durationMin = Math.round(lesson.duration / 60)

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${colorClass}`}>{lesson.subject}</span>
          <span className="text-xs text-gray-500">{lesson.class_level}</span>
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{lesson.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{lesson.description}</p>
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
          <span className="flex items-center gap-1"><User className="h-3 w-3" />{lesson.teacher_name}</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{durationMin} min</span>
        </div>
        {showProgress && progress !== undefined && (
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-500">Progress</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
        <Button asChild className="w-full" size="sm">
          <Link href={`/student/lessons/${lesson.id}`}>{progress && progress > 0 ? 'Continue' : 'Watch'}</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
