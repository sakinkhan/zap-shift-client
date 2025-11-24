import React from "react";
import Logo from "../components/Logo/Logo";
import { Link, Outlet } from "react-router";
import authImg from "../assets/authImage.png";

const AuthLayout = () => {
  return (
    <div className="max-w-7xl mx-auto min-h-screen relative min-w-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-5">
        <div className="col-span-1">
          <Link to={"/"} className="absolute top-6 left-6 z-20">
            <Logo></Logo>
          </Link>
          <div className="col-span-1 pt-24 md:pt-0 px-6 md:px-10">
            <Outlet />
          </div>
        </div>
        <div className="col-span-1 hidden md:block w-full">
          <img
            src={authImg}
            alt="authImg"
            className="bg-[#FAFDF0] min-h-screen object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
