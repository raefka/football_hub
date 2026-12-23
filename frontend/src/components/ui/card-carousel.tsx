import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"


import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules"


interface CarouselProps {
  images: { src: string; alt: string }[]
  autoplayDelay?: number
  showPagination?: boolean
  showNavigation?: boolean
}

export const CardCarousel: React.FC<CarouselProps> = ({
  images,
  autoplayDelay = 1500,
  showPagination = true,
  showNavigation = true,
}) => {
  const css = `
  .swiper {
    width: 100%;
    padding-bottom: 58px;
  }

  .swiper-slide {
    background-position: center;
    background-size: cover;
    width: auto;
    height: auto;
  }

  .swiper-slide img {
    display: block;
    width: 100%;
  }

  .swiper-3d .swiper-slide-shadow-left {
    background-image: none;
  }
  .swiper-3d .swiper-slide-shadow-right{
    background: none;
  }

  .swiper-pagination-bullet {
    background: rgba(255, 255, 255, 0.35);
    opacity: 1;
    transition: all 0.3s ease;
  }
  .swiper-pagination-bullet-active {
    background: #C8FF3D;
    width: 22px;
    border-radius: 999px;
  }

  .swiper-button-next,
  .swiper-button-prev {
    color: #C8FF3D;
    width: 38px;
    height: 38px;
    border-radius: 999px;
    background: rgba(7, 12, 9, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.12);
    --swiper-navigation-size: 15px;
    transition: background 0.2s ease, color 0.2s ease;
  }
  .swiper-button-next:hover,
  .swiper-button-prev:hover {
    background: #C8FF3D;
    color: #07100A;
  }
  `
  return (
    <section className="w-full">
      <style>{css}</style>
      <div className="mx-auto w-full max-w-5xl rounded-[24px] border border-white/10 bg-white/[0.03] p-2 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] md:rounded-[36px] md:p-3">
        <div className="relative mx-auto flex w-full flex-col rounded-[20px] border border-white/10 bg-white/[0.04] p-2 md:rounded-[28px] md:p-3">
          <div className="flex w-full items-center justify-center gap-4">
            <div className="w-full">
              <Swiper
                spaceBetween={32}
                autoplay={{
                  delay: autoplayDelay,
                  disableOnInteraction: false,
                }}
                effect={"coverflow"}
                grabCursor={true}
                centeredSlides={true}
                loop={true}
                slidesPerView={"auto"}
                coverflowEffect={{
                  rotate: 0,
                  stretch: 0,
                  depth: 100,
                  modifier: 2.5,
                }}
                pagination={showPagination}
                navigation={showNavigation}
                modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
              >
                {images.map((image, index) => (
                  <SwiperSlide
                    key={index}
                    className="!w-[240px] sm:!w-[300px]"
                  >
                    <div className="size-full rounded-2xl">
                      <img
                        src={image.src}
                        width={500}
                        height={500}
                        className="h-[320px] w-[240px] rounded-2xl object-cover shadow-2xl transition-transform duration-500 hover:scale-[1.02] sm:h-[360px] sm:w-[300px]"
                        alt={image.alt}
                      />
                    </div>
                  </SwiperSlide>
                ))}
                {images.map((image, index) => (
                  <SwiperSlide
                    key={`dup-${index}`}
                    className="!w-[240px] sm:!w-[300px]"
                  >
                    <div className="size-full rounded-2xl">
                      <img
                        src={image.src}
                        width={200}
                        height={200}
                        className="h-[320px] w-[240px] rounded-2xl object-cover shadow-2xl transition-transform duration-500 hover:scale-[1.02] sm:h-[360px] sm:w-[300px]"
                        alt={image.alt}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
