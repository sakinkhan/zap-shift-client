import React from "react";
import serviceImg from "../../../assets/service.png";
import { MdDescription } from "react-icons/md";

const OurServices = () => {
  const cardData = [
    {
      img: serviceImg,
      title: "Express  & Standard Delivery",
      description:
        "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
    },
    {
      img: serviceImg,
      title: "Nationwide Delivery",
      description:
        "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    },
    {
      img: serviceImg,
      title: "Fulfillment Solution",
      description:
        "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
    },
    {
      img: serviceImg,
      title: "Cash on Home Delivery",
      description:
        "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
    },
    {
      img: serviceImg,
      title: "Corporate Service / Contract In Logistics",
      description:
        "Customized corporate services which includes warehouse and inventory management support.",
    },
    {
      img: serviceImg,
      title: "Parcel Return",
      description:
        "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
    },
  ];
  return (
    <div className="bg-secondary rounded-4xl py-10">
      <div>
        <h2 className="font-extrabold text-4xl text-white text-center py-4">
          Our Services
        </h2>
        <p className="font-medium text-[#DADADA] text-center text-lg px-2 md:px-60">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-15 py-10">
        {cardData.map((data, index) => (
          <div
            key={index}
            className="
        bg-white rounded-3xl p-8 
        flex flex-col items-center text-center 
        justify-around 
        min-h-[350px]
        hover:bg-primary duration-300 cursor-pointer hover:scale-105
      "
          >
            <img
              src={data.img}
              alt="service image"
              className="bg-linear-to-t from-[#07B2CD]/0 via-[#06AEC9]/50 to-[#0199B1] rounded-full p-5"
            />

            <p className="text-secondary font-bold text-2xl pt-5">
              {data.title}
            </p>

            <p className="text-lg font-medium pt-2">{data.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
