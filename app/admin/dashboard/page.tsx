import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DEMO_PROFILES, DEMO_LESSONS } from "@/lib/demo-data";
import { Users, BookOpen, GraduationCap, School, CheckCircle } from "lucide-react";

export default function AdminDashboardPage() {
  const total = DEMO_PROFILES.length;
  const teachers = DEMO_PROFILES.filter((p) => p.role === "teacher").length;
  const students = DEMO_PROFILES.filter((p) => p.role === "student").length;
  const lessons = DEMO_LESSONS.length;

  return (
    <div className="p-6 lg:p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Pantau statistik platform SignBridge.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total Pengguna"
          value={total}
          icon={Users}
          iconColor="text-blue-600"
          iconBg="bg-blue-50"
          trend={{ value: "+3 bulan ini", positive: true }}
        />
        <StatsCard
          title="Guru"
          value={teachers}
          icon={School}
          iconColor="text-purple-600"
          iconBg="bg-purple-50"
        />
        <StatsCard
          title="Siswa"
          value={students}
          icon={GraduationCap}
          iconColor="text-green-600"
          iconBg="bg-green-50"
          trend={{ value: "+4 bulan ini", positive: true }}
        />
        <StatsCard
          title="Total Pelajaran"
          value={lessons}
          icon={BookOpen}
          iconColor="text-orange-600"
          iconBg="bg-orange-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent users */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Pengguna Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {DEMO_PROFILES.slice(1, 6).map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="text-xs bg-gradient-to-br from-blue-400 to-indigo-500 text-white">
                      {user.full_name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.full_name}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </div>
                  <Badge
                    variant={user.role === "teacher" ? "secondary" : "outline"}
                    className="text-xs shrink-0"
                  >
                    {user.role === "teacher" ? "Guru" : user.role === "student" ? "Siswa" : "Admin"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent lessons */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Pelajaran Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {DEMO_LESSONS.map((lesson) => (
                <div key={lesson.id} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <BookOpen size={14} className="text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{lesson.title}</p>
                    <p className="text-xs text-gray-400">{lesson.subject} · {lesson.class_level}</p>
                  </div>
                  <Badge variant="success" className="text-xs shrink-0 flex items-center gap-1">
                    <CheckCircle size={10} />
                    Aktif
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
