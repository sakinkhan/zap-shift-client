import React from "react";
import bookingIcon from "../../../assets/bookingIcon.png";

const HowItWorks = () => {
  const cardData = [
    {
      img: bookingIcon,
      title: "Booking Pick & Drop",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      img: bookingIcon,
      title: "Cash On Delivery",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      img: bookingIcon,
      title: "Delivery Hub",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
    {
      img: bookingIcon,
      title: "Booking SME & Corporate",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
    },
  ];
  return (
    <div className="py-10 px-15">
      <p className="font-extrabold text-3xl mb-8 text-secondary">
        How it Works
      </p>
      <div className="cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardData.map((data, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-8 space-y-2 hover:scale-105 duration-300"
          >
            <img src={data.img} alt="booking icon" />
            <p className="text-secondary font-bold text-xl pt-2">
              {data.title}
            </p>
            <p className="text-[#606060]">{data.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;
