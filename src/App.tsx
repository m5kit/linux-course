import { useCallback, useEffect, useRef, useState } from 'react'
import { SectionPagination } from '@/components/SectionPagination'
import { About } from '@/components/sections/About'
import { Advantages } from '@/components/sections/Advantages'
import { Contacts } from '@/components/sections/Contacts'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { Pricing } from '@/components/sections/Pricing'
import { Program } from '@/components/sections/Program'
import { Reviews } from '@/components/sections/Reviews'

const SECTIONS = [
  { id: 'hero', label: 'Главная' },
  { id: 'about', label: 'О курсе' },
  { id: 'program', label: 'Программа' },
  { id: 'advantages', label: 'Преимущества' },
  { id: 'reviews', label: 'Отзывы' },
  { id: 'pricing', label: 'Тарифы' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contacts', label: 'Контакты' },
] as const

const SECTION_IDS = SECTIONS.map((section) => section.id)
const SECTION_LABELS = SECTIONS.map((section) => section.label)

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string>(SECTION_IDS[0])

  useEffect(() => {
    const container = containerRef.current
    if (!container) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { root: container, threshold: 0.5 },
    )

    const sections = container.querySelectorAll('section')
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const scrollToContacts = useCallback(
    () => scrollToSection('contacts'),
    [scrollToSection],
  )

  const sectionClassName =
    'flex h-screen w-full snap-start items-center justify-center px-4 py-12 sm:px-8 max-sm:h-auto max-sm:min-h-screen'

  return (
    <div className="h-screen w-screen overflow-hidden bg-background text-foreground">
      <div
        ref={containerRef}
        className="h-full w-full snap-y snap-mandatory overflow-y-auto scroll-smooth max-sm:snap-none"
      >
        <section id="hero" className={sectionClassName}>
          <Hero onCtaClick={scrollToContacts} />
        </section>
        <section id="about" className={sectionClassName}>
          <About />
        </section>
        <section id="program" className={sectionClassName}>
          <Program />
        </section>
        <section id="advantages" className={sectionClassName}>
          <Advantages />
        </section>
        <section id="reviews" className={sectionClassName}>
          <Reviews />
        </section>
        <section id="pricing" className={sectionClassName}>
          <Pricing onCtaClick={scrollToContacts} />
        </section>
        <section id="faq" className={sectionClassName}>
          <Faq />
        </section>
        <section id="contacts" className={sectionClassName}>
          <Contacts />
        </section>
      </div>
      <SectionPagination
        sectionIds={SECTION_IDS}
        labels={SECTION_LABELS}
        activeId={activeId}
        onSelect={scrollToSection}
      />
    </div>
  )
}
