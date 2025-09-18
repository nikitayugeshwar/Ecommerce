import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="h-auto w-full bg-gray-200 items-center justify-around flex flex-col px-10 py-15">
      <h1 className="text-black text-2xl font-semibold">
        Bringing Efficiency & Style to Every Corner of Your Home.
      </h1>
      <div className="w-full  flex flex-row py-8 items-center justify-around ">
        <div className="flex flex-row gap-10">
          <div>
            <ul className="flex flex-col gap-2  list-disc">
              <li>Home</li>
              <li>Store</li>
              <li>Services</li>
              <li>Appontments</li>
              <li>Terms and Conditions</li>
            </ul>
          </div>
          <div>
            <ul className="flex flex-col gap-2  list-disc">
              <li>Informations</li>
              <li>Refunds</li>
              <li>ReDeliveries</li>
              <li>Help</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center">
          <div className="px-5 py-2 h-20 bg-gray-300 flex  items-center justify-center">
            <input
              type="text"
              placeholder="Your Email"
              className="text-lg outline-none"
            />
            <button className="bg-black text-white text-2xl px-10 py-2">
              Subscribe
            </button>
          </div>
          <h1 className="text-black text-lg items-start">
            Subscribe to get more updates
          </h1>
        </div>
      </div>
      <div className="w-full border border-black"></div>
      <div
        className=" w-full flex flex-row
       items-center justify-around gap-2"
      >
        <div className="flex flex-row gap-2 items-center  mt-2">
          <IoLocationSharp size={20} />
          <p className="text-md w-80">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate,
            fugiat!
          </p>
        </div>
        <div className="flex flex-row gap-2 items-center">
          <FaPhoneAlt size={20} />
          <p>041 - 1234 - 5678</p>
        </div>
        <div className="flex flex-row gap-2 items-center">
          <IoMail size={20} />
          <p>info@emaple.com</p>
        </div>
        <div className="flex flex-row gap-2 items-center">
          <h1>Follow Us: </h1>
          <FaFacebook />
          <FaInstagram />
          <FaLinkedin />
        </div>
      </div>
    </div>
  );
};

export default Footer;
