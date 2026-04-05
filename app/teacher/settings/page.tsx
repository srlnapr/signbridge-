import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bell, Shield } from "lucide-react";

export default function TeacherSettingsPage() {
  return (
    <div className="p-6 lg:p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Pengaturan</h1>
        <p className="text-gray-500 mt-1">Kelola profil dan preferensi Anda.</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Shield size={16} className="text-blue-600" />
              Profil Guru
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Nama Lengkap</Label>
              <Input defaultValue="Ibu Sari Dewi" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="sari@signbridge.id" type="email" />
            </div>
            <div className="space-y-2">
              <Label>Nama Sekolah</Label>
              <Input defaultValue="SLB Negeri 1 Jakarta" />
            </div>
            <Button variant="gradient" size="sm">Simpan Perubahan</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Bell size={16} className="text-green-600" />
              Notifikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Pengaturan notifikasi email untuk aktivitas siswa.</p>
            <div className="mt-4 space-y-3">
              {["Siswa menyelesaikan pelajaran", "Kuis baru dikerjakan", "Siswa baru mendaftar"].map((notif) => (
                <div key={notif} className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">{notif}</span>
                  <div className="w-8 h-4 bg-blue-500 rounded-full" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
