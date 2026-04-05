"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  BookOpen,
  BarChart2,
  Settings,
  HelpCircle,
  TrendingUp,
  Upload,
  Users,
  ShieldCheck,
  FileText,
  LayoutDashboard,
} from "lucide-react";

const studentNav = [
  { href: "/student/dashboard", label: "Beranda", icon: Home },
  { href: "/student/lessons", label: "Pelajaran Saya", icon: BookOpen },
  { href: "/student/quiz", label: "Kuis", icon: HelpCircle },
  { href: "/student/progress", label: "Progres", icon: TrendingUp },
  { href: "/student/settings", label: "Pengaturan", icon: Settings },
];

const teacherNav = [
  { href: "/teacher/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/teacher/upload", label: "Upload Pelajaran", icon: Upload },
  { href: "/teacher/lessons", label: "Pelajaran Saya", icon: BookOpen },
  { href: "/teacher/students", label: "Siswa", icon: Users },
  { href: "/teacher/analytics", label: "Analitik", icon: BarChart2 },
  { href: "/teacher/settings", label: "Pengaturan", icon: Settings },
];

const adminNav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Kelola Pengguna", icon: Users },
  { href: "/admin/lessons", label: "Semua Pelajaran", icon: FileText },
];

interface SidebarProps {
  role: "student" | "teacher" | "admin";
  userName?: string;
}

export function Sidebar({ role, userName = "Pengguna" }: SidebarProps) {
  const pathname = usePathname();
  const navItems =
    role === "student" ? studentNav : role === "teacher" ? teacherNav : adminNav;

  const roleLabel =
    role === "student" ? "Siswa" : role === "teacher" ? "Guru" : "Admin";

  const roleColor =
    role === "student"
      ? "bg-blue-100 text-blue-700"
      : role === "teacher"
      ? "bg-purple-100 text-purple-700"
      : "bg-red-100 text-red-700";

  return (
    <aside className="hidden md:flex w-64 min-h-screen flex-col border-r bg-white shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="font-bold text-gray-900">SignBridge</span>
          <p className="text-xs text-gray-500">Platform Inklusif</p>
        </div>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-semibold text-sm">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{userName}</p>
            <span className={cn("text-xs px-1.5 py-0.5 rounded-full font-medium", roleColor)}>
              {roleLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Icon className={cn("w-4.5 h-4.5", isActive ? "text-blue-600" : "text-gray-400")} size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Back to home */}
      <div className="px-3 py-4 border-t">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all"
        >
          <Home size={18} className="text-gray-400" />
          Kembali ke Beranda
        </Link>
      </div>
    </aside>
  );
}
