import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DEMO_PROFILES } from "@/lib/demo-data";
import { Search, UserX, Shield } from "lucide-react";

export default function AdminUsersPage() {
  return (
    <div className="p-6 lg:p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Kelola Pengguna</h1>
        <p className="text-gray-500 mt-1">{DEMO_PROFILES.length} pengguna terdaftar</p>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <Input placeholder="Cari pengguna..." className="pl-9" />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Semua Pengguna</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Pengguna</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Peran</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Sekolah</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3 pr-4">Bergabung</th>
                  <th className="text-left text-xs font-semibold text-gray-500 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {DEMO_PROFILES.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs bg-gradient-to-br from-blue-400 to-indigo-500 text-white">
                            {user.full_name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{user.full_name}</p>
                          <p className="text-xs text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 pr-4">
                      <Badge
                        variant={
                          user.role === "admin"
                            ? "destructive"
                            : user.role === "teacher"
                            ? "secondary"
                            : "outline"
                        }
                        className="text-xs"
                      >
                        {user.role === "admin" ? "Admin" : user.role === "teacher" ? "Guru" : "Siswa"}
                      </Badge>
                    </td>
                    <td className="py-4 pr-4 text-sm text-gray-600">{user.school_name || "-"}</td>
                    <td className="py-4 pr-4 text-sm text-gray-500">
                      {new Date(user.created_at).toLocaleDateString("id-ID")}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                          <Shield size={12} />
                          Ubah Peran
                        </Button>
                        {user.role !== "admin" && (
                          <Button variant="ghost" size="sm" className="h-7 text-xs text-red-500 hover:text-red-600 gap-1">
                            <UserX size={12} />
                            Hapus
                          </Button>
                        )}
                      </div>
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
