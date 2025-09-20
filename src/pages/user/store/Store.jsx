import React from "react";
import store from "../../../assets/store.png";
import Storeproduct from "./Storeproduct";
import Storesidebar from "./Storesidebar";
import Users from "./Users";

const Store = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center">
      <div className="h-auto w-[100%] flex flex-row">
        <div className="h-auto w-[50%] flex flex-col items-start justify-center gap-4 p-20">
          <h1 className="text-black font-semibold text-3xl w-[75%] ">
            Bringing Comfort & Innovation to Every Corner of Your Home.
          </h1>
          <p className="text-black font-normal text-md w-[80%] ">
            Discover a wide range of high-performance home appliances designed
            to bring comfort, efficiency, and modern style to your everyday
            life. From powerful kitchen tools to smart living solutions, we
            deliver quality you can trust—all in one place.
          </p>
        </div>
        <div>
          <img src={store} alt="" />
        </div>
      </div>
      <div className="w-full border border-gray-300"></div>
      <div className="w-full flex flex-row items-start justify-center gap-10 p-10">
        <Storesidebar />
        {/* <Storeproduct /> */}
        <Users />
      </div>
    </div>
  );
};

export default Store;
