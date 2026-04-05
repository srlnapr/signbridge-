"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Play,
  HandMetal,
  Brain,
  BookOpen,
  ChevronLeft,
  Download,
  Volume2,
  Captions,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Lesson, Subtitle, VocabularyTerm, Quiz } from "@/types";
import { cn } from "@/lib/utils";

interface LessonPageClientProps {
  lesson: Lesson;
  subtitles: Subtitle[];
  vocabulary: VocabularyTerm[];
  quizzes: Quiz[];
}

export function LessonPageClient({ lesson, subtitles, vocabulary, quizzes }: LessonPageClientProps) {
  const [subtitleSize, setSubtitleSize] = useState(16);
  const [showSimplified, setShowSimplified] = useState(false);
  const [activeSubtitle, setActiveSubtitle] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const currentSub = subtitles[activeSubtitle];

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const correctCount = quizSubmitted
    ? quizzes.filter((q) => quizAnswers[q.id] === q.correct_answer).length
    : 0;

  const score = quizzes.length > 0 ? Math.round((correctCount / quizzes.length) * 100) : 0;

  return (
    <div className="p-4 lg:p-6 max-w-7xl">
      {/* Back nav */}
      <div className="mb-4 flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/student/lessons">
            <ChevronLeft size={16} />
            Kembali ke Pelajaran
          </Link>
        </Button>
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{lesson.subject}</Badge>
          <Badge variant="outline">{lesson.class_level}</Badge>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
        <p className="text-gray-500 mt-1 text-sm">{lesson.description}</p>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video + Subtitles - 2 cols */}
        <div className="lg:col-span-2 space-y-4">
          {/* Video Player */}
          <div className="rounded-2xl overflow-hidden border bg-gray-900 relative">
            <div className="aspect-video flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 cursor-pointer hover:bg-white/20 transition-colors">
                <Play size={28} className="text-white fill-white ml-1" />
              </div>
              <p className="text-white/50 text-sm">Klik untuk memutar video</p>
            </div>

            {/* Subtitle overlay */}
            {currentSub && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-[80%]">
                <div
                  className="bg-black/80 text-white rounded-xl px-4 py-2 text-center leading-relaxed"
                  style={{ fontSize: `${subtitleSize}px` }}
                >
                  {showSimplified ? currentSub.simplified_text || currentSub.text : currentSub.text}
                </div>
              </div>
            )}

            {/* Video controls */}
            <div className="absolute bottom-2 right-3 flex items-center gap-2">
              <button className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" aria-label="Volume">
                <Volume2 size={14} />
              </button>
              <button className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" aria-label="Subtitle">
                <Captions size={14} />
              </button>
            </div>
          </div>

          {/* Subtitle navigation demo */}
          {subtitles.length > 0 && (
            <div className="rounded-2xl border bg-white p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm text-gray-900 flex items-center gap-2">
                  <Captions size={16} className="text-blue-600" />
                  Subtitle Adaptif
                </h3>
                <button
                  onClick={() => setShowSimplified(!showSimplified)}
                  className={cn(
                    "text-xs px-3 py-1 rounded-full border font-medium transition-colors",
                    showSimplified
                      ? "bg-blue-600 text-white border-blue-600"
                      : "text-gray-600 border-gray-300 hover:border-blue-400"
                  )}
                >
                  {showSimplified ? "Mode Sederhana ✓" : "Mode Sederhana"}
                </button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {subtitles.map((sub, i) => (
                  <div
                    key={sub.id}
                    onClick={() => setActiveSubtitle(i)}
                    className={cn(
                      "p-3 rounded-xl cursor-pointer text-sm transition-all",
                      i === activeSubtitle
                        ? "bg-blue-50 border border-blue-200 text-blue-900"
                        : "hover:bg-gray-50 text-gray-700"
                    )}
                  >
                    <span className="text-xs text-gray-400 mr-2">
                      {sub.start_time}s - {sub.end_time}s
                    </span>
                    {showSimplified ? sub.simplified_text || sub.text : sub.text}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI Summary */}
          {lesson.ai_summary && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Brain size={16} className="text-indigo-600" />
                  Rangkuman AI
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">{lesson.ai_summary}</p>
                <div className="rounded-xl bg-indigo-50 p-4">
                  <p className="text-xs font-semibold text-indigo-700 mb-2">Poin Kunci:</p>
                  <ul className="space-y-1.5">
                    {["Konsep dasar telah dijelaskan dengan contoh nyata", "Latihan soal membantu pemahaman", "Kosakata penting tersedia di panel isyarat"].map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs text-indigo-700">
                        <CheckCircle size={12} className="mt-0.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Accessibility Controls */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Kontrol Aksesibilitas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-2">Ukuran Subtitle: {subtitleSize}px</p>
                  <input
                    type="range"
                    min="12"
                    max="28"
                    value={subtitleSize}
                    onChange={(e) => setSubtitleSize(Number(e.target.value))}
                    className="w-full accent-blue-600"
                    aria-label="Ukuran subtitle"
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-2">Mode Teks</p>
                  <button
                    onClick={() => setShowSimplified(!showSimplified)}
                    className={cn(
                      "w-full py-1.5 rounded-lg text-xs font-medium border transition-colors",
                      showSimplified ? "bg-blue-100 text-blue-700 border-blue-200" : "border-gray-200 text-gray-600"
                    )}
                  >
                    {showSimplified ? "Teks Sederhana" : "Teks Penuh"}
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sign Support Panel */}
        <div className="space-y-4">
          {/* Sign Panel */}
          <Card className="sticky top-4">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <HandMetal size={16} className="text-purple-600" />
                Panel Bahasa Isyarat
              </CardTitle>
            </CardHeader>
            <CardContent>
              {vocabulary.length > 0 ? (
                <div className="space-y-3">
                  {vocabulary.map((term) => (
                    <div key={term.id} className="rounded-xl border bg-gradient-to-br from-purple-50 to-blue-50 p-3">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white border shadow-sm flex items-center justify-center shrink-0">
                          <HandMetal size={20} className="text-purple-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-gray-900">{term.term}</p>
                          <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{term.meaning}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <HandMetal size={32} className="mx-auto mb-2 opacity-30" />
                  <p className="text-xs">Belum ada kosakata isyarat</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Download notes */}
          <Card>
            <CardContent className="p-4">
              <Button variant="outline" className="w-full gap-2" size="sm">
                <Download size={14} />
                Unduh Catatan Pelajaran
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quiz Section */}
      {quizzes.length > 0 && (
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen size={18} className="text-blue-600" />
                Kuis Pelajaran
              </CardTitle>
            </CardHeader>
            <CardContent>
              {quizSubmitted ? (
                <div className="text-center py-8">
                  <div className={cn(
                    "w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4",
                    score >= 70 ? "bg-green-100" : "bg-red-100"
                  )}>
                    {score >= 70 ? (
                      <CheckCircle size={36} className="text-green-600" />
                    ) : (
                      <XCircle size={36} className="text-red-500" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Nilai: {score}%</h3>
                  <p className="text-gray-500 text-sm mb-1">
                    {correctCount} dari {quizzes.length} jawaban benar
                  </p>
                  <p className="text-sm font-medium">
                    {score >= 70 ? "🎉 Selamat! Kamu lulus kuis ini!" : "Ayo coba lagi untuk nilai yang lebih baik!"}
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => { setQuizSubmitted(false); setQuizAnswers({}); }}
                  >
                    Ulangi Kuis
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {quizzes.map((quiz, idx) => (
                    <div key={quiz.id}>
                      <p className="font-medium text-gray-900 mb-3">
                        {idx + 1}. {quiz.question}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {(["a", "b", "c", "d"] as const).map((opt) => (
                          <button
                            key={opt}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [quiz.id]: opt }))}
                            className={cn(
                              "p-3 rounded-xl border text-sm text-left font-medium transition-all",
                              quizAnswers[quiz.id] === opt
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
                    onClick={handleQuizSubmit}
                    disabled={Object.keys(quizAnswers).length < quizzes.length}
                    className="w-full sm:w-auto"
                  >
                    Kumpulkan Jawaban
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
