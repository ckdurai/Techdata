import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.role) newErrors.role = "Please select a role";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    console.log("Form submitted:", formData);
    alert("Form submitted successfully!");
    setFormData({ name: "", email: "", role: "", message: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[600px] mx-auto"
    >
      {/* Country */}
      <div className="flex flex-col gap-1">
        <select
          className="border border-gray-200 rounded-md px-3 py-3 explore-advantage"
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="">Select Country</option>
          <option value="student">Student</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
        {errors.role && <p className="text-red-500 text-sm">{errors.role}</p>}
      </div>

      {/* Name */}
      <div className="flex flex-col gap-1">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="border border-gray-200 rounded-md px-3 py-3 explore-advantage"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <input
          type="email"
          name="email"
          placeholder="Business Email"
          className="border border-gray-200 rounded-md px-3 py-3 explore-advantage"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>

      {/* Mobile */}
      <div className="flex flex-col gap-1">
        <input
          type="text"
          name="mobile"
          placeholder="Mobile"
          className="border border-gray-200 rounded-md px-3 py-3 explore-advantage"
        />
      </div>

      {/* Company Name */}
      <div className="flex flex-col gap-1">
        <input
          type="text"
          name="company"
          placeholder="Company Name"
          className="border border-gray-200 rounded-md px-3 py-3 explore-advantage"
        />
      </div>

      {/* Job Role */}
      <div className="flex flex-col gap-1">
        <input
          type="text"
          name="jobRole"
          placeholder="Job Role"
          className="border border-gray-200 rounded-md px-3 py-3 explore-advantage"
        />
      </div>

      {/* Interested In */}
      <div className="flex flex-col gap-1 md:col-span-2">
        <select
          className="border border-gray-200 rounded-md px-3 py-3 explore-advantage"
          name="interested"
        >
          <option value="">Interested In</option>
          <option value="01">01</option>
          <option value="02">02</option>
          <option value="03">03</option>
          <option value="04">04</option>
        </select>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1 md:col-span-2">
        <textarea
          name="message"
          className="border border-gray-200 rounded-md px-3 py-3 explore-advantage p-5"
          placeholder="Your Message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
        ></textarea>
        {errors.message && (
          <p className="text-red-500 text-sm">{errors.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <div className="md:col-span-2 text-center">
        <button
          type="submit"
          className="bg-linear-to-bl from-[#035758] to-[#08BED5] hover:from-[#cbdb2a] hover:to-[#788400] cursor-pointer px-10 text-white py-2 rounded-full text-lg font-medium lg:mt-10 mt-5"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
