"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, BookOpen } from "lucide-react";
import { Lesson, Quiz } from "@/types";
import { cn } from "@/lib/utils";

interface QuizClientProps {
  lessons: Lesson[];
  quizzes: Quiz[];
}

export function QuizClient({ lessons, quizzes }: QuizClientProps) {
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const availableLessons = lessons.filter((l) =>
    quizzes.some((q) => q.lesson_id === l.id)
  );

  const currentQuizzes = selectedLesson
    ? quizzes.filter((q) => q.lesson_id === selectedLesson)
    : [];

  const correctCount = submitted
    ? currentQuizzes.filter((q) => answers[q.id] === q.correct_answer).length
    : 0;
  const score = currentQuizzes.length > 0 ? Math.round((correctCount / currentQuizzes.length) * 100) : 0;

  const handleReset = () => {
    setSubmitted(false);
    setAnswers({});
    setSelectedLesson(null);
  };

  if (!selectedLesson) {
    return (
      <div className="p-6 lg:p-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Kuis Interaktif</h1>
          <p className="text-gray-500 mt-1">Pilih pelajaran untuk memulai kuis.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {availableLessons.map((lesson) => {
            const lessonQuizCount = quizzes.filter((q) => q.lesson_id === lesson.id).length;
            return (
              <Card
                key={lesson.id}
                className="cursor-pointer hover:shadow-md transition-all hover:-translate-y-0.5"
                onClick={() => setSelectedLesson(lesson.id)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                      <BookOpen size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{lesson.title}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{lesson.subject} · {lesson.class_level}</p>
                      <Badge variant="secondary" className="mt-2 text-xs">{lessonQuizCount} pertanyaan</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  const currentLesson = lessons.find((l) => l.id === selectedLesson);

  if (submitted) {
    return (
      <div className="p-6 lg:p-8 max-w-2xl">
        <Card>
          <CardContent className="py-12 text-center">
            <div className={cn(
              "w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6",
              score >= 70 ? "bg-green-100" : "bg-orange-100"
            )}>
              {score >= 70 ? (
                <CheckCircle size={44} className="text-green-600" />
              ) : (
                <XCircle size={44} className="text-orange-500" />
              )}
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Nilai Kamu: {score}%</h2>
            <p className="text-gray-500 mb-2">{correctCount} dari {currentQuizzes.length} jawaban benar</p>
            <p className="text-base font-medium text-gray-700 mb-6">
              {score >= 70 ? "🎉 Hebat! Kamu lulus kuis ini!" : "Tetap semangat! Coba lagi untuk nilai lebih baik."}
            </p>

            {/* Answer review */}
            <div className="text-left space-y-3 mb-6">
              {currentQuizzes.map((quiz, i) => {
                const isCorrect = answers[quiz.id] === quiz.correct_answer;
                return (
                  <div key={quiz.id} className={cn("p-4 rounded-xl border", isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200")}>
                    <p className="font-medium text-sm text-gray-900 mb-1">{i + 1}. {quiz.question}</p>
                    <p className="text-xs text-gray-600">
                      Jawabanmu: <span className="font-semibold">{quiz[`option_${answers[quiz.id] as keyof Quiz}` as keyof Quiz] as string || "Tidak dijawab"}</span>
                    </p>
                    {!isCorrect && (
                      <p className="text-xs text-green-700 mt-1">
                        Jawaban benar: <span className="font-semibold">{quiz[`option_${quiz.correct_answer}` as keyof Quiz] as string}</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <Button variant="gradient" onClick={handleReset}>Kuis Lain</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-2xl">
      <div className="mb-6">
        <Button variant="ghost" size="sm" onClick={() => setSelectedLesson(null)} className="mb-3">
          ← Pilih Kuis Lain
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">{currentLesson?.title}</h1>
        <p className="text-gray-500 mt-1">{currentQuizzes.length} pertanyaan</p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          {currentQuizzes.map((quiz, idx) => (
            <div key={quiz.id}>
              <p className="font-semibold text-gray-900 mb-3">{idx + 1}. {quiz.question}</p>
              <div className="space-y-2">
                {(["a", "b", "c", "d"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setAnswers((prev) => ({ ...prev, [quiz.id]: opt }))}
                    className={cn(
                      "w-full p-3 rounded-xl border text-sm text-left font-medium transition-all",
                      answers[quiz.id] === opt
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    )}
                  >
                    <span className="font-bold mr-2 uppercase">{opt}.</span>
                    {quiz[`option_${opt}` as keyof Quiz] as string}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <Button
            variant="gradient"
            className="w-full"
            size="lg"
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length < currentQuizzes.length}
          >
            Kumpulkan Jawaban ({Object.keys(answers).length}/{currentQuizzes.length})
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
