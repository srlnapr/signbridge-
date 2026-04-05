'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/hooks/use-toast'

export default function StudentSettings() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [subtitles, setSubtitles] = useState(true)
  const [signOverlay, setSignOverlay] = useState(false)
  const [largeText, setLargeText] = useState(false)

  const handleSave = () => {
    toast({ title: 'Settings saved', description: 'Your preferences have been updated.' })
  }

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

      <Card className="mb-6">
        <CardHeader><CardTitle className="text-base">Profile Information</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <div><Label>Full Name</Label><p className="text-sm text-gray-700 mt-1">{user?.full_name}</p></div>
          <div><Label>Email</Label><p className="text-sm text-gray-700 mt-1">{user?.email}</p></div>
          <div><Label>Role</Label><p className="text-sm text-gray-700 mt-1 capitalize">{user?.role}</p></div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader><CardTitle className="text-base">Accessibility</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: 'Auto-show subtitles', state: subtitles, set: setSubtitles },
            { label: 'Show sign language overlay', state: signOverlay, set: setSignOverlay },
            { label: 'Large text mode', state: largeText, set: setLargeText },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="text-sm text-gray-700">{item.label}</span>
              <button onClick={() => item.set(!item.state)} className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${item.state ? 'bg-blue-600' : 'bg-gray-200'}`}>
                <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transform transition-transform mt-1 ${item.state ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Button onClick={handleSave}>Save Settings</Button>
    </div>
  )
}
