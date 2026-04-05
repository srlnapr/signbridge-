import { DEMO_LESSONS } from "@/lib/demo-data";
import { LessonCard } from "@/components/dashboard/LessonCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

const TEACHER_ID = "teacher-001";

export default function TeacherLessonsPage() {
  const myLessons = DEMO_LESSONS.filter((l) => l.teacher_id === TEACHER_ID);

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pelajaran Saya</h1>
          <p className="text-gray-500 mt-1">{myLessons.length} pelajaran telah dibuat</p>
        </div>
        <Button variant="gradient" asChild>
          <Link href="/teacher/upload">
            <Plus size={16} />
            Upload Baru
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {myLessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            href={`/teacher/lessons/${lesson.id}`}
          />
        ))}
      </div>
    </div>
  );
}
