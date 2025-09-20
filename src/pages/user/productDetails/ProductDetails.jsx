import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { LiaGreaterThanSolid } from "react-icons/lia";
import productdet1 from "../../../assets/productdet1.png";
import smallpro1 from "../../../assets/smallpro1.png";
import smallpro2 from "../../../assets/smallpro2.png";
import smallpro3 from "../../../assets/smallpro3.png";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { IoIosShare } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa6";
import { BsFillCalendarEventFill } from "react-icons/bs";
import Productdetcard from "./Productdetcard";
import storepro1 from "../../../assets/storepro1.png";
import fridge2 from "../../../assets/fridge2.png";
// import fridge3 from "../../../assets/fridge3.png";
import mixer from "../../../assets/mixer.png";
// import productdet1 from "../../../assets/productdet1.png";
import recently1 from "../../../assets/recently1.png";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../store/slice/CartSlice";

const ProductDetails = () => {
  const [counter, setCounter] = useState(0);
  const { id } = useParams();

  const dispatch = useDispatch();
  const handleAdd = ({ id, name, price, image }) => {
    dispatch(addToCart({ id, name, price, image }));
    alert("Product added to cart");
  };
  const productList = [
    {
      id: 1,
      name: "Butterfly Smart Plus 750W",
      price: 2500,
      image: productdet1,
      rating: 4,
      discription:
        "Longway Super Dlx 750 Watt Juicer Mixer Grinder with 4 Jars for Grinding, Mixing, Juicing with Powerful Motor | 1 Year Warranty | (White & Blue, 4 Jars)",
      colors: ["#000000", "#FF5733", "#33FF57", "#3357FF"],
      quantity: 5,
    },
    {
      id: 2,
      name: "Butterfly Smart Plus 750W",
      price: 2500,
      image: storepro1,
      rating: 2,
      discription:
        "Longway Super Dlx 750 Watt Juicer Mixer Grinder with 4 Jars for Grinding, Mixing, Juicing with Powerful Motor | 1 Year Warranty | (White & Blue, 4 Jars)",
      colors: ["#000000", "#FF5733", "#33FF57", "#3357FF"],
      quantity: 1,
    },
    {
      id: 3,
      name: "Butterfly Smart Plus 750W",
      price: 2500,
      image: fridge2,
      rating: 5,
      discription:
        "Longway Super Dlx 750 Watt Juicer Mixer Grinder with 4 Jars for Grinding, Mixing, Juicing with Powerful Motor | 1 Year Warranty | (White & Blue, 4 Jars)",
      colors: ["#000000", "#FF5733", "#33FF57", "#3357FF"],
      quantity: 1,
    },
    {
      id: 4,
      name: "Mixer Plus 750W",
      price: 2500,
      image: mixer,
      rating: 4,
      discription:
        "Longway Super Dlx 750 Watt Juicer Mixer Grinder with 4 Jars for Grinding, Mixing, Juicing with Powerful Motor | 1 Year Warranty | (White & Blue, 4 Jars)",
      colors: ["#000000", "#FF5733", "#33FF57", "#3357FF"],
      quantity: 1,
    },
    {
      id: 5,
      name: "Mixer Plus 750W",
      price: 2500,
      image: recently1,
      rating: 4,
      discription:
        "Longway Super Dlx 750 Watt Juicer Mixer Grinder with 4 Jars for Grinding, Mixing, Juicing with Powerful Motor | 1 Year Warranty | (White & Blue, 4 Jars)",
      colors: ["#000000", "#FF5733", "#33FF57", "#3357FF"],
      quantity: 1,
    },
  ];
  return (
    <div className="mt-5 w-full h-full flex flex-col gap-2 px-[5%]">
      <div className="full flex flex-row items-center gap-2 ml-10">
        <h1 className="uppercase text-black underline text-xl">store</h1>
        <LiaGreaterThanSolid size={20} />
        <h1 className="uppercase text-black  text-xl">product page</h1>
      </div>
      {productList.map((item) => {
        if (item.id == id) {
          return (
            <div className="w-full flex flex-row gap-1 ">
              <div className="w-[50%] flex flex-col items-center gap-2 m-5 bg-amber ">
                <div className="w-[510px] h-96 border-2 border-gray-300 flex items-center justify-center">
                  <img src={item.image} alt="" />
                </div>
                <div className="flex flex-row gap-1">
                  <img src={smallpro1} alt="" />
                  <img src={smallpro2} alt="" />
                  <img src={smallpro3} alt="" />
                  <img src={smallpro2} alt="" />
                  <img src={smallpro3} alt="" />
                </div>
              </div>
              <div className="w-[50%] flex flex-col ">
                <div className="flex flex-row items-center justify-between gap-2 mt-5">
                  <h1 className="text-3xl text-black ">{item.name}</h1>
                  <div className="flex flex-row gap-1 mt-2">
                    {[...Array(item.rating)].map((_, i) => (
                      <MdOutlineStarPurple500
                        key={i}
                        color="orange"
                        size={20}
                      />
                    ))}

                    {/* <h1 className="text-black">{item.rating}</h1> */}
                  </div>
                </div>
                <div className="flex flex-col gap-5 mt-2">
                  <h1 className="text-sm text-black mt-2">
                    Longway Super Dlx 750 Watt Juicer Mixer Grinder with 4 Jars
                    for Grinding, Mixing, Juicing with Powerful Motor | 1 Year
                    Warranty | (White & Blue, 4 Jars)
                  </h1>
                  <div className="flex flex-row gap-2">
                    {item.colors.map((color) => {
                      return (
                        <div
                          className="h-6 w-6 rounded-full border-2 border-gray-300"
                          style={{ backgroundColor: color }}
                        ></div>
                      );
                    })}
                  </div>
                  <div className="flex flex-row items-center justify-between">
                    <h1 className="text-2xl text-black font-bold mt-2">
                      {`₹${item.price}`}
                    </h1>
                    <div className="flex flex-row gap-2">
                      <button className="px-1 py-1 border-2 border-black rounded-md ">
                        <IoIosShare size={20} />
                      </button>
                      <button className="px-1 py-1 border-2 border-black rounded-md ">
                        <FaRegHeart size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-row items-center gap-6">
                    <div className="flex flex-row items-center gap-2">
                      <input type="checkbox" />
                      <h1>Same Day</h1>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                      <input type="checkbox" />
                      <h1>Weekend</h1>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                      <input type="checkbox" />
                      <h1>Pay On Delivery</h1>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h1>Delivery Date</h1>
                    <div className="h-auto w-full border border-gray-400 p-2 flex flex-row items-center justify-between">
                      <h1>24/04/2024</h1>
                      <button className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
                        <BsFillCalendarEventFill size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-row gap-5">
                    <h1>Quantity (Pcs)</h1>
                    <div className="flex flex-row gap-3 border-2 border-black p-3">
                      <button
                        className="text-black font-semibold text-xl"
                        onClick={() => {
                          if (counter > 0) {
                            setCounter(counter - 1);
                          }
                        }}
                      >
                        -
                      </button>
                      <h1 className="text-black font-semibold text-xl">
                        {counter}
                      </h1>
                      <button
                        className="text-black font-semibold text-xl"
                        onClick={() => {
                          if (counter < item.quantity) {
                            setCounter(counter + 1);
                          }
                        }}
                      >
                        +
                      </button>
                    </div>
                    <button className="bg-black px-20 text-white text-2xl">
                      Order
                    </button>
                    <button
                      className="bg-black text-white px-20 "
                      onClick={() => {
                        handleAdd({
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          image: item.image,
                        });
                      }}
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        }
      })}

      <div className="w-full h-auto border-b-2 border-gray-300 flex flex-col gap-5 mt-5 pt-5">
        <div className="flex flex-row items-center justify-between">
          <h1 className="text-black">Recently Viewed Products</h1>
          <button className="text-orange-500">View All </button>
        </div>
      </div>
      <div>
        <Productdetcard />
      </div>
    </div>
  );
};

export default ProductDetails;
