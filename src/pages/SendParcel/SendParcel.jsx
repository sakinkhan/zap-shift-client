import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const SendParcel = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
  } = useForm();

  const { user } = useAuth();

  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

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

  const handleSendParcel = (data) => {
    const isDocument = data.parcelType === "document";
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);

    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;

        cost = minCharge + extraCharge;
      }
    }
    console.log("Cost:", cost);

    data.cost = cost;

    Swal.fire({
      title: "Agree with the cost to send the parcel?",
      text: `You will be charged ${cost}Taka!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm and Continue Payment!",
    }).then((result) => {
      if (result.isConfirmed) {
        // Save the parcel info to the database
        axiosSecure.post("/parcels", data).then((res) => {
          console.log("After saving parcel", res.data);
          if (res.data.insertedId) {
            navigate("/dashboard/myParcels");
            Swal.fire({
              position: "center",
              icon: "success",
              title: "Parcel Request has been created. Please Pay",
              showConfirmButton: false,
              timer: 2000,
            });
          }
        });
      }
    });
  };

  return (
    <div className="bg-white rounded-3xl px-20 py-20">
      <div className="border-b-2 border-[#000000]/10 mb-5">
        <h1 className="text-5xl font-extrabold text-secondary mb-5">
          Send A Parcel
        </h1>
        <p className="font-extrabold text-secondary text-2xl mb-5">
          Enter your parcel details
        </p>
      </div>

      <form onSubmit={handleSubmit(handleSendParcel)}>
        {/* Parcel type */}
        <div className="space-x-5">
          <label className="label">
            <input
              type="radio"
              {...register("parcelType")}
              value="document"
              className="radio text-success border-3"
              defaultChecked
            />
            Document
          </label>
          <label className="label">
            <input
              type="radio"
              {...register("parcelType")}
              value="non-document"
              className="radio text-success border-3"
            />
            Non-Document
          </label>
        </div>
        {/* Parcel info: name, weight */}
        <div className="border-b-2 border-[#000000]/10 pb-5 mb-5">
          <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Parcel Name
              </label>
              <input
                type="text"
                {...register("parcelName")}
                className="input w-full"
                placeholder="Parcel Name"
              />
            </div>
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Parcel Weight (KG)
              </label>
              <input
                type="number"
                {...register("parcelWeight")}
                className="input w-full"
                placeholder="Parcel Weight (KG)"
              />
            </div>
          </fieldset>
        </div>
        {/* Two Column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Sender Info */}
          <div className=" w-full">
            <p className="font-extrabold text-secondary text-xl mb-3">
              Sender Details
            </p>
            {/* Sender Name */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Sender Name
              </label>
              <input
                type="text"
                {...register("senderName")}
                defaultValue={user?.displayName}
                className="input w-full"
                placeholder="Sender Name"
              />
            </div>
            {/* Sender Email */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Sender Email
              </label>
              <input
                type="email"
                {...register("senderEmail")}
                className="input w-full"
                defaultValue={user?.email}
                placeholder="Sender Email"
              />
            </div>
            {/* Sender Address */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Sender Address
              </label>
              <input
                type="text"
                {...register("senderAddress")}
                className="input w-full"
                placeholder="Sender Address"
              />
            </div>
            {/* Sender Phone No */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Sender Phone No
              </label>
              <input
                type="text"
                {...register("senderPhoneNo")}
                className="input w-full"
                placeholder="Sender Phone No"
              />
            </div>
            {/* Sender Region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Region</legend>
              <select
                {...register("senderRegion")}
                defaultValue="Pick a region"
                className="select  w-full"
              >
                <option disabled={true}>Pick a region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>
            {/* Sender District */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender District</legend>
              <select
                {...register("senderDistrict")}
                defaultValue="Pick a district"
                className="select  w-full"
              >
                <option disabled={true}>Pick a district</option>
                {senderRegion &&
                  districtsByRegion(senderRegion).map((d, i) => (
                    <option key={i} value={d}>
                      {d}
                    </option>
                  ))}
              </select>
            </fieldset>
          </div>
          {/* Receiver info */}
          <div className=" w-full">
            <p className="font-extrabold text-secondary text-xl mb-3">
              Receiver Details
            </p>
            {/* Receiver Name */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Receiver Name
              </label>
              <input
                type="text"
                {...register("receiverName")}
                className="input w-full"
                placeholder="Receiver Name"
              />
            </div>
            {/* Receiver Email */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Receiver Email
              </label>
              <input
                type="email"
                {...register("receiverEmail")}
                className="input w-full"
                placeholder="Receiver Email"
              />
            </div>
            {/* Receiver Address */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Receiver Address
              </label>
              <input
                type="text"
                {...register("receiverAddress")}
                className="input w-full"
                placeholder="Receiver Address"
              />
            </div>
            {/* Receiver Phone No */}
            <div className="fieldset w-full">
              <label className="label text-black font-medium">
                Receiver Phone No
              </label>
              <input
                type="text"
                {...register("receiverPhoneNo")}
                className="input w-full"
                placeholder="Receiver Phone No"
              />
            </div>
            {/* Receiver Region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver Region</legend>
              <select
                {...register("receiverRegion")}
                defaultValue="Pick a region"
                className="select  w-full"
              >
                <option disabled={true}>Pick a region</option>
                {regions.map((r, i) => (
                  <option key={i} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </fieldset>
            {/* Receiver District */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Receiver District</legend>
              <select
                {...register("receiverDistrict")}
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
          </div>
        </div>
        <p className="text-sm mt-5">* PickUp Time 4pm-7pm Approx.</p>
        <button className="btn btn-primary text-black px-15 my-5">
          Proceed to Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default SendParcel;
