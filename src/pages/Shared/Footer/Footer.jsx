import React from "react";
import Logo from "../../../components/Logo/Logo";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { NavLink } from "react-router";

const Footer = () => {
  const links = (
    <>
      <li>
        <NavLink>Services</NavLink>
      </li>
      <li>
        <NavLink>Coverage</NavLink>
      </li>
      <li>
        <NavLink>About Us</NavLink>
      </li>
      <li>
        <NavLink>Pricing</NavLink>
      </li>
      <li>
        <NavLink>Blog</NavLink>
      </li>
      <li>
        <NavLink>Contact</NavLink>
      </li>
    </>
  );
  return (
    <footer className="footer footer-horizontal footer-center bg-[#0B0B0B] text-white p-10 rounded-4xl">
      <aside className="px-10 md:px-25">
        <Logo></Logo>
        <p className="text-lg text-[#DADADA] px-1 md:px-40 pt-3">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </aside>
      <div className="border-t-2 border-b-2 border-dashed border-[#03464D] w-11/12">
        <ul className="menu menu-horizontal px-1 text-[16px] justify-center">
          {links}
        </ul>
      </div>
      <nav>
        <div className="grid grid-flow-col gap-4 ">
          <a>
            <FaLinkedinIn size={20}></FaLinkedinIn>
          </a>
          <a>
            <BsTwitterX size={20}></BsTwitterX>
          </a>
          <a>
            <FaFacebookF size={20}></FaFacebookF>
          </a>
          <a>
            <FaYoutube size={20}></FaYoutube>
          </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
