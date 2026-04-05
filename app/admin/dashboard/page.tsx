'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import StatsCard from '@/components/dashboard/StatsCard'
import { demoUsers, demoLessons } from '@/lib/demo-data'
import { Users, BookOpen, GraduationCap, UserCog } from 'lucide-react'

export default function AdminDashboard() {
  const admins = demoUsers.filter(u => u.role === 'admin')
  const teachers = demoUsers.filter(u => u.role === 'teacher')
  const students = demoUsers.filter(u => u.role === 'student')

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Users" value={demoUsers.length} icon={<Users className="h-6 w-6" />} />
        <StatsCard title="Teachers" value={teachers.length} icon={<UserCog className="h-6 w-6" />} />
        <StatsCard title="Students" value={students.length} icon={<GraduationCap className="h-6 w-6" />} />
        <StatsCard title="Lessons" value={demoLessons.length} icon={<BookOpen className="h-6 w-6" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Recent Users</CardTitle></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead></TableRow></TableHeader>
              <TableBody>
                {demoUsers.slice(0, 5).map(u => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">{u.full_name}</TableCell>
                    <TableCell><Badge className={u.role === 'admin' ? 'bg-red-100 text-red-700 border-0' : u.role === 'teacher' ? 'bg-purple-100 text-purple-700 border-0' : 'bg-blue-100 text-blue-700 border-0'}>{u.role}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Recent Lessons</CardTitle></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead>Title</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
              <TableBody>
                {demoLessons.slice(0, 5).map(l => (
                  <TableRow key={l.id}>
                    <TableCell className="font-medium">{l.title}</TableCell>
                    <TableCell><Badge className={l.is_published ? 'bg-green-100 text-green-700 border-0' : 'bg-gray-100 text-gray-600 border-0'}>{l.is_published ? 'Published' : 'Draft'}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
