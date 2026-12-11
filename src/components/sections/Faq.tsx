import { SectionHeader } from '@/components/SectionHeader'
import { Card, CardContent } from '@/components/ui/card'

const faqItems = [
  {
    question: 'Нужен ли опыт, чтобы начать курс?',
    answer:
      'Нет. Курс стартует с установки системы и первых команд в терминале. Достаточно уметь пользоваться компьютером и выделить 6–8 часов в неделю на практику.',
  },
  {
    question: 'Как проходят практические задания?',
    answer:
      'Каждый модуль завершается заданием на собственной виртуальной машине в облаке. Доступ к стенду сохраняется на весь период обучения, ошибки разбираем с ментором.',
  },
  {
    question: 'Что будет в итоговом проекте?',
    answer:
      'Настроенный с нуля production-сервер: SSH по ключам, файрвол, fail2ban, мониторинг и автоматические бэкапы. Проект защищается перед ментором и остаётся в вашем портфолио.',
  },
  {
    question: 'Выдаётся ли сертификат?',
    answer:
      'Да, именной сертификат об окончании — во всех тарифах. В тарифе «Оптимальный» и выше добавляем письменную рекомендацию ментора для работодателя.',
  },
  {
    question: 'Можно ли вернуть деньги, если курс не подойдёт?',
    answer:
      'Да: полный возврат в течение первых 14 дней после старта без объяснения причин.',
  },
]

export function Faq() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <SectionHeader
        eyebrow="faq"
        title="Частые вопросы"
        description="Отвечаем на то, что спрашивают чаще всего перед стартом."
      />
      <div className="mt-10 flex flex-col gap-3">
        {faqItems.map((item) => (
          <Card key={item.question} className="bg-card/80 py-0">
            <CardContent className="p-0">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-foreground select-none [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span
                    aria-hidden
                    className="font-mono text-primary transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-4 leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
