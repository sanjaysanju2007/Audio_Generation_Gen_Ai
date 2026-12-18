import React from 'react'
import { Headphones, Sparkles, RotateCcw, AlertCircle } from 'lucide-react'
import AudioWaveform from './AudioWaveform'
import AudioPlayer from './AudioPlayer'

/**
 * Output / Audio Player section showing:
 * - "idle": Empty state with headphone illustration
 * - "loading": Three-dot indicator, "Creating podcast... please wait!", and active waveform
 * - "ready": "🎉 Podcast is ready! Click play to listen" and HTML5 AudioPlayer
 * - "error": "Oops! Something went wrong. Please try again" with retry option
 */
export default function PodcastPreviewCard({
  status,
  generatedTopic,
  audioFile,
  errorMessage,
  transitionPhase,
  onTryAnother,
  onRetry,
}) {
  const isTransitioningOut = transitionPhase === 'fading-out'

  return (
    <section aria-labelledby="preview-heading" aria-live="polite" className="w-full">
      <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-white/75 via-purple-50/45 to-pink-50/50 p-6 sm:p-10 shadow-[0_18px_45px_rgba(139,92,246,0.07)] backdrop-blur-xl">
        {/* Subtle decorative corner glow */}
        <div
          className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br from-pink-200/35 to-orange-100/35 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-gradient-to-tr from-purple-200/35 to-indigo-100/35 blur-2xl"
          aria-hidden="true"
        />

        {/* Animated State Wrapper */}
        <div
          key={status}
          className={`relative z-10 flex min-h-[210px] flex-col items-center justify-center text-center transition-all duration-200 ease-out ${
            isTransitioningOut
              ? 'opacity-0 translate-y-2 scale-[0.985]'
              : 'animate-state-enter'
          }`}
        >
          {status === 'idle' && (
            <>
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-100/80 via-pink-50 to-orange-50 text-purple-600 shadow-[0_8px_24px_rgba(168,85,247,0.12)]">
                <Headphones className="h-8 w-8" strokeWidth={1.85} aria-hidden="true" />
              </div>

              <h2
                id="preview-heading"
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1E1B2E]"
              >
                Your podcast will appear here.
              </h2>

              <p className="mt-2 max-w-md text-sm sm:text-base text-[#5E5674] leading-relaxed">
                Enter a topic above and generate your first podcast.
              </p>
            </>
          )}

          {status === 'loading' && (
            <>
              <div className="mb-4">
                <AudioWaveform variant="active" />
              </div>

              {/* Animated Three-Dot Loading Indicator */}
              <div className="mb-3 flex items-center justify-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-500 animate-dot-1" />
                <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400 animate-dot-2" />
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400 animate-dot-3" />
              </div>

              <h2
                id="preview-heading"
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1E1B2E]"
              >
                Creating podcast... please wait!
              </h2>

              {generatedTopic && (
                <p className="mt-2.5 inline-flex max-w-full items-center gap-1.5 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1 text-xs sm:text-sm font-medium text-[#5A4E78] shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-purple-500" aria-hidden="true" />
                  <span className="truncate max-w-[240px] sm:max-w-md">{generatedTopic}</span>
                </p>
              )}
            </>
          )}

          {status === 'ready' && (
            <>
              {generatedTopic && (
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-gradient-to-r from-purple-100/75 via-pink-50/85 to-orange-100/70 px-3.5 py-1 text-xs font-semibold text-[#553C85] shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                  <span className="truncate max-w-[220px] sm:max-w-sm">
                    Topic: {generatedTopic}
                  </span>
                </div>
              )}

              <h2
                id="preview-heading"
                className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E1B2E] mb-5"
              >
                🎉 Podcast is ready! Click play to listen
              </h2>

              <AudioPlayer src={audioFile} />

              <button
                type="button"
                onClick={onTryAnother}
                className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-purple-200/90 bg-white/85 px-4 py-2 text-sm font-semibold text-[#4A3B73] shadow-xs transition-all duration-200 hover:border-purple-300 hover:bg-purple-50/90 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 text-purple-500" aria-hidden="true" />
                <span>Create another podcast</span>
              </button>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-100/80 via-pink-50 to-orange-50 text-rose-500 shadow-[0_8px_24px_rgba(244,63,94,0.12)]">
                <AlertCircle className="h-7 w-7" strokeWidth={1.9} aria-hidden="true" />
              </div>

              <h2
                id="preview-heading"
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1E1B2E]"
              >
                {errorMessage || 'Oops! Something went wrong. Please try again'}
              </h2>

              <button
                type="button"
                onClick={onRetry}
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-purple-200/90 bg-white/85 px-5 py-2 text-sm font-semibold text-[#4A3B73] shadow-xs transition-all duration-200 hover:border-purple-300 hover:bg-purple-50/90 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 text-purple-500" aria-hidden="true" />
                <span>Try again</span>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
