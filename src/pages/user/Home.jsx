import React from "react";
import Hero from "./home_components/Hero";
import Homeproduct from "./home_components/Homeproduct";
import Productcollection from "./home_components/Productcollection";
import Informationbox from "./home_components/Informationbox";
import Herooffer from "./home_components/Herooffer";
import ViewedProduct from "./home_components/ViewedProduct";
const Home = () => {
  return (
    <div>
      <Hero />
      <Homeproduct />
      <Productcollection />
      <Informationbox />
      <Herooffer />
      <ViewedProduct />
    </div>
  );
};

export default Home;
