'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Hand } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/lib/auth-context'

const demoCredentials = [
  { role: 'Admin', email: 'admin@signbridge.com' },
  { role: 'Teacher', email: 'teacher1@signbridge.com' },
  { role: 'Student', email: 'student1@signbridge.com' },
]

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const result = await signIn(email, password)
    setLoading(false)
    if (result.error) { setError(result.error); return }
    // Determine redirect based on email
    if (email.includes('admin')) router.push('/admin/dashboard')
    else if (email.includes('teacher')) router.push('/teacher/dashboard')
    else router.push('/student/dashboard')
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-2">
          <div className="h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center">
            <Hand className="h-6 w-6 text-white" />
          </div>
        </div>
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Sign in to your SignBridge account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required /></div>
          <div><Label htmlFor="password">Password</Label><Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Any password works in demo" /></div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-xs font-semibold text-gray-600 mb-2">Demo Credentials (any password):</p>
          <div className="space-y-1">
            {demoCredentials.map(c => (
              <button key={c.role} onClick={() => setEmail(c.email)} className="w-full text-left text-xs flex justify-between px-2 py-1 rounded hover:bg-gray-200 transition-colors">
                <span className="font-medium text-gray-700">{c.role}</span>
                <span className="text-gray-500">{c.email}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          No account? <Link href="/sign-up" className="text-blue-600 hover:underline font-medium">Sign Up</Link>
        </p>
      </CardContent>
    </Card>
  )
}
