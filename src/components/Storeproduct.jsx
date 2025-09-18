import React from "react";

const Storeproduct = ({ list }) => {
  return (
    <div className="h-auto w-72 bg-white flex flex-col items-start justify-center gap-1  p-4 outline-none  ">
      <ul className="text-black p-1 list-inside flex flex-col gap-2">
        {list.map((item) => {
          return (
            <>
              <li className="list-disc   ">{item.name}</li>
            </>
          );
        })}
      </ul>
    </div>
  );
};

export default Storeproduct;
