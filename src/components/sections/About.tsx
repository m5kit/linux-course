import { SectionHeader } from '@/components/SectionHeader'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { aboutCards } from '@/data/content'
import teacherPhoto from '@/assets/avatars/teacher.png'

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
      <Card className="mt-8 bg-card/80">
        <CardContent className="flex flex-col items-center gap-6 pt-6 sm:flex-row sm:items-center">
          <img
            src={teacherPhoto}
            alt="Фото преподавателя курса"
            className="size-28 shrink-0 rounded-full object-cover ring-4 ring-primary/30"
          />
          <div className="text-center sm:text-left">
            <p className="text-lg font-semibold text-foreground">
              Михаил Кузнецов
            </p>
            <p className="text-sm text-primary">автор и ведущий преподаватель</p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Практикующий системный администратор с 10-летним опытом:
              облачная инфраструктура, виртуализация KVM/QEMU и автоматизация
              на bash. Ведёт практикумы и разбирает итоговые проекты.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
