import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { MdKeyboardArrowDown } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { MdOutlineShoppingCart } from "react-icons/md";
import Storecard from "./Storecard";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [isStoreOpen, setIsStoreOpen] = useState(false);
  const items = useSelector((state) => state.cart.items);
  return (
    <div className="h-16 w-full  flex flex-col items-center justify-around ">
      <div className="h-20 w-full bg-black flex items-center justify-around  absolute top-0">
        <div className="w-[50%]   flex flex-row gap-4">
          <h1 className="text-white text-xl">Logo</h1>
          <div className="w-full flex flex-row border border-gray-200 bg-white rounded-md items-center  px-2">
            <CiSearch size={20} color="black" />
            <input
              type="text"
              className="px-2 py-1 w-full rounded-sm text-black bg-white placeholder:text-black outline-none"
              placeholder="Search..."
            />
          </div>
          <h1 className="text-white text-xl underline">Home</h1>
        </div>
        <div className="flex flex-row gap-5">
          <div
            className="flex flex-row items-center cursor-pointer justify-center "
            onClick={() => {
              setIsStoreOpen(!isStoreOpen);
            }}
          >
            <h1 className="text-white text-xl">Store</h1>
            <MdKeyboardArrowDown color="white" size={20} />
          </div>
          <div className="flex flex-row  items-center justify-center ">
            <h1 className="text-white text-xl">Services</h1>
            <MdKeyboardArrowDown color="white" size={20} />
          </div>
        </div>
        <div className="flex flex-row items-center justify-end gap-2">
          <div className="px-2 py-2 bg-white rounded-sm flex items-center justify-center">
            <CgProfile color="black" size={20} />
          </div>
          <Link to="/user/cart">
            <div className="px-2 py-2 bg-white rounded-sm flex items-center justify-center">
              <MdOutlineShoppingCart color="black" size={20} />
              <div className="h-6 w-6 bg-gray-300 rounded-full text-black text-xs flex items-center justify-center  relative left-2 top-[-15px]">
                {items.length}
              </div>
            </div>
          </Link>
          <button className="py-2 px-5 bg-white rounded-sm flex items-center justify-center text-black">
            Appointment
          </button>
        </div>
      </div>
      {isStoreOpen && (
        <div className="relative z-50 top-20  w-full flex items-center justify-center">
          <Storecard />
        </div>
      )}
    </div>
  );
};

export default Navbar;
