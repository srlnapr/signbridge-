'use client'

import { useEffect, useRef } from 'react'
import { Subtitle } from '@/types'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'

interface SubtitlePanelProps {
  subtitles: Subtitle[]
  currentTime: number
}

function formatTimestamp(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export default function SubtitlePanel({ subtitles, currentTime }: SubtitlePanelProps) {
  const activeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [currentTime])

  if (subtitles.length === 0) {
    return <p className="text-gray-500 text-sm py-4 text-center">No subtitles available for this lesson.</p>
  }

  return (
    <ScrollArea className="h-64">
      <div className="space-y-2 pr-3">
        {subtitles.map(sub => {
          const isActive = currentTime >= sub.start_time && currentTime <= sub.end_time
          return (
            <div key={sub.id} ref={isActive ? activeRef : null} className={cn('flex gap-3 p-3 rounded-lg transition-colors', isActive ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50')}>
              <span className="text-xs text-gray-400 font-mono mt-0.5 shrink-0">{formatTimestamp(sub.start_time)}</span>
              <p className={cn('text-sm', isActive ? 'text-blue-700 font-medium' : 'text-gray-700')}>{sub.text}</p>
            </div>
          )
        })}
      </div>
    </ScrollArea>
  )
}
