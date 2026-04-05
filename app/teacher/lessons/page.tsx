'use client'

import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { demoLessons } from '@/lib/demo-data'
import { useToast } from '@/hooks/use-toast'
import { Edit, Trash2 } from 'lucide-react'

export default function TeacherLessons() {
  const { toast } = useToast()
  const lessons = demoLessons.filter(l => l.teacher_id === 'teacher-1')

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Lessons</h1>
        <Button asChild><Link href="/teacher/upload">+ New Lesson</Link></Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lessons.map(lesson => (
                <TableRow key={lesson.id}>
                  <TableCell className="font-medium">{lesson.title}</TableCell>
                  <TableCell>{lesson.subject}</TableCell>
                  <TableCell>{lesson.class_level}</TableCell>
                  <TableCell>
                    <Badge className={lesson.is_published ? 'bg-green-100 text-green-700 border-0' : 'bg-gray-100 text-gray-600 border-0'}>
                      {lesson.is_published ? 'Published' : 'Draft'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" asChild><Link href={`/teacher/lessons/${lesson.id}`}><Edit className="h-3 w-3 mr-1" />Edit</Link></Button>
                      <Button size="sm" variant="ghost" onClick={() => toast({ title: 'Deleted (demo mode)', description: lesson.title })}><Trash2 className="h-3 w-3 text-red-500" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
