'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { demoLessons } from '@/lib/demo-data'
import { useToast } from '@/hooks/use-toast'

export default function EditLesson() {
  const params = useParams()
  const { toast } = useToast()
  const lesson = demoLessons.find(l => l.id === params.id)
  const [form, setForm] = useState({
    title: lesson?.title ?? '',
    description: lesson?.description ?? '',
    subject: lesson?.subject ?? '',
    class_level: lesson?.class_level ?? '',
    video_url: lesson?.video_url ?? '',
    duration: lesson?.duration?.toString() ?? '',
  })

  if (!lesson) return <div className="p-8 text-gray-500">Lesson not found.</div>

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    toast({ title: 'Lesson updated', description: 'Changes saved (demo mode).' })
  }

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Lesson</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Basic Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div><Label>Title</Label><Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} /></div>
            <div><Label>Description</Label><Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Subject</Label>
                <Select value={form.subject} onValueChange={v => setForm(f => ({ ...f, subject: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {['Mathematics', 'Science', 'Bahasa Indonesia', 'Social Studies'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Class Level</Label>
                <Select value={form.class_level} onValueChange={v => setForm(f => ({ ...f, class_level: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {['Grade 4', 'Grade 5', 'Grade 6'].map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div><Label>Video URL</Label><Input value={form.video_url} onChange={e => setForm(f => ({ ...f, video_url: e.target.value }))} /></div>
            <div><Label>Duration (seconds)</Label><Input type="number" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} /></div>
          </CardContent>
        </Card>
        <Button type="submit" className="w-full">Save Changes</Button>
      </form>
    </div>
  )
}
