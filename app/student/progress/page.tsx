import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DEMO_LESSONS, DEMO_PROGRESS, DEMO_QUIZ_RESULTS, PROGRESS_CHART_DATA } from "@/lib/demo-data";
import { CheckCircle, Trophy, Star, BookOpen, TrendingUp } from "lucide-react";
import { ProgressChart } from "@/components/dashboard/ProgressChart";

const STUDENT_ID = "student-001";

export default function StudentProgressPage() {
  const myProgress = DEMO_PROGRESS.filter((p) => p.student_id === STUDENT_ID);
  const completedLessons = myProgress.filter((p) => p.completed);
  const myResults = DEMO_QUIZ_RESULTS.filter((r) => r.student_id === STUDENT_ID);
  const avgScore = myResults.length
    ? Math.round(myResults.reduce((a, r) => a + r.score, 0) / myResults.length)
    : 0;

  const badges = [
    { name: "Pelajar Aktif", icon: "🌟", desc: "Login 7 hari berturut-turut", earned: true },
    { name: "Juara Kuis", icon: "🏆", desc: "Nilai sempurna di kuis", earned: true },
    { name: "Pembaca Setia", icon: "📚", desc: "Selesaikan 3 pelajaran", earned: true },
    { name: "Ahli Matematika", icon: "🔢", desc: "Selesaikan semua pelajaran Matematika", earned: false },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Progres Belajar</h1>
        <p className="text-gray-500 mt-1">Pantau perkembangan belajarmu.</p>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Pelajaran Selesai", value: completedLessons.length, icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
          { label: "Rata-rata Nilai", value: `${avgScore}%`, icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Kuis Dikerjakan", value: myResults.length, icon: Star, color: "text-yellow-600", bg: "bg-yellow-50" },
          { label: "Total Pelajaran", value: DEMO_LESSONS.length, icon: BookOpen, color: "text-purple-600", bg: "bg-purple-50" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 mb-1">{s.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                  <s.icon className={s.color} size={18} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Progress chart */}
      <div className="mb-8">
        <ProgressChart data={PROGRESS_CHART_DATA} />
      </div>

      {/* Lesson completion list */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Status Pelajaran</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {DEMO_LESSONS.map((lesson) => {
                const prog = myProgress.find((p) => p.lesson_id === lesson.id);
                return (
                  <div key={lesson.id} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${prog?.completed ? "bg-green-100" : "bg-gray-100"}`}>
                      {prog?.completed ? (
                        <CheckCircle size={14} className="text-green-600" />
                      ) : (
                        <BookOpen size={14} className="text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{lesson.title}</p>
                      <div className="mt-1">
                        <Progress value={prog?.progress_percent || 0} className="h-1.5" />
                      </div>
                    </div>
                    <span className="text-xs text-gray-500 shrink-0">{prog?.progress_percent || 0}%</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Hasil Kuis Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myResults.map((result) => {
                const lesson = DEMO_LESSONS.find((l) => l.id === result.lesson_id);
                return (
                  <div key={result.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{lesson?.title}</p>
                      <p className="text-xs text-gray-500">{lesson?.subject}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-bold ${result.score >= 80 ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                      {result.score}%
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Badges */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Trophy size={16} className="text-yellow-500" />
            Pencapaian & Lencana
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.name}
                className={`rounded-2xl border p-4 text-center transition-all ${badge.earned ? "bg-yellow-50 border-yellow-200" : "bg-gray-50 opacity-50"}`}
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <p className="text-sm font-semibold text-gray-900">{badge.name}</p>
                <p className="text-xs text-gray-500 mt-1">{badge.desc}</p>
                {badge.earned && (
                  <Badge variant="success" className="mt-2 text-xs">Diraih</Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
