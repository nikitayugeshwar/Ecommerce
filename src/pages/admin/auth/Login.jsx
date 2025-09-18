import React from "react";
import admin from "../../../assets/admin.png";

const Login = () => {
  return (
    <div className="h-full w-full flex flex-row items-center justify-center mt-20 p-10">
      <div className="h-full w-[50%] flex items-center justify-center">
        <img src={admin} alt="" />
      </div>
      <div className="h-full w-[50%] border border-gray-500 flex flex-col items-center justify-center gap-5 p-5">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl text-black uppercase font-semibold">
            Sign in
          </h1>
          <p className="text-gray-600 font-normal">
            Enter your email and password to access your account
          </p>
        </div>
        <div className="w-[90%] border border-gray-200"></div>
        <div className="w-[90%] flex flex-col gap-2">
          <h1 className="text-black text-xl">Email</h1>
          <input
            type="text"
            placeholder="Enter Your Email"
            className="h-10 w-[90%] border border-gray-500 p-2"
          />
        </div>
        <div className="w-[90%] flex flex-col gap-2">
          <h1>Password</h1>
          <input
            type="password"
            placeholder="Enter Your Password"
            className="h-10 w-[90%] border border-gray-500 p-2"
          />
        </div>
        <button className="text-white bg-black w-[90%] h-10">Log In </button>
      </div>
    </div>
  );
};

export default Login;
