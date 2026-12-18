import React from 'react'
import { Mic } from 'lucide-react'

/**
 * Top navigation header featuring the Podly AI brand identity and AI Studio status badge.
 */
export default function Header() {
  return (
    <header className="w-full pt-5 sm:pt-7 pb-2 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/75 bg-white/65 px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_8px_30px_rgba(139,92,246,0.06)] backdrop-blur-md">
          {/* Brand Logo + Title + Subtitle */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-violet-400 to-pink-400 text-white shadow-[0_6px_16px_rgba(139,92,246,0.28)]">
              <Mic className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="block font-display text-base sm:text-lg font-bold tracking-tight text-[#1E1B2E] leading-tight">
                Podly AI
              </span>
              <p className="truncate text-xs sm:text-[13px] font-medium text-[#645C7A]">
                Your personal AI podcast studio
              </p>
            </div>
          </div>

          {/* Subtle AI Studio Status Indicator */}
          <div
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-purple-200/80 bg-gradient-to-r from-purple-50/90 via-pink-50/80 to-orange-50/80 px-3 py-1.5 text-xs font-semibold text-[#56437A] shadow-xs"
            aria-label="Status: AI Studio"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500" />
            </span>
            <span>AI Studio</span>
          </div>
        </div>
      </div>
    </header>
  )
}
