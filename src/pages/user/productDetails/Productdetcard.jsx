import React from "react";
import recently1 from "../../../assets/recently1.png";
import recently2 from "../../../assets/recently2.png";
import recently3 from "../../../assets/recently3.png";
// import recently4 from "../../../assets/recently4.png";
// import recently5 from "../../../assets/recently5.png";

const Productdetcard = () => {
  return (
    <div className="w-full grid grid-cols-4 gap-5 mb-10">
      <div>
        <img src={recently1} alt="" className="border border-gray-300 p-5" />
        <h1>Butterfly Smart Plus 750W</h1>
        <p>₹ 2500</p>
      </div>
      <div>
        <img src={recently2} alt="" className="border border-gray-300 p-5" />
        <h1>Butterfly Smart Plus 750W</h1>
        <p>₹ 2500</p>
      </div>
      <div>
        <img src={recently3} alt="" className="border border-gray-300 p-5" />
        <h1>Butterfly Smart Plus 750W</h1>
        <p>₹ 2500</p>
      </div>
    </div>
  );
};

export default Productdetcard;
