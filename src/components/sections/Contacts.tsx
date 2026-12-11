import { useState } from 'react'
import type { FormEvent } from 'react'
import { CheckCircle2, MessageCircle, Play, Send } from 'lucide-react'
import { SectionHeader } from '@/components/SectionHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const socialLinks = [
  { icon: Send, label: 'Telegram', href: 'https://t.me/linux_course' },
  { icon: MessageCircle, label: 'VK', href: 'https://vk.com/linux_course' },
  { icon: Play, label: 'YouTube', href: 'https://youtube.com/@linux-course' },
]

export function Contacts() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col">
      <SectionHeader
        eyebrow="контакты"
        title="Оставьте заявку"
        description="Перезвоним в течение рабочего дня, ответим на вопросы и поможем выбрать тариф."
      />
      <Card className="mt-10 bg-card/80">
        <CardContent className="pt-6">
          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <CheckCircle2 className="size-10 text-primary" aria-hidden />
              <p className="text-lg font-semibold text-foreground">
                Заявка отправлена!
              </p>
              <p className="text-muted-foreground">
                Спасибо, {name}. Мы свяжемся с вами по адресу {email} и
                телефону {phone}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-4 sm:flex-row">
                <Input
                  required
                  type="text"
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-label="Имя"
                />
                <Input
                  required
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-label="Email"
                />
                <Input
                  required
                  type="tel"
                  placeholder="+7 (900) 000-00-00"
                  pattern="^\\+?[0-9\\s\\-\\(\\)]{10,18}$"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  aria-label="Телефон"
                />
              </div>
              <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground select-none">
                <input
                  required
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                />
                Согласен на обработку персональных данных в соответствии с
                политикой конфиденциальности
              </label>
              <Button
                type="submit"
                disabled={!consent}
                className="sm:self-start"
              >
                Записаться
              </Button>
            </form>
          )}
        </CardContent>
      </Card>

      <div className="mt-10 flex items-center justify-center gap-6">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <link.icon className="size-5" aria-hidden />
          </a>
        ))}
      </div>

      <footer className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        <p>
          © 2026 Linux Course. Курс «Linux: системное и сетевое
          администрирование»
        </p>
        <p className="mt-1 font-mono text-xs">
          made with ❤ и sudo
        </p>
      </footer>
    </div>
  )
}
