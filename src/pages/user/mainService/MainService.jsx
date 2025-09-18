import React from "react";
import mainservice from "../../../assets/mainservice.png";
import acservice from "../../../assets/acservice.png";
import washservice from "../../../assets/washservice.png";
import fridgeservice from "../../../assets/fridgeservice.png";

const MainService = () => {
  return (
    <div className="mt-5 h-full w-full flex flex-col items-center justify-center gap-5 ">
      <div className="h-[400px] w-full bg-gray-200">
        <img
          src={mainservice}
          alt=""
          className="h-[400px] w-full object-cover object-top"
        />
        <div className="absolute top-35 left-36 space-y-6 w-[90%] ">
          <h1 className="text-3xl text-black text-semibold w-[36%] tracking-wide  ">
            Powering Every Corner of Your Home with Smart Appliances.
          </h1>
          <p className="text-black text-md w-[35%] tracking-wider">
            From kitchens to living rooms, we bring innovation and ease. Explore
            energy-efficient, stylish solutions tailored to your needs. Upgrade
            your everyday life with technology that truly works for you.
          </p>
          <button className="h-16 w-56 bg-white text-black rounded-sm text-xl text-semibold ">
            Book your Service
          </button>
        </div>
      </div>
      <div className="h-auto w-full grid grid-cols-3 gap-10 p-10">
        <div className="flex flex-col items-center justify-center gap-1 p-5">
          <img src={acservice} alt="" />
          <h1>AC Services</h1>
          <p className="text-black w-72 text-sm ">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.{" "}
          </p>
          <button className="bg-black text-white p-2 px-30">Book Now</button>
        </div>
        <div className="flex flex-col items-center justify-center gap-1 p-5">
          <img src={washservice} alt="" />
          <h1>AC Services</h1>
          <p className="text-black w-72 text-sm ">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.{" "}
          </p>
          <button className="bg-black text-white p-2 px-30">Book Now</button>
        </div>
        <div className="flex flex-col items-center justify-center gap-1 p-5">
          <img src={fridgeservice} alt="" />
          <h1>AC Services</h1>
          <p className="text-black w-72 text-sm ">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.{" "}
          </p>
          <button className="bg-black text-white p-2 px-30">Book Now</button>
        </div>
        <div className="flex flex-col items-center justify-center gap-1 p-5">
          <img src={fridgeservice} alt="" />
          <h1>AC Services</h1>
          <p className="text-black w-72 text-sm ">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.{" "}
          </p>
          <button className="bg-black text-white p-2 px-30">Book Now</button>
        </div>
        <div className="flex flex-col items-center justify-center gap-1 p-5">
          <img src={fridgeservice} alt="" />
          <h1>AC Services</h1>
          <p className="text-black w-72 text-sm ">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.{" "}
          </p>
          <button className="bg-black text-white p-2 px-30">Book Now</button>
        </div>
        <div className="flex flex-col items-center justify-center gap-1 p-5">
          <img src={fridgeservice} alt="" />
          <h1>AC Services</h1>
          <p className="text-black w-72 text-sm ">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.{" "}
          </p>
          <button className="bg-black text-white p-2 px-30">Book Now</button>
        </div>
        <div className="flex flex-col items-center justify-center gap-1 p-5">
          <img src={fridgeservice} alt="" />
          <h1>AC Services</h1>
          <p className="text-black w-72 text-sm ">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.{" "}
          </p>
          <button className="bg-black text-white p-2 px-30">Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default MainService;
