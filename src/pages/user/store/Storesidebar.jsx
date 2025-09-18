import { useState } from "react";
import React from "react";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { MdKeyboardArrowDown } from "react-icons/md";

const Storesidebar = () => {
  const [isfilterVisible, setIsFilterVisible] = useState(1);
  return (
    <div className="h-auto w-[30%] p-5">
      <div>
        <h1 className="text-black uppercase text-xl border-b border-black w-10">
          Filter
        </h1>
        <div className="border-b border-gray-300 mt-4">
          <div
            className="flex flex-row items-center justify-between  p-2 mt-4 cursor-pointer"
            onClick={() => setIsFilterVisible(1)}
          >
            <h1 className="text-black uppercase text-xl ">Product Type</h1>
            {isfilterVisible === 1 ? (
              <MdOutlineKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )}
          </div>
          {isfilterVisible === 1 && (
            <div className="flex flex-col gap-2 p-2">
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">REFRIGERTOR</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MICROWAVE OVEN</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MIXER GRINDER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">TOASTER/SANDWICH MAKER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">ELECTRIC KETTLE</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">DISHWASHER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">KITCHEN CHIMNEY</h1>
              </div>
            </div>
          )}
        </div>
        <div className="border-b border-gray-300 mt-4">
          <div
            className="flex flex-row items-center justify-between  p-2 mt-4 cursor-pointer"
            onClick={() => setIsFilterVisible(2)}
          >
            <h1 className="text-black uppercase text-xl ">Price Range</h1>
            {isfilterVisible === 2 ? (
              <MdOutlineKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )}
          </div>
          {isfilterVisible === 2 && (
            <div className="flex flex-col gap-2 p-2">
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">REFRIGERTOR</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MICROWAVE OVEN</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MIXER GRINDER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">TOASTER/SANDWICH MAKER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">ELECTRIC KETTLE</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">DISHWASHER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">KITCHEN CHIMNEY</h1>
              </div>
            </div>
          )}
        </div>
        <div className="border-b border-gray-300 mt-4">
          <div
            className="flex flex-row items-center justify-between  p-2 mt-4 cursor-pointer"
            onClick={() => setIsFilterVisible(3)}
          >
            <h1 className="text-black uppercase text-xl ">Brand</h1>
            {isfilterVisible === 3 ? (
              <MdOutlineKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )}
          </div>
          {isfilterVisible === 3 && (
            <div className="flex flex-col gap-2 p-2">
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">REFRIGERTOR</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MICROWAVE OVEN</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MIXER GRINDER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">TOASTER/SANDWICH MAKER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">ELECTRIC KETTLE</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">DISHWASHER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">KITCHEN CHIMNEY</h1>
              </div>
            </div>
          )}
        </div>
        <div className="border-b border-gray-300 mt-4">
          <div
            className="flex flex-row items-center justify-between  p-2 mt-4 cursor-pointer"
            onClick={() => setIsFilterVisible(4)}
          >
            <h1 className="text-black uppercase text-xl ">FEATURES/VARENTY</h1>
            {isfilterVisible === 4 ? (
              <MdOutlineKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )}
          </div>
          {isfilterVisible === 4 && (
            <div className="flex flex-col gap-2 p-2">
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">REFRIGERTOR</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MICROWAVE OVEN</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MIXER GRINDER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">TOASTER/SANDWICH MAKER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">ELECTRIC KETTLE</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">DISHWASHER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">KITCHEN CHIMNEY</h1>
              </div>
            </div>
          )}
        </div>
        <div className="border-b border-gray-300 mt-4">
          <div
            className="flex flex-row items-center justify-between  p-2 mt-4 cursor-pointer"
            onClick={() => setIsFilterVisible(5)}
          >
            <h1 className="text-black uppercase text-xl ">colors</h1>
            {isfilterVisible === 5 ? (
              <MdOutlineKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )}
          </div>
          {isfilterVisible === 5 && (
            <div className="flex flex-col gap-2 p-2">
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">REFRIGERTOR</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MICROWAVE OVEN</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MIXER GRINDER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">TOASTER/SANDWICH MAKER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">ELECTRIC KETTLE</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">DISHWASHER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">KITCHEN CHIMNEY</h1>
              </div>
            </div>
          )}
        </div>
        <div className="border-b border-gray-300 mt-4">
          <div
            className="flex flex-row items-center justify-between  p-2 mt-4 cursor-pointer"
            onClick={() => setIsFilterVisible(6)}
          >
            <h1 className="text-black uppercase text-xl ">DELIVERY OPTIONS</h1>
            {isfilterVisible === 6 ? (
              <MdOutlineKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )}
          </div>
          {isfilterVisible === 6 && (
            <div className="flex flex-col gap-2 p-2">
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">REFRIGERTOR</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MICROWAVE OVEN</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MIXER GRINDER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">TOASTER/SANDWICH MAKER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">ELECTRIC KETTLE</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">DISHWASHER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">KITCHEN CHIMNEY</h1>
              </div>
            </div>
          )}
        </div>
        <div className="border-b border-gray-300 mt-4">
          <div
            className="flex flex-row items-center justify-between  p-2 mt-4 cursor-pointer"
            onClick={() => setIsFilterVisible(7)}
          >
            <h1 className="text-black uppercase text-xl ">CUSTOMER RATING</h1>
            {isfilterVisible === 7 ? (
              <MdOutlineKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )}
          </div>
          {isfilterVisible === 7 && (
            <div className="flex flex-col gap-2 p-2">
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">REFRIGERTOR</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MICROWAVE OVEN</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">MIXER GRINDER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">TOASTER/SANDWICH MAKER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">ELECTRIC KETTLE</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">DISHWASHER</h1>
              </div>
              <div className="flex flex-row items-center gap-2 p-2">
                <input type="checkbox" />
                <h1 className="text-gray-500">KITCHEN CHIMNEY</h1>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Storesidebar;
