// src/routes/UserRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import UserLayout from "../layouts/UserLayout";
import Home from "../pages/user/Home";
import ProductDetails from "../pages/user/productDetails/ProductDetails";
import Cart from "../pages/user/Cart";
import Checkout from "../pages/user/Checkout";
import Store from "../pages/user/store/Store";
import Orders from "../pages/user/Orders";

import Login from "../pages/user/auth/Login";
import Signup from "../pages/user/auth/Signup";
import Services from "../pages/user/services/Services";
import MainService from "../pages/user/mainService/MainService";
const UserRoutes = () => {
  return (
    <Routes>
      <Route element={<UserLayout />}>
        <Route path="home" element={<Home />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="store" element={<Store />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders" element={<Orders />} />
        <Route path="services" element={<Services />} />
        <Route path="mainservice" element={<MainService />} />
      </Route>

      {/* Auth */}
      <Route path="login" element={<Login />} />
      <Route path="signup" element={<Signup />} />
    </Routes>
  );
};

export default UserRoutes;
