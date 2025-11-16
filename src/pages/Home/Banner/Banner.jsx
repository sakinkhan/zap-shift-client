import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import banner1 from "../../../assets/banner/banner1.png";
import banner2 from "../../../assets/banner/banner2.png";
import banner3 from "../../../assets/banner/banner3.png";
import { Link } from "react-router";
import { GoArrowUpRight } from "react-icons/go";

const Banner = () => {
  return (
    <div>
      <Carousel
        autoPlay={false}
        infiniteLoop={true}
        useKeyboardArrows={true}
        showStatus={false}
      >
        <div className="relative">
          <img src={banner1} className="w-full" />
          <div
            className="absolute z-10
            top-2 left-8       
            sm:top-10 sm:left-5 
            md:top-10 md:left-14 
            lg:top-16 lg:left-22"
          >
            <div className="flex space-x-3">
              <div>
                <Link className="btn btn-primary btn-xs md:btn-md border-[#606060] rounded-full font-bold text-[#1F1F1F] md:text-lg border-0 hidden md:inline-flex">
                  Track Your Parcel
                </Link>
                <Link className="btn bg-[#1F1F1F] border-[#606060] rounded-full font-semibold text-primary w-5 h-5 p-0.5 md:w-10 md:h-10 md:p-2">
                  <GoArrowUpRight size={40}></GoArrowUpRight>
                </Link>
              </div>
              <Link className="btn btn-xs md:btn-md btn-outline border-[#606060] rounded-full font-bold text-[#606060] md:text-lg">
                Be a rider
              </Link>
            </div>
          </div>
        </div>
        <div className="relative">
          <img src={banner2} />
          <div className="absolute z-10 bottom-29 left-22">
            <div className="flex space-x-3">
              <div>
                <Link className="btn btn-primary border-[#606060] rounded-full font-bold text-[#1F1F1F] text-lg border-0">
                  Track Your Parcel
                </Link>
                <Link className="btn bg-[#1F1F1F] border-[#606060] rounded-full font-semibold text-primary w-10 h-10 p-2">
                  <GoArrowUpRight size={40}></GoArrowUpRight>
                </Link>
              </div>
              <Link className="btn btn-outline border-[#606060] rounded-full font-bold text-[#606060] text-lg">
                Be a rider
              </Link>
            </div>
          </div>
        </div>
        <div className="relative">
          <img src={banner3} />
          <div className="absolute z-10 bottom-29 left-22">
            <div className="flex space-x-3">
              <div>
                <Link className="btn btn-primary border-[#606060] rounded-full font-bold text-[#1F1F1F] text-lg border-0">
                  Track Your Parcel
                </Link>
                <Link className="btn bg-[#1F1F1F] border-[#606060] rounded-full font-semibold text-primary w-10 h-10 p-2">
                  <GoArrowUpRight size={40}></GoArrowUpRight>
                </Link>
              </div>
              <Link className="btn btn-outline border-[#606060] rounded-full font-bold text-[#606060] text-lg">
                Be a rider
              </Link>
            </div>
          </div>
        </div>
      </Carousel>
    </div>
  );
};

export default Banner;
