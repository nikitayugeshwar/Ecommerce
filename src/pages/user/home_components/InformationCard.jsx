import React from "react";

const InformationCard = ({ image, bgcolor }) => {
  return (
    <div className={`h-72 w-[35%] ${bgcolor} flex flex-row gap-4 p-5`}>
      <div className="w-[60%] flex flex-col gap-3">
        <h1 className="text-white text-2xl font-semibold w-[75%]">
          Vinod Kitchen in The Box Stainless
        </h1>
        <p className="text-white text-md w-full ">
          {" "}
          Complete Kitchen in the Box Set with all the essentials for cooking
          and baking, designed for culinary enthusiasts.
        </p>
        <button className="text-white w-[50%] py-2 border border-white text-md ">
          Read More
        </button>
      </div>
      <div className="w-[40%] mt-5 h-[80%]">
        <img src={image} alt="" className="h-full object-contain" />
      </div>
    </div>
  );
};

export default InformationCard;
