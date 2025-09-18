// src/routes/AdminRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
// import Products from "../pages/admin/Products";
// import Orders from "../pages/admin/Orders";

import Login from "../pages/admin/auth/Login";
// import Signup from "../pages/admin/auth/Signup";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        {/* <Route path="products" element={<Products />} /> */}
        {/* <Route path="orders" element={<Orders />} /> */}
      </Route>

      {/* Auth */}
      <Route path="login" element={<Login />} />
      {/* <Route path="signup" element={<Signup />} /> */}
    </Routes>
  );
};

export default AdminRoutes;
