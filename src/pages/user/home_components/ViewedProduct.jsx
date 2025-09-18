import React from "react";
import recently1 from "../../../assets/recently1.png";

const ViewedProduct = () => {
  return (
    <div className="flex flex-col gap-5 mt-5">
      <div className="flex flex-row justify-between items-center mb-2  border-b border-black pb-2">
        <h1>Recently Viewed Products</h1>
        <button className="text-orange-500">View All </button>
      </div>
      <div className="flexx flex-col gap-3">
        <img src={recently1} alt="" className="border border-gray-300 p-5" />
        <h2>Butterfly Smart Plus 750W</h2>
        <p>₹ 2500</p>
      </div>
    </div>
  );
};

export default ViewedProduct;
