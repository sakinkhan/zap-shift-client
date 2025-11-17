import React from "react";
import liveTrackingImg from "../../../assets/live-tracking.png";
import safeDeliveryImg from "../../../assets/safe-delivery.png";

const Features = () => {
  return (
    <div className="border-t-3 border-b-3 border-dashed border-secondary py-20 space-y-6 px-10 lg:px-0">
      <div className="card1 flex flex-col md:flex-row items-center justify-center gap-12 bg-white rounded-3xl p-10 hover:scale-105 duration-300">
        <img
          src={liveTrackingImg}
          alt="liveTrackingImg"
          className="border-b-2 md:border-b-0 md:border-r-2 border-dashed pb-12 md:pr-12"
        />
        <div className="space-y-3">
          <p className="font-extrabold text-secondary text-2xl">
            Live Parcel Tracking
          </p>
          <p className="text-neutral font-medium">
            Stay updated in real-time with our live parcel tracking feature.
            From pick-up to delivery, monitor your shipment's journey and get
            instant status updates for complete peace of mind.
          </p>
        </div>
      </div>
      <div className="card2 flex flex-col md:flex-row items-center justify-center gap-12 bg-white rounded-3xl p-10 hover:scale-105 duration-300">
        <img
          src={safeDeliveryImg}
          alt="safeDeliveryImg"
          className="border-b-2 md:border-b-0 md:border-r-2 border-dashed pb-12 md:pr-12"
        />
        <div className="space-y-3">
          <p className="font-extrabold text-secondary text-2xl">
            100% Safe Delivery
          </p>
          <p className="text-neutral font-medium">
            We ensure your parcels are handled with the utmost care and
            delivered securely to their destination. Our reliable process
            guarantees safe and damage-free delivery every time.
          </p>
        </div>
      </div>
      <div className="card3 flex flex-col md:flex-row items-center justify-center gap-12 bg-white rounded-3xl p-10 hover:scale-105 duration-300">
        <img
          src={safeDeliveryImg}
          alt="safeDeliveryImg"
          className="border-b-2 md:border-b-0 md:border-r-2 border-dashed pb-12 md:pr-12"
        />
        <div className="space-y-3">
          <p className="font-extrabold text-secondary text-2xl">
            24/7 Call Center Support
          </p>
          <p className="text-neutral font-medium">
            Our dedicated support team is available around the clock to assist
            you with any questions, updates, or delivery concerns—anytime you
            need us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Features;
