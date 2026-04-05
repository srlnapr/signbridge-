import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DEMO_LESSONS, DEMO_PROFILES } from "@/lib/demo-data";
import { BookOpen, CheckCircle, XCircle, Eye } from "lucide-react";
import Link from "next/link";

export default function AdminLessonsPage() {
  return (
    <div className="p-6 lg:p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Semua Pelajaran</h1>
        <p className="text-gray-500 mt-1">{DEMO_LESSONS.length} pelajaran di platform</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Daftar Pelajaran</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Pelajaran</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Guru</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Mapel</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {DEMO_LESSONS.map((lesson) => {
                  const teacher = DEMO_PROFILES.find((p) => p.id === lesson.teacher_id);
                  return (
                    <tr key={lesson.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                            <BookOpen size={14} className="text-blue-600" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate max-w-48">{lesson.title}</p>
                            <p className="text-xs text-gray-400">{lesson.class_level}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 pr-4 text-sm text-gray-600">{teacher?.full_name || "-"}</td>
                      <td className="py-4 pr-4">
                        <Badge variant="secondary" className="text-xs">{lesson.subject}</Badge>
                      </td>
                      <td className="py-4 pr-4">
                        <Badge variant="success" className="text-xs flex items-center gap-1 w-fit">
                          <CheckCircle size={10} />
                          Disetujui
                        </Badge>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="h-7 text-xs gap-1" asChild>
                            <Link href={`/student/lessons/${lesson.id}`}>
                              <Eye size={12} />
                              Lihat
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm" className="h-7 text-xs text-red-500 hover:text-red-600 gap-1">
                            <XCircle size={12} />
                            Hapus
                          </Button>
                        </div>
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
