import React from "react";
import hero from "../../../assets/hero.png";

const Hero = () => {
  return (
    <div className="h-[600px] w-full bg-gray-200">
      <img
        src={hero}
        alt=""
        className="h-[600px] w-full object-cover object-top"
      />
      <div className="absolute top-72 left-36 space-y-6 w-[90%] ">
        <h1 className="text-3xl text-white text-semibold w-[45%] tracking-wide  ">
          Bringing Comfort & Innovation to Every Corner of Your Home.
        </h1>
        <p className="text-white text-md w-[35%] tracking-wider">
          Discover a wide range of high-performance home appliances designed to
          bring comfort, efficiency, and modern style to your everyday life.
          From powerful kitchen tools to smart living solutions, we deliver
          quality you can trust—all in one place.
        </p>
        <button className="h-16 w-56 bg-white text-black rounded-sm text-xl text-semibold ">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
