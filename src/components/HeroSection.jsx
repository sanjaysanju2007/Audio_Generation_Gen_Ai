import React from 'react'
import AudioWaveform from './AudioWaveform'

/**
 * Hero section introducing Podly AI with an animated ambient waveform.
 */
export default function HeroSection() {
  return (
    <section className="pt-8 pb-6 sm:pt-12 sm:pb-8 text-center">
      <div className="mx-auto max-w-2xl px-2">
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1E1B2E] leading-[1.15]">
          Your Ideas.{' '}
          <span className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-rose-400 bg-clip-text text-transparent">
            Your Podcast.
          </span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#5B5470] leading-relaxed">
          Transform any topic into an engaging podcast experience.
        </p>

        {/* Subtle animated audio waveform illustration */}
        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-white/80 bg-white/55 px-5 py-2 shadow-[0_4px_20px_rgba(167,139,250,0.08)] backdrop-blur-sm">
            <AudioWaveform variant="subtle" />
          </div>
        </div>
      </div>
    </section>
  )
}
