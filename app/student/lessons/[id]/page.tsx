'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { demoLessons } from '@/lib/demo-data'
import VideoPlayer from '@/components/lessons/VideoPlayer'
import SubtitlePanel from '@/components/lessons/SubtitlePanel'
import SignSupportPanel from '@/components/lessons/SignSupportPanel'
import VocabularyCard from '@/components/lessons/VocabularyCard'
import QuizForm from '@/components/quiz/QuizForm'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { User, Clock } from 'lucide-react'

export default function LessonDetail() {
  const params = useParams()
  const lesson = demoLessons.find(l => l.id === params.id)
  const [currentTime, setCurrentTime] = useState(0)

  if (!lesson) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Lesson Not Found</h2>
        <p className="text-gray-500">The lesson you&apos;re looking for doesn&apos;t exist.</p>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-blue-100 text-blue-700 border-0">{lesson.subject}</Badge>
          <span className="text-sm text-gray-500">{lesson.class_level}</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1"><User className="h-4 w-4" />{lesson.teacher_name}</span>
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{Math.round(lesson.duration / 60)} min</span>
        </div>
      </div>

      {lesson.video_url && (
        <div className="mb-6">
          <VideoPlayer src={lesson.video_url} subtitles={lesson.subtitles} onTimeUpdate={setCurrentTime} />
        </div>
      )}

      <Tabs defaultValue="subtitles">
        <TabsList className="mb-4">
          <TabsTrigger value="subtitles">Subtitles</TabsTrigger>
          <TabsTrigger value="sign">Sign Support</TabsTrigger>
          <TabsTrigger value="summary">AI Summary</TabsTrigger>
          <TabsTrigger value="vocabulary">Vocabulary</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
        </TabsList>
        <TabsContent value="subtitles">
          <SubtitlePanel subtitles={lesson.subtitles ?? []} currentTime={currentTime} />
        </TabsContent>
        <TabsContent value="sign">
          <SignSupportPanel />
        </TabsContent>
        <TabsContent value="summary">
          {lesson.ai_summary ? (
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-5">
              <h3 className="font-semibold text-blue-900 mb-2">AI-Generated Summary</h3>
              <p className="text-gray-700">{lesson.ai_summary}</p>
            </div>
          ) : (
            <p className="text-gray-500 py-4">No summary available.</p>
          )}
        </TabsContent>
        <TabsContent value="vocabulary">
          {lesson.vocabulary && lesson.vocabulary.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {lesson.vocabulary.map(v => <VocabularyCard key={v.id} vocabulary={v} />)}
            </div>
          ) : (
            <p className="text-gray-500 py-4">No vocabulary for this lesson.</p>
          )}
        </TabsContent>
        <TabsContent value="quiz">
          <QuizForm questions={lesson.quiz_questions ?? []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
