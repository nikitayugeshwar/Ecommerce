import React from "react";
import Product1 from "../../../assets/product1.png";
import { CiHeart } from "react-icons/ci";

const ProductCard = ({ title, price }) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="w-48 h-48 border border-gray-300 flex justify-center items-center p-5">
        <img src={Product1} alt="" />
      </div>
      <h1>{title}</h1>
      <h1>{price}</h1>
      <div className="flex flex-row gap-3">
        <button className="px-8 py-3 bg-black text-white rounded-md">
          Add To Cart
        </button>
        <button className="border border-black rounded-md p-2">
          <CiHeart size={20} color="black" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
