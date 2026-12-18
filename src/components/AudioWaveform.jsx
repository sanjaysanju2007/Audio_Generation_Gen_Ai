import React from 'react'

const SUBTLE_BARS = [
  { height: 20, duration: '2.1s', delay: '0.0s' },
  { height: 34, duration: '1.7s', delay: '0.2s' },
  { height: 48, duration: '2.3s', delay: '0.4s' },
  { height: 30, duration: '1.9s', delay: '0.1s' },
  { height: 56, duration: '2.0s', delay: '0.35s' },
  { height: 42, duration: '1.6s', delay: '0.5s' },
  { height: 64, duration: '2.2s', delay: '0.15s' },
  { height: 38, duration: '1.8s', delay: '0.45s' },
  { height: 52, duration: '2.4s', delay: '0.25s' },
  { height: 28, duration: '1.7s', delay: '0.55s' },
  { height: 46, duration: '2.1s', delay: '0.05s' },
  { height: 32, duration: '1.9s', delay: '0.3s' },
  { height: 22, duration: '2.2s', delay: '0.4s' },
]

const ACTIVE_BARS = [
  { height: 24, duration: '0.95s', delay: '0.00s' },
  { height: 44, duration: '0.80s', delay: '0.12s' },
  { height: 58, duration: '1.05s', delay: '0.24s' },
  { height: 36, duration: '0.85s', delay: '0.08s' },
  { height: 64, duration: '0.90s', delay: '0.18s' },
  { height: 50, duration: '1.10s', delay: '0.30s' },
  { height: 68, duration: '0.78s', delay: '0.05s' },
  { height: 42, duration: '0.98s', delay: '0.22s' },
  { height: 60, duration: '0.88s', delay: '0.14s' },
  { height: 48, duration: '1.02s', delay: '0.28s' },
  { height: 64, duration: '0.82s', delay: '0.10s' },
  { height: 38, duration: '0.94s', delay: '0.20s' },
  { height: 52, duration: '1.08s', delay: '0.34s' },
  { height: 30, duration: '0.86s', delay: '0.16s' },
  { height: 22, duration: '0.96s', delay: '0.26s' },
]

/**
 * Reusable CSS-animated audio waveform illustration.
 * Supports "subtle" (ambient hero accent) and "active" (loading state).
 */
export default function AudioWaveform({ variant = 'subtle', className = '' }) {
  const isActive = variant === 'active'
  const bars = isActive ? ACTIVE_BARS : SUBTLE_BARS

  return (
    <div
      className={`flex items-center justify-center ${
        isActive ? 'h-16 gap-1.5 sm:gap-2' : 'h-10 gap-1.5'
      } ${className}`}
      aria-hidden="true"
    >
      {bars.map((bar, index) => (
        <span
          key={index}
          className={`inline-block rounded-full ${
            isActive
              ? 'w-1.5 bg-gradient-to-t from-purple-400 via-fuchsia-300 to-rose-300 animate-wave-active shadow-[0_0_10px_rgba(168,85,247,0.22)]'
              : 'w-1 bg-gradient-to-t from-purple-300/80 via-pink-300/80 to-orange-200/80 animate-wave-gentle'
          }`}
          style={{
            height: `${isActive ? bar.height : Math.round(bar.height * 0.6)}px`,
            '--wave-duration': bar.duration,
            '--wave-delay': bar.delay,
          }}
        />
      ))}
    </div>
  )
}
