import React from "react";
import Logo from "../../../components/Logo/Logo";
import Banner from "../Banner/Banner";
import HowItWorks from "../HowItWorks/HowItWorks";
import OurServices from "../OurServices/OurServices";
import Brands from "../Brands/Brands";
import Reviews from "../Reviews/Reviews";
import Features from "../Features/Features";
import Merchant from "../Merchant/Merchant";
import FAQ from "../FAQ/FAQ";

const reviewsPromise = fetch("/reviews.json").then((res) => res.json());

const HomePage = () => {
  return (
    <div className="py-9">
      <Banner></Banner>
      <HowItWorks></HowItWorks>
      <OurServices />
      <Brands></Brands>
      <Features></Features>
      <Merchant></Merchant>
      <Reviews reviewsPromise={reviewsPromise}></Reviews>
      <FAQ></FAQ>
    </div>
  );
};

export default HomePage;
