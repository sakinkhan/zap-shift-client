import React, { useRef } from "react";
import { FaSearch } from "react-icons/fa";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";

const Coverage = () => {
  const position = [23.8103, 90.4125];
  const serviceCenters = useLoaderData();
  const mapRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const location = e.target.location.value;

    const district = serviceCenters.find((c) =>
      c.district.toLowerCase().includes(location.toLowerCase())
    );
    if (district) {
      const coord = [district.latitude, district.longitude];
      console.log(coord, district);
      //   Go to the location
      mapRef.current.flyTo(coord, 14);
    }
  };

  return (
    <div className="bg-white rounded-3xl py-20 px-15">
      {/* Title */}
      <h2 className="text-4xl font-extrabold text-secondary pb-5">
        We are available in 64 districts
      </h2>
      {/* Searchbar */}
      <div className="pb-10">
        <form
          onSubmit={handleSearch}
          className="flex items-center w-full max-w-xl bg-gray-100 rounded-full overflow-hidden shadow-md"
        >
          {/* Icon */}
          <div className="px-4 text-gray-500">
            <FaSearch />
          </div>
          {/* Input */}
          <input
            name="location"
            type="search"
            placeholder="Search here"
            className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400"
          />
          {/* Button */}
          <button
            type="submit"
            className="bg-primary text-black font-semibold px-6 py-2 rounded-full hover:bg-lime-500 transition"
          >
            Search
          </button>
        </form>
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
          ref={mapRef}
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
