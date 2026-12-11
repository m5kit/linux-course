import { Check } from 'lucide-react'
import { SectionHeader } from '@/components/SectionHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { pricingPlans } from '@/data/content'
import { cn } from '@/lib/utils'

interface PricingProps {
  onCtaClick: () => void
}

export function Pricing({ onCtaClick }: PricingProps) {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <SectionHeader
        eyebrow="тарифы"
        title="Выберите формат обучения"
        description="Рассрочка от банка-партнёра и скидка 20% для студентов очной формы."
      />
      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              'relative flex flex-col bg-card/80',
              plan.featured &&
                'overflow-visible border-primary shadow-xl shadow-primary/10 lg:scale-105',
            )}
          >
            {plan.featured && (
              <Badge className="absolute -top-3 left-1/2 z-10 -translate-x-1/2">
                Популярный
              </Badge>
            )}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>
                <span className="text-3xl font-bold text-foreground">
                  {plan.price}
                </span>{' '}
                <span className="text-sm">/ {plan.period}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden
                    />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                variant={plan.featured ? 'default' : 'outline'}
                onClick={onCtaClick}
              >
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
