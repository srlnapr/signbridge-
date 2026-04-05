'use client'

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

interface VocabItem { word: string; definition: string }
interface QuizItem { question: string; options: string[]; correct: number }

export default function UploadLesson() {
  const { toast } = useToast()
  const [form, setForm] = useState({ title: '', description: '', subject: '', class_level: '', video_url: '', duration: '' })
  const [vocab, setVocab] = useState<VocabItem[]>([{ word: '', definition: '' }])
  const [quiz, setQuiz] = useState<QuizItem[]>([{ question: '', options: ['', '', '', ''], correct: 0 }])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    toast({ title: 'Lesson uploaded successfully', description: 'Demo mode: lesson saved locally.' })
  }

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Upload Lesson</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Basic Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div><Label>Title</Label><Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required /></div>
            <div><Label>Description</Label><Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Subject</Label>
                <Select value={form.subject} onValueChange={v => setForm(f => ({ ...f, subject: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger>
                  <SelectContent>
                    {['Mathematics', 'Science', 'Bahasa Indonesia', 'Social Studies'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Class Level</Label>
                <Select value={form.class_level} onValueChange={v => setForm(f => ({ ...f, class_level: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select grade" /></SelectTrigger>
                  <SelectContent>
                    {['Grade 4', 'Grade 5', 'Grade 6'].map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div><Label>Video URL</Label><Input value={form.video_url} onChange={e => setForm(f => ({ ...f, video_url: e.target.value }))} placeholder="https://..." /></div>
            <div><Label>Duration (seconds)</Label><Input type="number" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} /></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Vocabulary</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {vocab.map((v, i) => (
              <div key={i} className="flex gap-2 items-start">
                <div className="flex-1 grid grid-cols-2 gap-2">
                  <Input placeholder="Word" value={v.word} onChange={e => { const n = [...vocab]; n[i].word = e.target.value; setVocab(n) }} />
                  <Input placeholder="Definition" value={v.definition} onChange={e => { const n = [...vocab]; n[i].definition = e.target.value; setVocab(n) }} />
                </div>
                <Button type="button" size="icon" variant="ghost" onClick={() => setVocab(vocab.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4 text-red-500" /></Button>
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => setVocab([...vocab, { word: '', definition: '' }])}><Plus className="h-4 w-4 mr-1" />Add Word</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Quiz Questions</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            {quiz.map((q, qi) => (
              <div key={qi} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <Label>Question {qi + 1}</Label>
                  <Button type="button" size="icon" variant="ghost" onClick={() => setQuiz(quiz.filter((_, j) => j !== qi))}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </div>
                <Input placeholder="Question text" value={q.question} onChange={e => { const n = [...quiz]; n[qi].question = e.target.value; setQuiz(n) }} />
                {q.options.map((opt, oi) => (
                  <div key={oi} className="flex gap-2 items-center">
                    <input type="radio" name={`correct-${qi}`} checked={q.correct === oi} onChange={() => { const n = [...quiz]; n[qi].correct = oi; setQuiz(n) }} />
                    <Input placeholder={`Option ${oi + 1}`} value={opt} onChange={e => { const n = [...quiz]; n[qi].options[oi] = e.target.value; setQuiz(n) }} />
                  </div>
                ))}
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => setQuiz([...quiz, { question: '', options: ['', '', '', ''], correct: 0 }])}><Plus className="h-4 w-4 mr-1" />Add Question</Button>
          </CardContent>
        </Card>

        <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Uploading...' : 'Upload Lesson'}</Button>
      </form>
    </div>
  )
}
