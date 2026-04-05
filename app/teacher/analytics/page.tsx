import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TEACHER_ANALYTICS_DATA, DEMO_LESSONS, DEMO_QUIZ_RESULTS } from "@/lib/demo-data";
import { TeacherAnalyticsChart } from "@/components/dashboard/TeacherAnalyticsChart";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { TrendingUp, Users, BookOpen, Star } from "lucide-react";

const TEACHER_ID = "teacher-001";

export default function TeacherAnalyticsPage() {
  const myLessons = DEMO_LESSONS.filter((l) => l.teacher_id === TEACHER_ID);
  const results = DEMO_QUIZ_RESULTS.filter((r) =>
    myLessons.some((l) => l.id === r.lesson_id)
  );

  const topLessons = myLessons.map((l) => {
    const lessonResults = results.filter((r) => r.lesson_id === l.id);
    const avg = lessonResults.length
      ? Math.round(lessonResults.reduce((a, r) => a + r.score, 0) / lessonResults.length)
      : 0;
    return { ...l, avgScore: avg, attempts: lessonResults.length };
  }).sort((a, b) => b.attempts - a.attempts);

  return (
    <div className="p-6 lg:p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Analitik</h1>
        <p className="text-gray-500 mt-1">Performa pelajaran dan siswa.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Pelajaran" value={myLessons.length} icon={BookOpen} iconColor="text-blue-600" iconBg="bg-blue-50" />
        <StatsCard title="Total Percobaan Kuis" value={results.length} icon={Star} iconColor="text-yellow-600" iconBg="bg-yellow-50" />
        <StatsCard title="Siswa Aktif" value={4} icon={Users} iconColor="text-green-600" iconBg="bg-green-50" />
        <StatsCard
          title="Rata-rata Nilai"
          value={`${results.length ? Math.round(results.reduce((a, r) => a + r.score, 0) / results.length) : 0}%`}
          icon={TrendingUp}
          iconColor="text-purple-600"
          iconBg="bg-purple-50"
        />
      </div>

      <div className="mb-8">
        <TeacherAnalyticsChart data={TEACHER_ANALYTICS_DATA} />
      </div>

      {/* Top lessons table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Performa Per Pelajaran</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Pelajaran</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Mapel</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Percobaan Kuis</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3">Rata-rata Nilai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {topLessons.map((lesson) => (
                  <tr key={lesson.id} className="hover:bg-gray-50">
                    <td className="py-3 pr-4 text-sm font-medium text-gray-900">{lesson.title}</td>
                    <td className="py-3 pr-4 text-sm text-gray-500">{lesson.subject}</td>
                    <td className="py-3 pr-4 text-sm text-gray-600">{lesson.attempts}</td>
                    <td className="py-3">
                      <span className={`font-semibold text-sm ${lesson.avgScore >= 80 ? "text-green-600" : lesson.avgScore > 0 ? "text-orange-500" : "text-gray-400"}`}>
                        {lesson.avgScore > 0 ? `${lesson.avgScore}%` : "N/A"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
