import { StatsCard } from "@/components/dashboard/StatsCard";
import { LessonCard } from "@/components/dashboard/LessonCard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DEMO_LESSONS, DEMO_PROFILES, DEMO_QUIZ_RESULTS, DEMO_PROGRESS } from "@/lib/demo-data";
import Link from "next/link";
import { BookOpen, Users, TrendingUp, BarChart2 } from "lucide-react";

const TEACHER_ID = "teacher-001";

export default function TeacherDashboardPage() {
  const myLessons = DEMO_LESSONS.filter((l) => l.teacher_id === TEACHER_ID);
  const students = DEMO_PROFILES.filter((p) => p.role === "student");
  const allResults = DEMO_QUIZ_RESULTS.filter((r) =>
    myLessons.some((l) => l.id === r.lesson_id)
  );
  const avgScore = allResults.length
    ? Math.round(allResults.reduce((a, r) => a + r.score, 0) / allResults.length)
    : 0;

  const allProgress = DEMO_PROGRESS.filter((p) =>
    myLessons.some((l) => l.id === p.lesson_id)
  );
  const completionRate =
    allProgress.length > 0
      ? Math.round((allProgress.filter((p) => p.completed).length / allProgress.length) * 100)
      : 0;

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Guru</h1>
        <p className="text-gray-500 mt-1">Selamat datang kembali, Ibu Sari Dewi!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total Pelajaran"
          value={myLessons.length}
          icon={BookOpen}
          iconColor="text-blue-600"
          iconBg="bg-blue-50"
        />
        <StatsCard
          title="Siswa Aktif"
          value={students.length}
          icon={Users}
          iconColor="text-green-600"
          iconBg="bg-green-50"
          trend={{ value: "+2 bulan ini", positive: true }}
        />
        <StatsCard
          title="Tingkat Penyelesaian"
          value={`${completionRate}%`}
          icon={TrendingUp}
          iconColor="text-purple-600"
          iconBg="bg-purple-50"
        />
        <StatsCard
          title="Rata-rata Nilai Kuis"
          value={`${avgScore}%`}
          icon={BarChart2}
          iconColor="text-orange-600"
          iconBg="bg-orange-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* My Lessons */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Pelajaran Saya</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/teacher/lessons">Lihat Semua</Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {myLessons.slice(0, 4).map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                href={`/teacher/lessons/${lesson.id}`}
              />
            ))}
          </div>
        </div>

        {/* Recent students */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Siswa Terbaru</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/teacher/students">Lihat Semua</Link>
            </Button>
          </div>
          <Card>
            <CardContent className="p-4">
              <div className="space-y-3">
                {students.map((student) => {
                  const studentProgress = allProgress.filter((p) => p.student_id === student.id);
                  const completedCount = studentProgress.filter((p) => p.completed).length;
                  return (
                    <div key={student.id} className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs bg-blue-100 text-blue-700">
                          {student.full_name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{student.full_name}</p>
                        <p className="text-xs text-gray-500">{completedCount} pelajaran selesai</p>
                      </div>
                      <Badge variant={completedCount > 0 ? "success" : "secondary"} className="text-xs shrink-0">
                        {completedCount > 0 ? "Aktif" : "Baru"}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
