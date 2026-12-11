import { SectionHeader } from '@/components/SectionHeader'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { aboutCards } from '@/data/content'

export function About() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <SectionHeader
        eyebrow="о курсе"
        title="Администрирование, которое пригодится в работе"
        description="Курс построен вокруг реальных задач системного администратора — от первой команды до настроенного сервера."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {aboutCards.map((card) => (
          <Card key={card.title} className="bg-card/80">
            <CardHeader>
              <div className="mb-2 flex size-11 items-center justify-center rounded-lg bg-primary/15">
                <card.icon className="size-5 text-primary" aria-hidden />
              </div>
              <CardTitle>{card.title}</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                {card.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}
