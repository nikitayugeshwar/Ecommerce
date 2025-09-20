import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../store/slice/CartSlice";
const Product = ({ name, price, image, id }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, name, price, image }));
    alert("Product added to cart");
  };

  return (
    <div className="w-[100%] flex flex-col gap-1">
      <Link to={`/user/product/${id}`}>
        <img
          src={image}
          alt=""
          className="h-64 object-fill border-2 border-gray-300 p-4"
        />
      </Link>
      <h1 className="text-black text-md font-normal w-[95%]">{name}</h1>
      <p>₹{price}</p>
      <div className="flex flex-row gap-2 ">
        <Link to="/user/cart">
          <button
            onClick={handleAdd}
            className="px-1 py-1 bg-black text-white text-sm cursor-pointer"
          >
            Add To Cart
          </button>
        </Link>
        <button className="border border-gray-300 px-2 py-2 text-sm">
          <FaRegHeart />
        </button>
      </div>
    </div>
  );
};

export default Product;
