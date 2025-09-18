import React from "react";
import ProductCard from "./ProductCard";

const Productcollection = () => {
  return (
    <div className="flex flex-col px-10 ">
      <div className="flex flex-row justify-between items-center mb-5  border-b border-black pb-5">
        <h1>Best Selling Products</h1>
        <button className="text-orange-500">View All </button>
      </div>
      <div className="grid grid-cols-4 gap-10 mb-10 ">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
      <div className="flex flex-row justify-between items-center mb-5  border-b border-black pb-5">
        <h1>Discounts</h1>
        <button className="text-orange-500">View All </button>
      </div>
    </div>
  );
};

export default Productcollection;
