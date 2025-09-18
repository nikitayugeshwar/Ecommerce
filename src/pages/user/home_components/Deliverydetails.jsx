import React from "react";

const Deliverydetails = ({ icon, title, text }) => {
  return (
    <div className="flex flex-row gap-5">
      {icon}
      <div className="flex flex-col">
        <h1 className="font-semibold text-xl">{title}</h1>
        <p className="text-md ">{text}</p>
      </div>
    </div>
  );
};

export default Deliverydetails;
