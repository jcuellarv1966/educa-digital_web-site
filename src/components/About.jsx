/* eslint-disable no-unused-vars */
import React from "react";
import { about } from "../data";
import { IoIosArrowDroprightCircle } from "react-icons/io";

const About = () => {
  const { title, subtitle1, subtitle2, icon, link } = about;

  return (
    <section
      name="about"
      className="py-[40px] md:py-[64px] lg:pt-[35px] lg:pb-[24px]"
      id="about"
    >
      <div className="container mx-auto px-[20px] lg:px-[135px]">
        <div className="section-title-group justify-start">
          <img src={icon} alt="" />
          <h2 className="h2 section-title">
            {title} <span className="text-primary-200">.</span>
          </h2>
        </div>
        <p className="md:text-body-md mb-12 text-justify">{subtitle1}</p>
        <p className="md:text-body-md mb-8 text-justify">{subtitle2}</p>
        <div>
          <a
            className="link flex items-center gap-x-4 hover:gap-x-6 transition-all"
            href="#"
          >
            {link}
            <IoIosArrowDroprightCircle className="text-2xl" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
