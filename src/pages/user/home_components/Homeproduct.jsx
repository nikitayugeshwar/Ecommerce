import React from "react";
import { CiDeliveryTruck } from "react-icons/ci";
import { SlLock } from "react-icons/sl";
import { HiOutlineCurrencyRupee } from "react-icons/hi2";
import { LuPhone } from "react-icons/lu";
import kitchen from "../../../assets/kitchen.png";
import oven from "../../../assets/oven.png";
import washingmachine from "../../../assets/washingmachine.png";
import refrigator from "../../../assets/refrigator.png";
import toastor from "../../../assets/toastor.png";

import Deliverydetails from "./Deliverydetails";
import HeroProduct from "./HeroProduct";
const Homeproduct = () => {
  return (
    <div className="h-auto w-full px-10  ">
      <div className="w-full h-auto border border-black-200 my-10 mx-auto p-10 flex flex-row gap-7">
        <Deliverydetails
          icon={<CiDeliveryTruck size={60} />}
          title={"For all orders over 500"}
          text={"Fast/Free Delivery"}
        />
        <div className="h-20 border-l-2 border-black"></div>
        <Deliverydetails
          icon={<SlLock size={60} />}
          title={"Safe Payment"}
          text={"100% Secure Payment"}
        />
        <div className="h-20 border-l-2 border-black"></div>
        <Deliverydetails
          icon={<HiOutlineCurrencyRupee size={60} />}
          title={"Shop with Confidence"}
          text={"For all orders over 500"}
        />
        <div className="h-20 border-l-2 border-black"></div>
        <Deliverydetails
          icon={<LuPhone size={60} />}
          title={"24/7 Help Center"}
          text={"For all orders over 500"}
        />
      </div>
      <div className="w-full h-auto grid grid-cols-5 gap-5 my-10">
        <HeroProduct image={kitchen} name={"Kitchen Appliances"} />
        <HeroProduct image={oven} name={"Microwave oven"} />
        <HeroProduct image={refrigator} name={"Refrigators"} />
        <HeroProduct image={toastor} name={"Toastor & Sandwich Makers"} />
        <HeroProduct image={washingmachine} name={"Laundry Appliances"} />
      </div>
    </div>
  );
};

export default Homeproduct;
