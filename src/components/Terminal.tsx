import { useEffect, useRef, useState } from 'react'

const COMMAND = 'fetch'
const PROMPT = 'student@linux-course:~$'

interface FetchLine {
  label: string
  value: string
}

const FETCH_LINES: FetchLine[] = [
  { label: 'OS', value: 'Ubuntu 24.04.1 LTS x86_64' },
  { label: 'Host', value: 'linux-course v1.0' },
  { label: 'Kernel', value: '6.8.0-45-generic' },
  { label: 'Shell', value: 'bash 5.2.21' },
  { label: 'Packages', value: '2847 (dpkg)' },
  { label: 'Uptime', value: '42 days, 7 hours' },
]

const TYPE_DELAY_MS = 140
const LINE_DELAY_MS = 320
const START_DELAY_MS = 600

export function Terminal() {
  const [typedChars, setTypedChars] = useState(0)
  const [visibleLines, setVisibleLines] = useState(0)
  const timerRef = useRef<number | null>(null)

  const commandDone = typedChars >= COMMAND.length

  useEffect(() => {
    const clear = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }

    if (!commandDone) {
      timerRef.current = window.setTimeout(
        () => setTypedChars((n) => n + 1),
        typedChars === 0 ? START_DELAY_MS : TYPE_DELAY_MS,
      )
    } else if (visibleLines < FETCH_LINES.length) {
      timerRef.current = window.setTimeout(
        () => setVisibleLines((n) => n + 1),
        visibleLines === 0 ? 400 : LINE_DELAY_MS,
      )
    }

    return clear
  }, [typedChars, visibleLines, commandDone])

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
      <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-4 py-3">
        <span className="size-3 rounded-full bg-red-500" aria-hidden />
        <span className="size-3 rounded-full bg-yellow-500" aria-hidden />
        <span className="size-3 rounded-full bg-green-500" aria-hidden />
        <span className="ml-3 font-mono text-xs text-muted-foreground">
          bash — student@linux-course
        </span>
      </div>
      <div className="min-h-64 p-4 font-mono text-sm leading-7 sm:text-base">
        <p className="break-all">
          <span className="text-primary">{PROMPT}</span>{' '}
          <span className="text-foreground">{COMMAND.slice(0, typedChars)}</span>
          {!commandDone && (
            <span className="animate-pulse text-primary">▊</span>
          )}
        </p>
        {FETCH_LINES.slice(0, visibleLines).map((line) => (
          <p key={line.label} className="break-words">
            <span className="text-primary">{line.label}:</span>{' '}
            <span className="text-foreground">{line.value}</span>
          </p>
        ))}
        {commandDone && visibleLines >= FETCH_LINES.length && (
          <p>
            <span className="text-primary">{PROMPT}</span>{' '}
            <span className="animate-pulse text-primary">▊</span>
          </p>
        )}
      </div>
    </div>
  )
}
