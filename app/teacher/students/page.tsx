import { DEMO_PROFILES, DEMO_PROGRESS, DEMO_QUIZ_RESULTS, DEMO_LESSONS } from "@/lib/demo-data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const TEACHER_ID = "teacher-001";

export default function TeacherStudentsPage() {
  const myLessons = DEMO_LESSONS.filter((l) => l.teacher_id === TEACHER_ID);
  const students = DEMO_PROFILES.filter((p) => p.role === "student");

  return (
    <div className="p-6 lg:p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Data Siswa</h1>
        <p className="text-gray-500 mt-1">{students.length} siswa terdaftar</p>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <Input placeholder="Cari siswa..." className="pl-9" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Daftar Siswa & Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Siswa</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Sekolah</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Pelajaran Selesai</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Nilai Rata-rata</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.map((student) => {
                  const studentProgress = DEMO_PROGRESS.filter(
                    (p) => p.student_id === student.id && myLessons.some((l) => l.id === p.lesson_id)
                  );
                  const completedCount = studentProgress.filter((p) => p.completed).length;
                  const studentResults = DEMO_QUIZ_RESULTS.filter(
                    (r) => r.student_id === student.id && myLessons.some((l) => l.id === r.lesson_id)
                  );
                  const avgScore = studentResults.length
                    ? Math.round(studentResults.reduce((a, r) => a + r.score, 0) / studentResults.length)
                    : null;

                  const isActive = studentProgress.length > 0;

                  return (
                    <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs bg-blue-100 text-blue-700">
                              {student.full_name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{student.full_name}</p>
                            <p className="text-xs text-gray-400">{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 pr-4 text-sm text-gray-600">{student.school_name}</td>
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">{completedCount}/{myLessons.length}</span>
                          <Progress value={(completedCount / Math.max(myLessons.length, 1)) * 100} className="w-16 h-1.5" />
                        </div>
                      </td>
                      <td className="py-4 pr-4">
                        {avgScore !== null ? (
                          <span className={`font-semibold text-sm ${avgScore >= 80 ? "text-green-600" : "text-orange-500"}`}>
                            {avgScore}%
                          </span>
                        ) : (
                          <span className="text-gray-400 text-sm">Belum ada</span>
                        )}
                      </td>
                      <td className="py-4">
                        <Badge variant={isActive ? "success" : "secondary"}>
                          {isActive ? "Aktif" : "Belum Mulai"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
