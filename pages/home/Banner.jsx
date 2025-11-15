"use client";

import Image from "next/image";
import banner from "@/public/banner.jpeg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import AnimeCard from "@/components/AnimeCard";

export default function Banner() {
  return (
    <div className="w-full relative">
      {/* <div className="absolute top-1/2 left-1/2 z-50 transform -translate-x-1/2 -translate-y-1/2">
        <AnimeCard />
      </div>

      <div className="absolute z-40 transform -translate-x-1/2 -translate-y-1/2 rotate-[-6deg] top-[51%] left-[40%] hidden sm:block">
        <AnimeCard />
      </div>
      <div className="absolute z-40 transform -translate-x-1/2 -translate-y-1/2 rotate-6 top-[51%] left-[60%] hidden sm:block">
        <AnimeCard />
      </div>
      <div className="absolute z-30 transform -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] top-[53%] left-[33%] hidden md:block">
        <AnimeCard />
      </div>
      <div className="absolute z-30 transform -translate-x-1/2 -translate-y-1/2 rotate-8 top-[53%] left-[68%] hidden md:block">
        <AnimeCard />
      </div> */}

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="w-full h-auto"
      >
        {[1, 2, 3].map((i) => (
          <SwiperSlide key={i}>
            <Image
              src={banner}
              alt={`banner-${i}`}
              width={1920}
              height={600}
              className="w-full h-auto object-cover rounded-md"
              priority
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
