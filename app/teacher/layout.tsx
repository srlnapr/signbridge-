import { Sidebar } from "@/components/layout/Sidebar";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="teacher" userName="Ibu Sari Dewi" />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
