"use client";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";
import Image, { StaticImageData } from "next/image";
import MainContainer from "@/shared/container/MainContainer";

export default function Banner() {
  return (
    <section>
      <MainContainer>
        <div className="relative mt-5">
          <Swiper
            pagination={{ clickable: true }}
            modules={[Pagination]}
            className="mySwiper"
            centeredSlides={true}
            loop={true}
          >
            {Array.from({ length: 4 }).map((image, index) => (
              <SwiperSlide key={index}>
                <Image
                className="w-full h-[300px] rounded-md"
                  src="https://wallpapers.com/images/hd/pubg-banner-1920-x-1080-background-mezfe06cb0pbrlb2.jpg"
                  alt="banner"
                  width={500}
                  height={500}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </MainContainer>
    </section>
  );
}
