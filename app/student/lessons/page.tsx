'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import LessonCard from '@/components/dashboard/LessonCard'
import { demoLessons } from '@/lib/demo-data'

const subjects = ['All', 'Mathematics', 'Science', 'Bahasa Indonesia', 'Social Studies']

export default function StudentLessons() {
  const [search, setSearch] = useState('')
  const [subject, setSubject] = useState('All')

  const filtered = demoLessons.filter(l => l.is_published && (subject === 'All' || l.subject === subject) && (l.title.toLowerCase().includes(search.toLowerCase()) || l.description.toLowerCase().includes(search.toLowerCase())))

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Lessons</h1>
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input placeholder="Search lessons..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {subjects.map(s => (
          <Button key={s} size="sm" variant={subject === s ? 'default' : 'outline'} onClick={() => setSubject(s)}>{s}</Button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No lessons found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(lesson => <LessonCard key={lesson.id} lesson={lesson} />)}
        </div>
      )}
    </div>
  )
}
