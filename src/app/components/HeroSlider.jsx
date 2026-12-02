"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const images = [
  { id: 1, src: "/slide1.jpg", alt: "School image 1" },
  { id: 2, src: "/slide2.jpg", alt: "School image 2" },
  { id: 3, src: "/slide3.jpg", alt: "School image 3" },
  { id: 4, src: "/slide4.jpg", alt: "School image 4" },
  { id: 5, src: "/slide5.jpg", alt: "School image 5" },
];

export default function HeroSlider() {
  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        speed={800}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        className="school-slider"
      >
        {images.map((image) => (
          <SwiperSlide key={image.id}>
            <div className="relative h-[250px] sm:h-[350px] md:h-[450px] w-full overflow-hidden rounded-xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={image.id === 1}
                sizes="(max-width: 768px) 100vw, 75vw"
                className="object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}