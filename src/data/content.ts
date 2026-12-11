import {
  Award,
  Clock,
  GraduationCap,
  Laptop,
  Target,
  Terminal,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import avatarDmitry from '@/assets/avatars/dmitry.png'
import avatarAnna from '@/assets/avatars/anna.png'
import avatarIgor from '@/assets/avatars/igor.png'
import avatarMaria from '@/assets/avatars/maria.png'
import avatarPavel from '@/assets/avatars/pavel.png'

export interface CourseModule {
  id: number
  title: string
  description: string
}

export const courseModules: CourseModule[] = [
  {
    id: 1,
    title: 'Введение в Linux',
    description:
      'История и философия Linux, обзор дистрибутивов, установка Ubuntu, знакомство с графическим окружением и терминалом.',
  },
  {
    id: 2,
    title: 'Bash и командная строка',
    description:
      'Навигация по файловой системе, работа с файлами, конвейеры и перенаправление потоков, написание первых bash-скриптов.',
  },
  {
    id: 3,
    title: 'Пользователи и права',
    description:
      'Управление пользователями и группами, права доступа chmod и chown, sudo, ACL и безопасное разграничение доступа.',
  },
  {
    id: 4,
    title: 'systemd и службы',
    description:
      'Устройство systemd, управление юнитами и сервисами, journalctl, автозагрузка, таймеры вместо cron.',
  },
  {
    id: 5,
    title: 'Сетевое администрирование',
    description:
      'Настройка сетевых интерфейсов, DNS и DHCP, диагностика сети с ping, ss, tcpdump и nmap, базовая маршрутизация.',
  },
  {
    id: 6,
    title: 'Безопасность',
    description:
      'SSH и ключи доступа, файрвол ufw и nftables, fail2ban, аудит системы и принципы минимизации поверхности атаки.',
  },
]

export interface Advantage {
  icon: LucideIcon
  title: string
  description: string
}

export const advantages: Advantage[] = [
  {
    icon: Terminal,
    title: 'Практика в терминале',
    description:
      '80% курса — работа в реальной консоли на собственной виртуальной машине, а не пассивный просмотр лекций.',
  },
  {
    icon: Users,
    title: 'Менторская поддержка',
    description:
      'Код-ревью домашних заданий и ответы на вопросы от практикующих системных администраторов в течение суток.',
  },
  {
    icon: Award,
    title: 'Сертификат и портфолио',
    description:
      'Итоговый проект — настроенный с нуля боевой сервер, который не стыдно показать на собеседовании.',
  },
  {
    icon: Clock,
    title: 'Гибкий график',
    description:
      'Записи уроков остаются навсегда: учитесь в своём темпе и совмещайте курс с учёбой или работой.',
  },
]

export interface Review {
  name: string
  role: string
  text: string
  avatar: string
}

export const reviews: Review[] = [
  {
    name: 'Дмитрий К.',
    role: 'студент 3 курса, ИТ-специальность',
    text: 'До курса боялся чёрного окна терминала. Через два месяца спокойно поднял свой первый веб-сервер на Ubuntu и развернул на нём пет-проект. Модуль по сетям — просто огонь.',
    avatar: avatarDmitry,
  },
  {
    name: 'Анна С.',
    role: 'junior DevOps-инженер',
    text: 'Пришла на курс с нулевым опытом администрирования. Разбор systemd и прав доступа помог уверенно пройти техническое собеседование и получить первый оффер.',
    avatar: avatarAnna,
  },
  {
    name: 'Игорь В.',
    role: 'студент колледжа',
    text: 'Понравился формат: короткие уроки, много практики, менторы реально отвечают. Bash-скрипты теперь пишу для автоматизации учебных лабораторных.',
    avatar: avatarIgor,
  },
  {
    name: 'Мария Л.',
    role: 'системный администратор',
    text: 'Работала эникеем, хотела систематизировать знания. Курс закрыл пробелы в сетях и безопасности — настроила VPN и файрвол для всего офиса самостоятельно.',
    avatar: avatarMaria,
  },
  {
    name: 'Павел Т.',
    role: 'выпускник курса',
    text: 'Итоговый проект стал главным аргументом на собеседовании: показал настроенный сервер с мониторингом и рассказал, как всё работает. Взяли с первого раза.',
    avatar: avatarPavel,
  },
]

export interface PricingPlan {
  name: string
  price: string
  period: string
  features: string[]
  featured: boolean
  cta: string
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Базовый',
    price: '9 900 ₽',
    period: 'весь курс',
    features: [
      '6 модулей, 40+ уроков',
      'Доступ к записям навсегда',
      'Проверка домашних заданий',
      'Сертификат об окончании',
    ],
    featured: false,
    cta: 'Выбрать тариф',
  },
  {
    name: 'Оптимальный',
    price: '16 900 ₽',
    period: 'весь курс',
    features: [
      'Всё из тарифа «Базовый»',
      'Личный ментор и код-ревью',
      'Разбор резюме и mock-собеседование',
      'Закрытый чат потока',
      'Доступ к обновлениям курса',
    ],
    featured: true,
    cta: 'Записаться',
  },
  {
    name: 'Командный',
    price: '39 900 ₽',
    period: 'до 5 человек',
    features: [
      'Всё из тарифа «Оптимальный»',
      'Групповые практикумы',
      'Индивидуальный трек обучения',
      'Отчётность для работодателя',
    ],
    featured: false,
    cta: 'Обсудить условия',
  },
]

export interface AboutCard {
  icon: LucideIcon
  title: string
  description: string
}

export const aboutCards: AboutCard[] = [
  {
    icon: GraduationCap,
    title: 'Кому подходит',
    description:
      'Студентам IT-специальностей и junior-специалистам 18–30 лет. Опыт не нужен: начинаем с установки системы и первых команд.',
  },
  {
    icon: Target,
    title: 'Что даст курс',
    description:
      'Уверенную работу в терминале, настройку серверов и сетей, навыки, которые требуют в вакансиях системного администратора.',
  },
  {
    icon: Laptop,
    title: 'Формат обучения',
    description:
      'Видеоуроки, практические задания на виртуальных машинах, разборы с менторами и итоговый проект. 8 недель, 6–8 часов в неделю.',
  },
]
