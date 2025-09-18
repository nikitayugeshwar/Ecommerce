import React from "react";
import adminmain from "../assets/adminmain.png";

const Sidenavbar = () => {
  return (
    <div className="h-full w-[20%] border border-gray-500 flex items-center justify-center">
      <div>
        <img src={adminmain} alt="" />
      </div>
      <h1>Menu</h1>
      <div className="flex flex-row items-center justify-center"></div>
    </div>
  );
};

export default Sidenavbar;
