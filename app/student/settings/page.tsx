"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Shield, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

function Toggle({ checked, onToggle }: { checked: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className={cn(
        "relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        checked ? "bg-blue-600" : "bg-gray-300"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-lg transition-transform",
          checked ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  );
}

export default function StudentSettingsPage() {
  const [subtitleSize, setSubtitleSize] = useState("16");
  const [simplifiedMode, setSimplifiedMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="p-6 lg:p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Pengaturan</h1>
        <p className="text-gray-500 mt-1">Sesuaikan pengalaman belajarmu.</p>
      </div>

      <div className="space-y-6">
        {/* Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Shield size={16} className="text-blue-600" />
              Profil
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Nama Lengkap</Label>
              <Input defaultValue="Andi Pratama" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="andi@signbridge.id" type="email" />
            </div>
            <div className="space-y-2">
              <Label>Nama Sekolah</Label>
              <Input defaultValue="SLB Negeri 1 Jakarta" />
            </div>
            <Button variant="gradient" size="sm">Simpan Perubahan</Button>
          </CardContent>
        </Card>

        {/* Accessibility */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Monitor size={16} className="text-purple-600" />
              Aksesibilitas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Ukuran Subtitle Default</Label>
              <Select value={subtitleSize} onValueChange={setSubtitleSize}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="12">Kecil (12px)</SelectItem>
                  <SelectItem value="16">Normal (16px)</SelectItem>
                  <SelectItem value="20">Besar (20px)</SelectItem>
                  <SelectItem value="24">Sangat Besar (24px)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Mode Teks Sederhana</p>
                <p className="text-xs text-gray-500">Tampilkan subtitle dalam bahasa yang lebih mudah</p>
              </div>
              <Toggle checked={simplifiedMode} onToggle={() => setSimplifiedMode(!simplifiedMode)} />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Bell size={16} className="text-green-600" />
              Notifikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Notifikasi Pelajaran Baru</p>
                <p className="text-xs text-gray-500">Dapatkan notifikasi saat ada pelajaran baru</p>
              </div>
              <Toggle checked={notifications} onToggle={() => setNotifications(!notifications)} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
