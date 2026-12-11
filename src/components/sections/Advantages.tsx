import { SectionHeader } from '@/components/SectionHeader'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { advantages } from '@/data/content'

export function Advantages() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <SectionHeader
        eyebrow="преимущества"
        title="Почему выбирают этот курс"
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {advantages.map((advantage) => (
          <Card
            key={advantage.title}
            className="bg-card/80 text-center transition-transform hover:-translate-y-1"
          >
            <CardHeader>
              <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary/15">
                <advantage.icon className="size-6 text-primary" aria-hidden />
              </div>
              <CardTitle className="text-lg">{advantage.title}</CardTitle>
              <CardDescription className="leading-relaxed">
                {advantage.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}
