import { DEMO_LESSONS, DEMO_VOCABULARY, DEMO_QUIZZES, DEMO_SUBTITLES } from "@/lib/demo-data";
import { notFound } from "next/navigation";
import { LessonPageClient } from "@/components/lesson/LessonPageClient";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft, Edit } from "lucide-react";

export async function generateStaticParams() {
  return DEMO_LESSONS.map((l) => ({ id: l.id }));
}

export default async function TeacherLessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = DEMO_LESSONS.find((l) => l.id === id);
  if (!lesson) notFound();

  const subtitles = DEMO_SUBTITLES.filter((s) => s.lesson_id === id);
  const vocabulary = DEMO_VOCABULARY.filter((v) => v.lesson_id === id);
  const quizzes = DEMO_QUIZZES.filter((q) => q.lesson_id === id);

  return (
    <div>
      <div className="px-6 pt-4 flex items-center gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/teacher/lessons">
            <ChevronLeft size={16} />
            Kembali
          </Link>
        </Button>
        <Button variant="outline" size="sm">
          <Edit size={14} className="mr-1" />
          Edit Pelajaran
        </Button>
        <Badge variant="success">Aktif</Badge>
      </div>
      <LessonPageClient
        lesson={lesson}
        subtitles={subtitles}
        vocabulary={vocabulary}
        quizzes={quizzes}
      />
    </div>
  );
}
