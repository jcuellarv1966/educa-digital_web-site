/* eslint-disable no-unused-vars */
import React from "react";
import { workouts } from "../data";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "../workoutSlider.css";
import { Navigation } from "swiper/modules";

const WorkoutSlider = () => {
  const { programs } = workouts;

  return (
    <Swiper
      slidesPerView={2}
      spaceBetween={32}
      navigation={true}
      // grabCursor={true}
      breakpoints={{
        768: {
          slidesPerView: 3,
        },
        1024: {
          slidesPerView: 4,
        },
      }}
      modules={[Navigation]}
      className="workoutSlider"
    >
      {programs.map((program, idx) => {
        const { image, name } = program;
        return (
          <SwiperSlide
            className="max-w-[320px] max-h-[320px] relative bg-purple-200"
            key={idx}
          >
            <img className="w-full h-full object-cover" src={image} alt="" />
            <div className="absolute left-[4px] sm:left-[8px] md:left-[10px] lg:left-[12px] xl:left-[32px] bottom-[20px] bg-white h-[44px] w-[252px] bg-opacity-70 px-[8px] flex items-center justify-center rounded-[1px]">
              <div className="font-primary font-extrabold text-xs sm:text-[12px] md:text-[12px] lg:text-[13px] xl:text-sm text-black text-center">
                {name}
              </div>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default WorkoutSlider;
