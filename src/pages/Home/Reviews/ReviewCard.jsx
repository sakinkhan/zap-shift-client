import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const { userName, review: testimonial, user_photoURL } = review;
  return (
    <div>
      <div className="bg-gray-100 rounded-xl p-6 max-w-sm shadow-md">
        {/* Quote Icon */}
        <FaQuoteLeft className="text-[#C3DFE2] text-3xl mb-4" />

        {/* Testimonial Text */}
        <p className="text-neutral font-medium text-lg mb-4">{testimonial}</p>

        {/* Divider */}
        <hr className="border-t-4 border-dashed border-secondary mb-4" />

        {/* Profile Section */}
        <div className="flex items-center gap-3">
          <img
            src={user_photoURL}
            className="w-12 h-12 bg-teal-800 rounded-full"
          ></img>
          <div>
            <h4 className="font-extrabold text-xl text-secondary">
              {userName}
            </h4>
            <p className="text-neutral">Senior Product Designer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
