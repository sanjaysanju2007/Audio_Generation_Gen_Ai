import React, { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Download } from 'lucide-react'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

/**
 * Custom pastel-themed HTML5 audio player backed by a real <audio> element.
 */
export default function AudioPlayer({ src }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
    setLoadFailed(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.load()
    }
  }, [src])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setIsPlaying(false)
      }
    } else {
      audio.pause()
    }
  }

  const handleSeek = (e) => {
    const nextTime = Number(e.target.value)
    setCurrentTime(nextTime)
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime
    }
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    const nextMuted = !isMuted
    audioRef.current.muted = nextMuted
    setIsMuted(nextMuted)
  }

  const progressPercent = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0

  return (
    <div className="w-full max-w-lg rounded-2xl border border-purple-200/80 bg-white/85 p-4 sm:p-5 shadow-[0_10px_30px_rgba(139,92,246,0.10)] backdrop-blur-md">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false)
          setCurrentTime(0)
        }}
        onError={() => setLoadFailed(true)}
      />

      {loadFailed ? (
        <div className="space-y-3 text-center">
          <audio controls src={src} className="w-full" />
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 hover:text-purple-700 underline underline-offset-2"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open audio file directly</span>
          </a>
        </div>
      ) : (
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause podcast' : 'Play podcast'}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-pink-500 text-white shadow-[0_6px_18px_rgba(139,92,246,0.30)] transition-all duration-200 hover:scale-105 hover:shadow-[0_8px_22px_rgba(168,85,247,0.38)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-5 w-5 translate-x-0.5 fill-current" aria-hidden="true" />
            )}
          </button>

          {/* Progress Bar + Timestamps */}
          <div className="flex-1 min-w-0">
            <div className="relative flex items-center">
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                disabled={!duration}
                aria-label="Podcast playback progress"
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-purple-100 accent-purple-600 disabled:cursor-default"
                style={{
                  background: `linear-gradient(to right, #9333ea ${progressPercent}%, #ede9fe ${progressPercent}%)`,
                }}
              />
            </div>

            <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-[#6B6285] tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <span>{duration ? formatTime(duration) : '--:--'}</span>
            </div>
          </div>

          {/* Mute Toggle & Download */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#5E547A] transition-colors hover:bg-purple-50 hover:text-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={src}
              download
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download podcast audio"
              title="Download audio"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#5E547A] transition-colors hover:bg-purple-50 hover:text-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
