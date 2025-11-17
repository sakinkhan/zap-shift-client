import React from "react";
import { Link } from "react-router";
import locationImg from "../../../assets/location-merchant.png";
import bgImg from "../../../assets/be-a-merchant-bg.png";

const Merchant = () => {
  return (
    <div className="relative my-20 px-5 md:px-0">
      <div className="bg-secondary p-20 rounded-4xl flex flex-col-reverse md:flex-row items-center gap-20">
        <div className="space-y-5">
          <h2 className="font-extrabold text-4xl text-white">
            Merchant and Customer Satisfaction is Our First Priority
          </h2>
          <p className="text-[#DADADA]">
            We offer the lowest delivery charge with the highest value along
            with 100% safety of your product. Pathao courier delivers your
            parcels in every corner of Bangladesh right on time.
          </p>
          <div className="flex flex-col md:flex-row items-center gap-5">
            <Link className="btn btn-primary border-[#606060] rounded-full font-bold text-[#1F1F1F]  border-0">
              Track Your Parcel
            </Link>
            <Link className="btn btn-outline btn-primary hover:text-secondary rounded-full font-bold ">
              Earn with ZapShift Courier
            </Link>
          </div>
        </div>
        <div>
          <img src={locationImg} alt="locationImg" className="w-200" />
        </div>
      </div>
      <img
        src={bgImg}
        alt="bgImg"
        className="absolute z-10 bottom-54 right-4 hidden lg:inline-block"
      />
    </div>
  );
};

export default Merchant;
