import React from "react";
import logoImg from "../../assets/logo.png";

const Logo = () => {
  return (
    <div className="flex items-end">
      <img src={logoImg} alt="Logo" className="mb-1.5" />
      <p className="text-3xl font-bold -ms-3.5">ZapShift</p>
    </div>
  );
};

export default Logo;
