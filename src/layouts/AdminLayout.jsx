// src/layouts/AdminLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Sidenavbar from "../components/Sidenavbar";
import Uppernavbar from "../components/Uppernavbar";

const AdminLayout = () => (
  <div className="flex">
    {/* <aside className="w-64 p-4 bg-gray-800 text-white">Admin Sidebar</aside> */}
    <Sidenavbar />
    <Uppernavbar />

    <main className="flex-1 p-6">
      <Outlet />
    </main>
  </div>
);

export default AdminLayout;
