import React from "react";
import { FaSearch } from "react-icons/fa";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";

const Coverage = () => {
  const position = [23.8103, 90.4125];
  const serviceCenters = useLoaderData();
  console.log(serviceCenters);

  return (
    <div className="bg-white rounded-3xl py-20 px-15">
      {/* Title */}
      <h2 className="text-4xl font-extrabold text-secondary pb-5">
        We are available in 64 districts
      </h2>
      {/* Searchbar */}
      <div className="join relative pb-10">
        <label className="input rounded-full w-100">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search here" />
        </label>
        <button className="btn btn-primary text-[#1F1F1F] join-item rounded-full absolute z-10 left-90">
          Search
        </button>
      </div>
      {/* Map section */}
      <h3 className="text-3xl font-extrabold text-secondary py-10 border-t-2 border-black/10">
        We deliver almost all over Bangladesh
      </h3>
      <div className="border w-full h-100">
        <MapContainer
          center={position}
          zoom={10}
          scrollWheelZoom={false}
          className="h-100"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {serviceCenters.map((center, index) => (
            <Marker key={index} position={[center.latitude, center.longitude]}>
              <Popup>
                <strong>{center.district}</strong> <br />{" "}
                <span>Service Area: {center.covered_area.join(", ")}</span>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default Coverage;
