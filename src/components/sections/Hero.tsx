import { ArrowRight } from 'lucide-react'
import { Terminal } from '@/components/Terminal'
import { Button } from '@/components/ui/button'

interface HeroProps {
  onCtaClick: () => void
}

export function Hero({ onCtaClick }: HeroProps) {
  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
      <div className="text-center lg:text-left">
        <p className="font-mono text-sm tracking-widest text-primary uppercase">
          {'// онлайн-курс'}
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight break-words text-foreground sm:text-5xl">
          Linux: системное и{' '}
          <span className="text-primary">сетевое администрирование</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Освой администрирование с нуля за 8 недель: терминал, bash, серверы,
          сети и безопасность. Практика на реальных задачах — уже с первого
          занятия.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start sm:justify-center">
          <Button size="lg" onClick={onCtaClick} className="gap-2">
            Записаться
            <ArrowRight className="size-4" aria-hidden />
          </Button>
          <p className="font-mono text-sm text-muted-foreground">
            $ sudo apt install новая-профессия --ci-cd
          </p>
        </div>
      </div>
      <div className="flex justify-center lg:justify-end">
        <Terminal />
      </div>
    </div>
  )
}
