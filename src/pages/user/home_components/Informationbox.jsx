import React from "react";
import InformationCard from "./InformationCard";
import infocard1 from "../../../assets/infocard1.png";
import infocard2 from "../../../assets/infocard2.png";
import infocard3 from "../../../assets/infocard3.png";

const Informationbox = () => {
  return (
    <div className="h-72 w-full  flex flex-row gap-5  ">
      <InformationCard image={infocard1} bgcolor={"bg-[#378DC0]"} />
      <InformationCard image={infocard2} bgcolor={"bg-[#339D86]"} />
      <InformationCard image={infocard3} bgcolor={"bg-[#923295]"} />
    </div>
  );
};

export default Informationbox;
