import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Autoplay, EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { Swiper } from "swiper/react";
import useReducedMotion from "../hooks/useReducedMotion";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

interface CardCarouselProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  gallery?: boolean;
  wide?: boolean;
}

export default function CardCarousel({
  children,
  className = "",
  delay,
  gallery = false,
  wide = false,
}: CardCarouselProps) {
  const slider = useRef<SwiperInstance | null>(null);
  const count = Children.count(children) || 1;
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const timed = Boolean(delay && !reducedMotion);

  // Swiper schedules a per-frame timer even between slides. Stop it entirely
  // off screen, without overriding a visitor's explicit pause when they return.
  useEffect(() => {
    const swiper = slider.current;
    if (!timed || !swiper) return;
    if (paused) {
      swiper.autoplay.stop();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (swiper.destroyed) return;
      if (entry.isIntersecting) {
        if (!swiper.autoplay.running) swiper.autoplay.start();
      } else {
        swiper.autoplay.stop();
      }
    });
    observer.observe(swiper.el);
    return () => observer.disconnect();
  }, [timed, paused]);

  return (
    <Swiper
      key={String(reducedMotion)}
      modules={[A11y, Autoplay, Pagination, Navigation, EffectCoverflow]}
      onSwiper={(swiper) => {
        slider.current = swiper;
      }}
      onFocusCapture={(event) => {
        if (timed && !event.target.closest(".carousel-play")) setPaused(true);
      }}
      a11y={{
        prevSlideMessage: "الشريحة السابقة",
        nextSlideMessage: "الشريحة التالية",
        paginationBulletMessage: "انتقل إلى الشريحة {{index}}",
        slideLabelMessage: "{{index}} من {{slidesLength}}",
      }}
      grabCursor
      loop={gallery}
      rewind={!gallery}
      speed={reducedMotion ? 0 : 650}
      autoplay={timed && { delay, pauseOnMouseEnter: true }}
      navigation
      pagination={{ clickable: true }}
      effect={gallery ? "coverflow" : "slide"}
      coverflowEffect={{ rotate: 0, depth: 155, stretch: -12, slideShadows: false }}
      centeredSlides={gallery}
      slidesPerView={gallery ? "auto" : 1}
      spaceBetween={gallery ? 0 : 28}
      breakpoints={
        gallery
          ? undefined
          : {
              768: { slidesPerView: Math.min(count, 2) },
              1024: { slidesPerView: Math.min(count, wide ? 2 : 3) },
            }
      }
      className={`card-carousel ${className}`}
    >
      {children}
      {timed && (
        <button
          type="button"
          slot="container-end"
          className="carousel-play"
          aria-label={paused ? "تشغيل عرض الشرائح" : "إيقاف عرض الشرائح مؤقتًا"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </Swiper>
  );
}
