import React from "react";
import Logo from "../../../components/Logo/Logo";
import { Link, NavLink } from "react-router";
import { GoArrowUpRight } from "react-icons/go";
import useAuth from "../../../hooks/useAuth";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const handleLogOut = () => {
    logOut()
      .then()
      .catch((err) => {
        console.log(err);
      });
  };

  const links = (
    <>
      <li>
        <NavLink>Services</NavLink>
      </li>
      <li>
        <NavLink to={"/coverage"}>Coverage</NavLink>
      </li>
      <li>
        <NavLink>About Us</NavLink>
      </li>
      <li>
        <NavLink to={"/rider"}>Be a Rider</NavLink>
      </li>
      <li>
        <NavLink to={"/sendParcel"}>Send Parcel</NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to={"/dashboard/myParcels"}>My Parcels</NavLink>
          </li>
        </>
      )}
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm rounded-2xl px-8 py-3">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to={"/"}>
          <Logo />
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-[16px]">{links}</ul>
      </div>
      <div className="navbar-end space-x-3">
        {user ? (
          <Link
            onClick={handleLogOut}
            className="btn btn-outline border-[#606060] rounded-full font-bold text-[#606060] text-lg"
          >
            Log Out
          </Link>
        ) : (
          <Link
            to={"/auth/login"}
            className="btn btn-outline border-[#606060] rounded-full font-bold text-[#606060] text-lg"
          >
            Sign In
          </Link>
        )}

        <div className="flex">
          <Link
            to={"/rider"}
            className="btn btn-primary border-[#606060] rounded-full font-bold text-[#1F1F1F] text-lg border-0 hidden md:inline-flex"
          >
            Be a rider
          </Link>
          <Link className="btn bg-[#1F1F1F] border-[#606060] rounded-full font-semibold text-primary w-10 h-10 p-2">
            <GoArrowUpRight size={40}></GoArrowUpRight>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
