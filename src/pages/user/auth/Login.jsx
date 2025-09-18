import React, { useState } from "react";
import login from "../../../assets/login.png";
import signup from "../../../assets/signup.png";

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  return (
    <div className=" h-screen  w-full flex flex-row p-10 ">
      {isSignIn ? (
        <div className="h-[90%] w-[50%]">
          <img src={login} alt="" className="h-[650px]" />
        </div>
      ) : (
        <div className="h-[90%] w-[50%]">
          <img src={signup} alt="" className="h-[650px]" />
        </div>
      )}

      <div className="h-[90%] w-[50%] p-10">
        <div className="flex flex-col mb-10">
          <h1 className="text-2xl font-medium">Welcome</h1>
          <h4 className="text-lg text-gray-500">
            Enter your email and password to access your account
          </h4>
        </div>
        <div className="flex flex-row w-full">
          <button
            className={` w-[50%]  py-2 text-lg border-b-4 cursor-pointer ${
              isSignIn ? "border-orange-500" : "border-gray-300"
            }`}
            onClick={() => {
              setIsSignIn(true);
            }}
          >
            Sign In{" "}
          </button>
          <button
            className={` w-[50%] py-2 text-lg border-b-4 cursor-pointer ${
              isSignIn ? "border-gray-300" : "border-orange-500"
            }`}
            onClick={() => {
              setIsSignIn(false);
            }}
          >
            Create Account{" "}
          </button>
        </div>
        {isSignIn ? (
          <div className="flex flex-col gap-5 mt-5">
            <div className="flex flex-col gap-2">
              <label className="text-lg">Email</label>
              <input
                type="text"
                placeholder="Enter Your Email"
                className="px-5 w-full border-2 border-gray-300 py-2 rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-lg">Password</label>
              <input
                type="password"
                placeholder="Enter Your Password"
                className="px-5 w-full border-2 border-gray-300 py-2 rounded-md "
              />
            </div>
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row">
                <input type="checkbox" />
                <label className="ml-2">Remember me</label>
              </div>
              <div>
                <a href="#" className="text-blue-500 hover:underline">
                  Forgot Password?
                </a>
              </div>
            </div>
            <button className="px-5 py-2 w-full bg-black text-white text-lg rounded-md">
              Log In
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4 mt-5">
            <div className="flex flex-row gap-2">
              <div>
                <label className="text-lg">First Name</label>
                <input
                  type="text"
                  placeholder="Enter Your First Name"
                  className="px-5 w-full border-2 border-gray-300 py-2 rounded-md"
                />
              </div>
              <div>
                <label className="text-lg">Last Name</label>
                <input
                  type="text"
                  placeholder="Enter Your Last Name"
                  className="px-5 w-full border-2 border-gray-300 py-2 rounded-md"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-lg">Phone Number</label>
              <input
                type="number"
                placeholder="Enter Your Phone Number"
                className="px-5 w-full border-2 border-gray-300 py-2 rounded-md "
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-lg">Email</label>
              <input
                type="Email"
                placeholder="Enter Your Email"
                className="px-5 w-full border-2 border-gray-300 py-2 rounded-md "
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-lg">Password</label>
              <input
                type="password"
                placeholder="Enter Your Password"
                className="px-5 w-full border-2 border-gray-300 py-2 rounded-md "
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-lg">Confirm Password</label>
              <input
                type="password"
                placeholder="Enter Your Password"
                className="px-5 w-full border-2 border-gray-300 py-2 rounded-md "
              />
            </div>

            <button className="px-5 py-2 w-full bg-black text-white text-lg rounded-md">
              Log In
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
