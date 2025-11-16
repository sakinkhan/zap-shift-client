import React from "react";
import casioImg from "../../../assets/brands/casio.png";
import amazonImg from "../../../assets/brands/amazon.png";
import moonstarImg from "../../../assets/brands/moonstar.png";
import starImg from "../../../assets/brands/star.png";
import start_peopleImg from "../../../assets/brands/start_people.png";
import randstadImg from "../../../assets/brands/randstad.png";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

const Brands = () => {
  const brandsLogos = [
    casioImg,
    amazonImg,
    moonstarImg,
    starImg,
    start_peopleImg,
    randstadImg,
  ];
  return (
    <div className="py-15">
      <h2 className="text-secondary font-extrabold text-3xl text-center py-10">
        We've helped thousands of sales teams
      </h2>
      <Swiper
        slidesPerView={4}
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
        }}
        loop={true}
        centeredSlides={true}
        spaceBetween={0}
        grabCursor={true}
        modules={[Autoplay]}
        className="mySwiper py-5"
      >
        {[...brandsLogos, ...brandsLogos].map((brand, index) => (
          <SwiperSlide key={index}>
            <img src={brand} alt="brand Logo" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Brands;
