import { SectionHeader } from '@/components/SectionHeader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { courseModules } from '@/data/content'

export function Program() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <SectionHeader
        eyebrow="программа"
        title="6 модулей — от установки до безопасности"
        description="Каждый модуль завершается практическим заданием на собственной виртуальной машине."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {courseModules.map((module) => (
          <Card
            key={module.id}
            className="group bg-card/80 transition-colors hover:border-primary/50"
          >
            <CardHeader className="pb-2">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-bold text-primary">
                  {String(module.id).padStart(2, '0')}
                </span>
                <CardTitle className="text-lg">{module.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {module.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
