import { Quote } from 'lucide-react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { SectionHeader } from '@/components/SectionHeader'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card'
import { reviews } from '@/data/content'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export function Reviews() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionHeader
        eyebrow="отзывы"
        title="Что говорят выпускники"
        description="Студенты и junior-специалисты, которые уже прошли курс."
      />
      <div className="reviews-slider mt-12">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          loop
          navigation
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.name} className="h-auto pb-12">
              <Card className="h-full bg-card/80">
                <CardHeader>
                  <Quote className="size-6 text-primary" aria-hidden />
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-muted-foreground">
                    {review.text}
                  </p>
                </CardContent>
                <CardFooter className="flex-row items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={`Фото: ${review.name}`}
                    className="size-11 shrink-0 rounded-full object-cover ring-2 ring-primary/30"
                  />
                  <div className="flex flex-col gap-0.5">
                    <p className="font-semibold text-foreground">
                      {review.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {review.role}
                    </p>
                  </div>
                </CardFooter>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}
