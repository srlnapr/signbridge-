import { LessonCard } from "@/components/dashboard/LessonCard";
import { DEMO_LESSONS, DEMO_PROGRESS } from "@/lib/demo-data";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const STUDENT_ID = "student-001";

export default function StudentLessonsPage() {
  const myProgress = DEMO_PROGRESS.filter((p) => p.student_id === STUDENT_ID);

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Pelajaran Saya</h1>
        <p className="text-gray-500 mt-1">Semua pelajaran yang tersedia untukmu.</p>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <Input placeholder="Cari pelajaran..." className="pl-9" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DEMO_LESSONS.map((lesson) => {
          const progress = myProgress.find((p) => p.lesson_id === lesson.id);
          return (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              progress={progress}
              href={`/student/lessons/${lesson.id}`}
            />
          );
        })}
      </div>
    </div>
  );
}
