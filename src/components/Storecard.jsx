import React, { useState } from "react";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import Storeproduct from "./Storeproduct";

const Storecard = () => {
  const [isOpen, setisOpen] = useState(0);
  return (
    <div className="flex flex-row gap-2">
      <div className="h-auto w-72 bg-white flex flex-col items-center justify-center gap-1  p-4 outline-none ml-50 ">
        <div
          className=" w-full  flex items-center justify-between text-black p-1"
          onClick={() => {
            setisOpen(1);
          }}
        >
          <h1>Cooking Appliances</h1>
          <MdOutlineKeyboardArrowUp />
        </div>
        <div
          className=" w-full  flex items-center justify-between text-black p-1 "
          onClick={() => {
            setisOpen(2);
          }}
        >
          <h1>Ventilation Appliances</h1>
          <MdOutlineKeyboardArrowUp />
        </div>
        <div
          className=" w-full  flex items-center justify-between text-black p-1"
          onClick={() => {
            setisOpen(3);
          }}
        >
          <h1>Cleaning & Utility Appliances</h1>
          <MdOutlineKeyboardArrowUp />
        </div>
        <div
          className=" w-full  flex items-center justify-between text-black p-1"
          onClick={() => {
            setisOpen(4);
          }}
        >
          <h1>Small Kitchen Appliances</h1>
          <MdOutlineKeyboardArrowUp />
        </div>
        <div
          className=" w-full  flex items-center justify-between text-black p-1"
          onClick={() => {
            setisOpen(5);
          }}
        >
          <h1>Cooling & Storage</h1>
          <MdOutlineKeyboardArrowUp />
        </div>
      </div>
      {isOpen === 1 && (
        <div>
          <Storeproduct
            list={[
              { name: "Gas Stoves" },
              { name: "Gas Hobs" },
              { name: "Induction Cooktops" },
              { name: "Microwave Ovens" },
              { name: "Cooking Ranges" },
              { name: "Toasters & Sandwich Makers" },
            ]}
          />
        </div>
      )}
      {isOpen === 2 && (
        <div>
          <Storeproduct
            list={[
              { name: "Gas fan" },
              { name: "Exhaust" },
              { name: "Chimney" },
              { name: "Air Purifier" },
            ]}
          />
        </div>
      )}
      {isOpen === 3 && (
        <div>
          <Storeproduct
            list={[
              { name: "Vaccum Cleaner" },
              { name: "Washing Machine" },
              { name: "Dishwasher" },
              { name: "Clothes Dryer" },
              { name: "Iron & Steamers" },
            ]}
          />
        </div>
      )}
      {isOpen === 4 && (
        <div>
          <Storeproduct
            list={[
              { name: "Coffee Maker" },
              { name: "Mixer Grinder" },
              { name: "Blender" },
              { name: "Food Processor" },
            ]}
          />
        </div>
      )}
      {isOpen === 5 && (
        <div>
          <Storeproduct
            list={[
              { name: "Fridge" },
              { name: "Freezer" },
              { name: "Wine Cooler" },
              { name: "Water Dispenser" },
            ]}
          />
        </div>
      )}
    </div>
  );
};

export default Storecard;
