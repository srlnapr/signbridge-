import { StatsCard } from "@/components/dashboard/StatsCard";
import { LessonCard } from "@/components/dashboard/LessonCard";
import { BookOpen, CheckCircle, TrendingUp, Clock } from "lucide-react";
import { DEMO_LESSONS, DEMO_PROGRESS, DEMO_QUIZ_RESULTS } from "@/lib/demo-data";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STUDENT_ID = "student-001";

export default function StudentDashboardPage() {
  const myProgress = DEMO_PROGRESS.filter((p) => p.student_id === STUDENT_ID);
  const completedLessons = myProgress.filter((p) => p.completed).length;
  const myResults = DEMO_QUIZ_RESULTS.filter((r) => r.student_id === STUDENT_ID);
  const avgScore = myResults.length
    ? Math.round(myResults.reduce((a, r) => a + r.score, 0) / myResults.length)
    : 0;
  const pendingLessons = DEMO_LESSONS.length - completedLessons;

  const recentLessons = DEMO_LESSONS.slice(0, 4);

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Selamat Belajar, Andi! 👋</h1>
        <p className="text-gray-500 mt-1">Lanjutkan perjalanan belajarmu hari ini.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Pelajaran Selesai"
          value={completedLessons}
          subtitle={`dari ${DEMO_LESSONS.length} total`}
          icon={CheckCircle}
          iconColor="text-green-600"
          iconBg="bg-green-50"
          trend={{ value: "+2 minggu ini", positive: true }}
        />
        <StatsCard
          title="Rata-rata Nilai Kuis"
          value={`${avgScore}%`}
          subtitle="Dari semua kuis"
          icon={TrendingUp}
          iconColor="text-blue-600"
          iconBg="bg-blue-50"
          trend={{ value: "+5% dari bulan lalu", positive: true }}
        />
        <StatsCard
          title="Streak Belajar"
          value="7 hari"
          subtitle="Pertahankan semangatmu!"
          icon={BookOpen}
          iconColor="text-orange-600"
          iconBg="bg-orange-50"
        />
        <StatsCard
          title="Pelajaran Tertunda"
          value={pendingLessons}
          subtitle="Perlu diselesaikan"
          icon={Clock}
          iconColor="text-purple-600"
          iconBg="bg-purple-50"
        />
      </div>

      {/* Recent Lessons */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Pelajaran Terbaru</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/student/lessons">Lihat Semua</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentLessons.map((lesson) => {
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
    </div>
  );
}
