import React from "react";
import { FaRegHeart } from "react-icons/fa";
import storepro1 from "../../../assets/storepro1.png";
import fridge2 from "../../../assets/fridge2.png";
// import fridge3 from "../../../assets/fridge3.png";
import mixer from "../../../assets/mixer.png";
import productdet1 from "../../../assets/productdet1.png";
import recently1 from "../../../assets/recently1.png";
import Product from "./Product";

const Storeproduct = () => {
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
      quantity: 1,
    },
    {
      id: 2,
      name: "Butterfly Smart Plus 750W",
      price: 2500,
      image: storepro1,
      rating: 4,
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
      rating: 4,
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
    <div className="h-auto w-[70%] flex flex-row items-center justify-center gap-10 p-10">
      <div className="h-auto  grid grid-cols-3 gap-15">
        {productList.map((item) => {
          return (
            <Product
              id={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Storeproduct;
