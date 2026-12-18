import React, { useState, useRef, useEffect } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import PodcastCreator from './components/PodcastCreator'
import PodcastPreviewCard from './components/PodcastPreviewCard'

const WEBHOOK_URL = 'https://workflow.ccbp.in/webhook/123929a6-d78e-42f8-b094-76705182b3cd'
const FADE_DURATION_MS = 220

export default function App() {
  const [topic, setTopic] = useState('')
  const [generatedTopic, setGeneratedTopic] = useState('')
  const [audioFile, setAudioFile] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'ready' | 'error'
  const [transitionPhase, setTransitionPhase] = useState('visible') // 'visible' | 'fading-out'
  const [validationError, setValidationError] = useState('')
  const [shakeInput, setShakeInput] = useState(false)

  const textareaRef = useRef(null)
  const timersRef = useRef([])
  const abortControllerRef = useRef(null)

  const clearScheduledTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => {
    return () => {
      clearScheduledTimers()
      abortControllerRef.current?.abort()
    }
  }, [])

  const wait = (ms) =>
    new Promise((resolve) => {
      const id = setTimeout(resolve, ms)
      timersRef.current.push(id)
    })

  const handleTopicChange = (nextValue) => {
    setTopic(nextValue)
    if (validationError && nextValue.trim().length > 0) {
      setValidationError('')
    }
  }

  const handleGenerate = async (overrideTopic) => {
    if (status === 'loading' || transitionPhase === 'fading-out') return

    const candidate = typeof overrideTopic === 'string' ? overrideTopic : topic
    const trimmed = candidate.trim()

    if (!trimmed) {
      setValidationError('Please enter a podcast topic before generating.')
      setShakeInput(false)
      requestAnimationFrame(() => {
        setShakeInput(true)
      })
      const id = setTimeout(() => setShakeInput(false), 400)
      timersRef.current.push(id)
      textareaRef.current?.focus()
      return
    }

    clearScheduledTimers()
    abortControllerRef.current?.abort()

    const controller = new AbortController()
    abortControllerRef.current = controller

    setValidationError('')
    setErrorMessage('')
    setGeneratedTopic(trimmed)

    // Kick off the webhook request immediately while fading into loading state
    const requestPromise = fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text: trimmed }),
      signal: controller.signal,
    }).then(async (response) => {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }
      const data = await response.json()
      const payload = Array.isArray(data) ? data[0] : data
      const audioUrl = payload?.audioFile
      if (!audioUrl || typeof audioUrl !== 'string' || !audioUrl.trim()) {
        throw new Error('Missing audioFile in response')
      }
      return audioUrl.trim()
    })

    setTransitionPhase('fading-out')
    await wait(FADE_DURATION_MS)
    if (controller.signal.aborted) return

    setStatus('loading')
    setTransitionPhase('visible')

    try {
      const nextAudioUrl = await requestPromise
      if (controller.signal.aborted) return

      setAudioFile(nextAudioUrl)
      setTopic('')
      setTransitionPhase('fading-out')
      await wait(FADE_DURATION_MS)
      if (controller.signal.aborted) return

      setStatus('ready')
      setTransitionPhase('visible')
    } catch (err) {
      if (controller.signal.aborted || err?.name === 'AbortError') return

      setErrorMessage('Oops! Something went wrong. Please try again')
      setTransitionPhase('fading-out')
      await wait(FADE_DURATION_MS)
      if (controller.signal.aborted) return

      setStatus('error')
      setTransitionPhase('visible')
    }
  }

  const handleTryAnother = async () => {
    if (status === 'loading' || transitionPhase === 'fading-out') return
    clearScheduledTimers()
    setTopic('')
    setValidationError('')
    setTransitionPhase('fading-out')
    await wait(FADE_DURATION_MS)
    setStatus('idle')
    setTransitionPhase('visible')
    textareaRef.current?.focus()
  }

  const handleRetry = () => {
    const retryText = topic.trim() ? topic : generatedTopic
    handleGenerate(retryText)
  }

  const isGenerating = status === 'loading' || transitionPhase === 'fading-out'

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-[#FBF9FE] via-[#F7F2FC] to-[#FFF6F8] text-[#1E1B2E]">
      {/* Ambient Pastel Glowing Background Elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-float-slow absolute -top-28 -left-24 h-80 w-80 sm:h-[460px] sm:w-[460px] rounded-full bg-purple-200/45 blur-[100px]" />
        <div className="animate-float-reverse absolute top-1/4 -right-28 h-72 w-72 sm:h-[420px] sm:w-[420px] rounded-full bg-pink-200/40 blur-[100px]" />
        <div className="animate-float-slow absolute -bottom-32 left-1/3 h-72 w-72 sm:h-[400px] sm:w-[400px] rounded-full bg-orange-100/55 blur-[110px]" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />

        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 sm:gap-8 px-4 sm:px-6 pb-14">
          <HeroSection />

          <PodcastCreator
            topic={topic}
            onTopicChange={handleTopicChange}
            onGenerate={() => handleGenerate()}
            isGenerating={isGenerating}
            validationError={validationError}
            shakeInput={shakeInput}
            textareaRef={textareaRef}
          />

          <PodcastPreviewCard
            status={status}
            generatedTopic={generatedTopic}
            audioFile={audioFile}
            errorMessage={errorMessage}
            transitionPhase={transitionPhase}
            onTryAnother={handleTryAnother}
            onRetry={handleRetry}
          />
        </main>

        <footer className="pb-6 text-center text-xs text-[#7D7594]">
          <span>Podly AI Studio · Built for effortless audio storytelling</span>
        </footer>
      </div>
    </div>
  )
}
