import React from 'react'
import { Sparkles, AlertCircle, X } from 'lucide-react'

const TOPIC_SUGGESTIONS = [
  'Artificial Intelligence',
  'Future of Technology',
  'Space Exploration',
  'Startup Stories',
]

const MAX_TOPIC_LENGTH = 500

/**
 * Prominent glassmorphic podcast creation card with topic input,
 * character counter, clickable topic chips, validation, and primary CTA.
 */
export default function PodcastCreator({
  topic,
  onTopicChange,
  onGenerate,
  isGenerating,
  validationError,
  shakeInput,
  textareaRef,
}) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onGenerate()
  }

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !isGenerating) {
      e.preventDefault()
      onGenerate()
    }
  }

  const handleSuggestionClick = (suggestion) => {
    if (isGenerating) return
    onTopicChange(suggestion)
  }

  const charCount = topic.length

  return (
    <section aria-labelledby="creator-heading" className="w-full">
      <div className="rounded-3xl border border-white/80 bg-white/75 p-5 sm:p-8 shadow-[0_20px_50px_rgba(124,58,237,0.08)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(124,58,237,0.11)]">
        <form onSubmit={handleSubmit} noValidate>
          {/* Card Label Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <label
              id="creator-heading"
              htmlFor="podcast-topic"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E2744]"
            >
              <Sparkles className="h-4 w-4 text-purple-500" aria-hidden="true" />
              <span>Podcast Topic</span>
            </label>

            {topic.length > 0 && !isGenerating && (
              <button
                type="button"
                onClick={() => onTopicChange('')}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-[#6B6285] transition-colors hover:bg-purple-50 hover:text-[#3A2E5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
                aria-label="Clear topic input"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          {/* Textarea Container */}
          <div
            className={`relative rounded-2xl border bg-white/90 transition-all duration-200 ${
              validationError
                ? 'border-rose-300 ring-4 ring-rose-100/80'
                : 'border-purple-100/90 focus-within:border-purple-300 focus-within:ring-4 focus-within:ring-purple-200/45'
            } ${shakeInput ? 'animate-input-shake' : ''}`}
          >
            <textarea
              ref={textareaRef}
              id="podcast-topic"
              rows={4}
              maxLength={MAX_TOPIC_LENGTH}
              value={topic}
              disabled={isGenerating}
              onChange={(e) => onTopicChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type podcast topic here..."
              aria-invalid={Boolean(validationError)}
              aria-describedby={validationError ? 'topic-error topic-counter' : 'topic-counter'}
              className="w-full resize-none rounded-2xl bg-transparent px-4 pt-4 pb-10 text-base sm:text-[17px] leading-relaxed text-[#1E1B2E] placeholder:text-[#9A91B0] focus:outline-none disabled:cursor-not-allowed disabled:opacity-65"
            />

            {/* Bottom Input Metadata Bar */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3">
              <span className="text-xs text-[#8E85A5] hidden sm:inline">
                Tip: Press Ctrl + Enter to generate
              </span>
              <span
                id="topic-counter"
                className={`ml-auto text-xs font-medium tabular-nums transition-colors ${
                  charCount >= MAX_TOPIC_LENGTH
                    ? 'text-rose-500'
                    : charCount > MAX_TOPIC_LENGTH * 0.85
                      ? 'text-amber-600'
                      : 'text-[#7C7394]'
                }`}
              >
                {charCount} / {MAX_TOPIC_LENGTH}
              </span>
            </div>
          </div>

          {/* Inline Validation Message */}
          {validationError && (
            <div
              id="topic-error"
              role="alert"
              className="mt-2.5 flex items-center gap-1.5 text-sm font-medium text-rose-600 animate-state-enter"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Example Topic Suggestions */}
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7A7192] mb-2.5">
              Try an example topic
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Example podcast topics">
              {TOPIC_SUGGESTIONS.map((suggestion) => {
                const isSelected = topic.trim() === suggestion
                return (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={isGenerating}
                    onClick={() => handleSuggestionClick(suggestion)}
                    aria-pressed={isSelected}
                    className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 disabled:cursor-not-allowed disabled:opacity-55 ${
                      isSelected
                        ? 'border-purple-300 bg-gradient-to-r from-purple-100/90 via-fuchsia-50 to-pink-100/90 text-[#432B74] shadow-xs'
                        : 'border-purple-100/90 bg-gradient-to-r from-purple-50/70 to-pink-50/60 text-[#52496B] hover:border-purple-200 hover:bg-purple-50 hover:text-[#2E2447] hover:-translate-y-0.5 hover:shadow-xs active:translate-y-0'
                    }`}
                  >
                    {suggestion}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Primary CTA Button */}
          <div className="mt-6 sm:mt-7 flex justify-end">
            <button
              type="submit"
              disabled={isGenerating}
              className="group relative inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-pink-500 px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_28px_rgba(139,92,246,0.30)] transition-all duration-300 ease-out hover:from-purple-500 hover:via-fuchsia-500 hover:to-rose-400 hover:scale-[1.02] hover:shadow-[0_14px_34px_rgba(168,85,247,0.40)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 disabled:hover:shadow-[0_10px_28px_rgba(139,92,246,0.30)] cursor-pointer"
            >
              <span>{isGenerating ? 'Generating...' : '🎙️ Generate Podcast'}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
