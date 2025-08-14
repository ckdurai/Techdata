import React, { useState } from "react";

export default function FilterForm() {
  const [formData, setFormData] = useState({
    postalCode: "",
    country: "India",
    specialty: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (

    <div className="explore-advantage px-10 py-8 lg:max-w-7xl m-auto rounded-lg my-10 lg:w-full w-[90%]">
    <form
      onSubmit={handleSubmit}
      className="lg:flex items-center lg:gap-20 items-center lg:space-y-0 space-y-5"
    >
      {/* Postal Code */}
      <div className="flex flex-col flex-1">
        <label className="text-sm font-medium mb-1">City or Postal Code</label>
        <input
          type="text"
          name="postalCode"
          value={formData.postalCode}
          onChange={handleChange}
          placeholder="Postal Code"
          className="border border-gray-200 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Country */}
      <div className="flex flex-col flex-1">
        <label className="text-sm font-medium mb-1">Country or Region</label>
        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
          className="border border-gray-200 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option>India</option>
          <option>USA</option>
          <option>UK</option>
          <option>Canada</option>
        </select>
      </div>

      {/* Specialty */}
      <div className="flex flex-col flex-1">
        <label className="text-sm font-medium mb-1">Specialty</label>
        <select
          name="specialty"
          value={formData.specialty}
          onChange={handleChange}
          className="border border-gray-200 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Please Select</option>
          <option value="cardiology">Cardiology</option>
          <option value="neurology">Neurology</option>
          <option value="orthopedics">Orthopedics</option>
        </select>
      </div>

      {/* Filter Button */}
      <button
          type="submit"
          className="bg-linear-to-bl from-[#035758] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-10 text-white py-2 rounded-full text-lg font-medium lg:mt-5 mt-0"
        >
          Filter
        </button>
    </form>
    </div>
  );
}
