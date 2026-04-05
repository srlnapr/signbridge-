'use client'

import { useRef, useState, useCallback } from 'react'
import { Play, Pause, Volume2, Maximize } from 'lucide-react'
import { Subtitle } from '@/types'

interface VideoPlayerProps {
  src: string
  subtitles?: Subtitle[]
  onTimeUpdate?: (time: number) => void
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function VideoPlayer({ src, subtitles = [], onTimeUpdate }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)

  const currentSubtitle = subtitles.find(s => currentTime >= s.start_time && currentTime <= s.end_time)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (playing) { videoRef.current.pause(); setPlaying(false) }
    else { videoRef.current.play(); setPlaying(true) }
  }

  const handleTimeUpdate = useCallback(() => {
    if (!videoRef.current) return
    const t = videoRef.current.currentTime
    setCurrentTime(t)
    onTimeUpdate?.(t)
  }, [onTimeUpdate])

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    videoRef.current.currentTime = ratio * duration
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value)
    setVolume(v)
    if (videoRef.current) videoRef.current.volume = v
  }

  const handleFullscreen = () => {
    if (videoRef.current) videoRef.current.requestFullscreen()
  }

  return (
    <div className="relative bg-black rounded-xl overflow-hidden group">
      <video
        ref={videoRef}
        src={src}
        className="w-full aspect-video"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => setDuration(videoRef.current?.duration ?? 0)}
        onEnded={() => setPlaying(false)}
      />
      {currentSubtitle && (
        <div className="absolute bottom-16 left-0 right-0 flex justify-center pointer-events-none">
          <span className="bg-black/70 text-white text-sm px-4 py-1.5 rounded-lg max-w-2xl text-center">
            {currentSubtitle.text}
          </span>
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="flex items-center gap-1 mb-2 cursor-pointer" onClick={handleProgressClick}>
          <div className="w-full h-1.5 bg-white/30 rounded-full relative">
            <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }} />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={togglePlay} className="text-white hover:text-blue-400 transition-colors">
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
            <span className="text-white text-xs">{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-white" />
              <input type="range" min="0" max="1" step="0.05" value={volume} onChange={handleVolumeChange} className="w-20 accent-blue-500" />
            </div>
            <button onClick={handleFullscreen} className="text-white hover:text-blue-400 transition-colors">
              <Maximize className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
