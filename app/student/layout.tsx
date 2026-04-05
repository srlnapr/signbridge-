import { Sidebar } from "@/components/layout/Sidebar";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName="Andi Pratama" />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
