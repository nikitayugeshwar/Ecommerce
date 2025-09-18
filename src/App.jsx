// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AdminRoutes from "./routes/AdminRoutes";
import UserRoutes from "./routes/UserRoutes";

const App = () => {
  return (
    <Routes>
      {/* Default route redirect */}
      <Route path="/" element={<Navigate to="/user/home" />} />

      {/* User Panel */}
      <Route path="/user/*" element={<UserRoutes />} />

      {/* Admin Panel */}
      <Route path="/admin/*" element={<AdminRoutes />} />
    </Routes>
  );
};

export default App;
