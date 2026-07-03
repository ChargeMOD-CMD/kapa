import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import { LazyImage, cn } from './LazyImage';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

interface MediaCarouselProps {
  items: { url: string; alt?: string }[];
  className?: string;
  effect?: 'slide' | 'fade';
  autoPlayDelay?: number;
  slidesPerView?: number | 'auto';
  spaceBetween?: number;
  breakpoints?: any;
}

export function MediaCarousel({ 
  items, 
  className,
  effect = 'slide',
  autoPlayDelay = 3000,
  slidesPerView = 1,
  spaceBetween = 0,
  breakpoints
}: MediaCarouselProps) {
  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <Swiper
        modules={[Autoplay, ...(effect === 'fade' ? [EffectFade] : []), Navigation]}
        effect={effect}
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        breakpoints={breakpoints}
        autoplay={{
          delay: autoPlayDelay,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full h-full"
      >
        {items.map((item, idx) => (
          <SwiperSlide key={idx} className="w-full h-full">
            <LazyImage 
              src={item.url} 
              alt={item.alt || `Slide ${idx}`} 
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
