'use client'

import { useState } from 'react'
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { QuizQuestion } from '@/types'
import { cn } from '@/lib/utils'

interface QuizFormProps { questions: QuizQuestion[] }

export default function QuizForm({ questions }: QuizFormProps) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)

  if (questions.length === 0) {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <HelpCircle className="h-12 w-12 text-gray-300 mb-3" />
        <p className="text-gray-500">No quiz available for this lesson.</p>
      </div>
    )
  }

  if (submitted) {
    const score = answers.filter((a, i) => a === questions[i].correct_answer).length
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="space-y-6">
        <div className="text-center p-6 bg-blue-50 rounded-xl">
          <p className="text-4xl font-bold text-blue-700 mb-1">{pct}%</p>
          <p className="text-gray-600">{score} / {questions.length} correct</p>
          <Progress value={pct} className="mt-3 h-3" />
        </div>
        <div className="space-y-4">
          {questions.map((q, i) => {
            const correct = answers[i] === q.correct_answer
            return (
              <div key={q.id} className={cn('p-4 rounded-lg border', correct ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50')}>
                <div className="flex items-start gap-2">
                  {correct ? <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 shrink-0" /> : <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />}
                  <div>
                    <p className="font-medium text-gray-900 mb-1">{q.question}</p>
                    <p className="text-sm text-gray-600">Your answer: <span className={correct ? 'text-green-700 font-medium' : 'text-red-600 font-medium'}>{q.options[answers[i]]}</span></p>
                    {!correct && <p className="text-sm text-gray-600">Correct: <span className="text-green-700 font-medium">{q.options[q.correct_answer]}</span></p>}
                    {q.explanation && <p className="text-xs text-gray-500 mt-1 italic">{q.explanation}</p>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <Button onClick={() => { setCurrent(0); setSelected(null); setAnswers([]); setSubmitted(false) }} variant="outline" className="w-full">
          Retake Quiz
        </Button>
      </div>
    )
  }

  const q = questions[current]
  const isLast = current === questions.length - 1

  const handleNext = () => {
    if (selected === null) return
    const newAnswers = [...answers, selected]
    if (isLast) { setAnswers(newAnswers); setSubmitted(true) }
    else { setAnswers(newAnswers); setCurrent(c => c + 1); setSelected(null) }
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Question {current + 1} of {questions.length}</span>
          <span>{Math.round(((current) / questions.length) * 100)}% complete</span>
        </div>
        <Progress value={(current / questions.length) * 100} className="h-2" />
      </div>
      <p className="text-lg font-semibold text-gray-900">{q.question}</p>
      <div className="space-y-3">
        {q.options.map((opt, i) => (
          <button key={i} onClick={() => setSelected(i)} className={cn('w-full text-left p-4 rounded-lg border-2 transition-colors', selected === i ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50')}>
            <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>{opt}
          </button>
        ))}
      </div>
      <Button onClick={handleNext} disabled={selected === null} className="w-full">
        {isLast ? 'Submit Quiz' : 'Next Question'}
      </Button>
    </div>
  )
}
