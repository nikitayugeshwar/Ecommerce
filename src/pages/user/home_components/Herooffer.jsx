import React from "react";
import herooff from "../../../assets/herooff.png";
const Herooffer = () => {
  return (
    <div className="h-[500px] w-full mt-10 relative">
      <img src={herooff} alt="" className="h-[500px] w-full " />
      <div className="absolute top-20 left-36 space-y-6 w-[90%] ">
        <h1 className="text-3xl text-white text-semibold w-[45%] tracking-wide  ">
          MEGA SALE OFFERS
        </h1>
        <p className="text-white text-md w-[35%] tracking-wider">
          DLorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum is simply dummy text of the printing and
          typesetting industry. Lorem Ipsum is simply dummy text of the printing
          and typesetting industry. Lorem Ipsum is simply dummy text of the
          printing and typesetting industry.
        </p>
        <button className="h-16 w-56 bg-white text-black rounded-sm text-xl text-semibold ">
          Read More
        </button>
      </div>
    </div>
  );
};

export default Herooffer;
