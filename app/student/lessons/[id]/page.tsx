import { DEMO_LESSONS, DEMO_SUBTITLES, DEMO_VOCABULARY, DEMO_QUIZZES } from "@/lib/demo-data";
import { notFound } from "next/navigation";
import { LessonPageClient } from "@/components/lesson/LessonPageClient";

export async function generateStaticParams() {
  return DEMO_LESSONS.map((l) => ({ id: l.id }));
}

export default function LessonDetailPage({ params }: { params: { id: string } }) {
  const lesson = DEMO_LESSONS.find((l) => l.id === params.id);
  if (!lesson) notFound();

  const subtitles = DEMO_SUBTITLES.filter((s) => s.lesson_id === params.id);
  const vocabulary = DEMO_VOCABULARY.filter((v) => v.lesson_id === params.id);
  const quizzes = DEMO_QUIZZES.filter((q) => q.lesson_id === params.id);

  return (
    <LessonPageClient
      lesson={lesson}
      subtitles={subtitles}
      vocabulary={vocabulary}
      quizzes={quizzes}
    />
  );
}
