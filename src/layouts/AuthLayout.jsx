import React from "react";
import Logo from "../components/Logo/Logo";
import { Link, Outlet } from "react-router";
import authImg from "../assets/authImage.png";

const AuthLayout = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <Link to={"/"}>
        <Logo></Logo>
      </Link>
      <div className="flex items-center justify-center gap-5">
        <div className="flex-1">
          <Outlet></Outlet>
        </div>
        <img src={authImg} alt="authImg" className="flex-1" />
      </div>
    </div>
  );
};

export default AuthLayout;
