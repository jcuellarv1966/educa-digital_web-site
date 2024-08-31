// eslint-disable-next-line no-unused-vars
import React from "react";
import Banner from "../components/Banner";
import About from "../components/About";
import Vision from "../components/Vision";
import Workouts from "../components/Workouts";
import Pricing from "../components/Pricing";
import Community from "../components/Community";
import Faq from "../components/Faq";
import Join from "../components/Join";

const Home = () => {
  return (
    <div className="max-w-[1440px] mx-auto overflow-hidden relative">
      <Banner />
      <About />
      <Vision />
      <Workouts />
      <Pricing />
      <Community />
      <Faq />
      <Join />
    </div>
  );
};

export default Home;
