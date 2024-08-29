/* eslint-disable no-unused-vars */
import React from "react";
import { banner } from "../data";

const Banner = () => {
  const { titlePart1, titlePart2, subtitle, textBtn } = banner;

  return (
    <section className="bg-black h-[790px]">
      <div className="container mx-auto h-full">
        <div className="flex items-center h-full relative -space-x-48 lg:-space-x-24">
          <div className="text-white flex-1 z-10 pl-6 lg:pl-0">
            <h1
              className="h1 text-white mb-8 text-center [text-shadow:1px_1px_2px_var(--tw-shadow-color)] shadow-gray-700"
            >
              {titlePart1} <br />
              <span className="text-primary-200">{titlePart2}</span>
            </h1>
            <p
              className="max-w-[415px] text-body-md lg:text-body-lg mb-8 text-center [text-shadow:1px_1px_2px_var(--tw-shadow-color)] shadow-black text-yellow-200"
            >
              {subtitle}
            </p>
            <button className="btn btn-sm lg:btn-lg btn-secondary">
              {textBtn}
            </button>
          </div>
          <div
            className='bg-purple-50 w-full h-full bg-banner bg-cover bg-right lg:bg-center bg-no-repeat flex-1'
          ></div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
