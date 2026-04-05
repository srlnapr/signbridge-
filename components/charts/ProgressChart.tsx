'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const subjectData = [
  { subject: 'Math', score: 85 },
  { subject: 'Science', score: 72 },
  { subject: 'Bahasa', score: 90 },
  { subject: 'Social', score: 65 },
]

const weeklyData = [
  { day: 'Mon', lessons: 2 },
  { day: 'Tue', lessons: 1 },
  { day: 'Wed', lessons: 3 },
  { day: 'Thu', lessons: 2 },
  { day: 'Fri', lessons: 4 },
  { day: 'Sat', lessons: 1 },
  { day: 'Sun', lessons: 0 },
]

export function SubjectProgressChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={subjectData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="subject" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
        <Tooltip formatter={(value) => [`${value}%`, 'Score']} />
        <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function WeeklyActivityChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={weeklyData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="day" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip formatter={(value) => [value, 'Lessons']} />
        <Line type="monotone" dataKey="lessons" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6' }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
