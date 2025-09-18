import React from "react";
import service1 from "../../../assets/service1.png";
import service2 from "../../../assets/service2.png";
import service3 from "../../../assets/service3.png";

const Services = () => {
  return (
    <div className="mt-5 h-full w-full flex flex-col  gap-5 p-10">
      <h1 className="text-black text-xl font-semibold ">
        Our Service Categories
      </h1>
      <div className="w-full flex flex-row border border-gray-500 p-5  gap-5 ">
        <div className="w-[40%] h-36">
          <img src={service1} alt="" className="h-42 w-full" />
        </div>
        <div>
          <h1 className="text-black text-xl font-medium">
            Repairing and Installation
          </h1>
          <p className="text-black my-3">
            We offer expert repair and installation services for a wide range of
            home appliances. Whether it's fixing a malfunctioning product or
            setting up a new appliance, our verified technicians ensure fast,
            safe, and reliable service at your doorstep.
          </p>
          <button className="text-white bg-black w-full h-17">
            Book your services
          </button>
        </div>
      </div>
      <div className="w-full flex flex-row border border-gray-500 p-5  gap-5 ">
        <div className="w-[40%] h-36">
          <img src={service2} alt="" className="h-42 w-full" />
        </div>
        <div>
          <h1 className="text-black text-xl font-medium">
            Repairing and Installation
          </h1>
          <p className="text-black my-3">
            We offer expert repair and installation services for a wide range of
            home appliances. Whether it's fixing a malfunctioning product or
            setting up a new appliance, our verified technicians ensure fast,
            safe, and reliable service at your doorstep.
          </p>
          <button className="text-white bg-black w-full h-17">
            Book your services
          </button>
        </div>
      </div>
      <div className="w-full flex flex-row border border-gray-500 p-5  gap-5 ">
        <div className="w-[40%] h-36">
          <img src={service3} alt="" className="h-42 w-full" />
        </div>
        <div>
          <h1 className="text-black text-xl font-medium">
            Repairing and Installation
          </h1>
          <p className="text-black my-3">
            We offer expert repair and installation services for a wide range of
            home appliances. Whether it's fixing a malfunctioning product or
            setting up a new appliance, our verified technicians ensure fast,
            safe, and reliable service at your doorstep.
          </p>
          <button className="text-white bg-black w-full h-17">
            Book your services
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
