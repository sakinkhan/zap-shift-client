import React from "react";
import { useForm, useWatch } from "react-hook-form";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useLoaderData } from "react-router";
import riderImg from "../../assets/agent-pending.png";

const Rider = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const warehouses = useLoaderData();
  const regionsDupli = warehouses.map((w) => w.region);
  const regions = [...new Set(regionsDupli)];
  const senderRegion = useWatch({ control, name: "senderRegion" });
  const receiverRegion = useWatch({ control, name: "receiverRegion" });

  const districtsByRegion = (region) => {
    const regionDistricts = warehouses.filter((w) => w.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const handleBeARider = (data) => {
    console.log(data);
  };

  return (
    <div className="bg-white rounded-3xl px-20">
      <div className="border-b-2 border-[#000000]/10 py-10">
        <h1 className="text-5xl font-extrabold text-secondary">Be a Rider</h1>
        <p className="text-neutral pr-150">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>
      {/* Form */}
      <form onSubmit={handleSubmit(handleBeARider)}>
        {/* Two Column */}
        <p className="font-extrabold text-secondary text-xl mb-3 mt-10">
          Tell us about yourself
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-25">
          {/* Sender Info */}
          <div className=" w-full">
            {/* Rider Name */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">Your Name</label>
              <input
                type="text"
                {...register("riderName")}
                defaultValue={user?.displayName}
                className="input w-full"
                placeholder="Your Name"
              />
            </div>
            {/* Rider Driving license number */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Driving License Number
              </label>
              <input
                type="number"
                {...register("riderDrivingLicenseNo")}
                className="input w-full"
                placeholder="Driving License Number"
              />
            </div>
            {/* Rider Email */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">Your Email</label>
              <input
                type="email"
                {...register("riderEmail")}
                className="input w-full"
                defaultValue={user?.email}
                placeholder="Your Email"
              />
            </div>
            {/* Rider NID */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">NID No</label>
              <input
                type="text"
                {...register("riderNID")}
                className="input w-full"
                placeholder="NID No"
              />
            </div>
            {/* Rider Contact */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">Contact No</label>
              <input
                type="text"
                {...register("riderContact")}
                className="input w-full"
                placeholder="Rider Contact No"
              />
            </div>
            {/* Rider Region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Your Region</legend>
              <select
                {...register("riderRegion")}
                defaultValue="Pick a region"
                className="select w-full"
              >
                <option disabled={true}>Pick a region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>
            {/* Rider District */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Your District</legend>
              <select
                {...register("riderDistrict")}
                defaultValue="Pick a district"
                className="select  w-full"
              >
                <option disabled={true}>Pick a district</option>
                {senderRegion &&
                  districtsByRegion(receiverRegion).map((d, i) => (
                    <option key={i} value={d}>
                      {d}
                    </option>
                  ))}
              </select>
            </fieldset>
            {/* Bike Brand Model and Year */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Bike Brand Model and Year
              </label>
              <input
                type="text"
                {...register("riderBikeModelYear")}
                className="input w-full"
                placeholder="Bike Brand Model and Year"
              />
            </div>
            {/* Bike Registration Number */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Bike Registration Number
              </label>
              <input
                type="text"
                {...register("riderBikeRego")}
                className="input w-full"
                placeholder="Bike Registration Number"
              />
            </div>
            {/* Tell Us About Yourself */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Tell Us About Yourself
              </label>
              <input
                type="text"
                {...register("riderAbout")}
                className="input w-full"
                placeholder="Tell Us About Yourself"
              />
            </div>
            {/* Submit Button */}
            <button className="btn btn-primary text-black px-15 my-5 w-full">
              Submit
            </button>
          </div>
          {/* Right Column Photo */}
          <div className=" w-full">
            <img src={riderImg} alt="riderImg" />
          </div>
        </div>
      </form>
    </div>
  );
};

export default Rider;
