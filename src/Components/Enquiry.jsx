import React, { useState } from "react";
import { motion } from "framer-motion";

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    returnDate: "",
    package: "",
    travelers: "",
    travelType: "",
    budget: "",
    accommodation: "",
    transport: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("http://localhost:4000/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus(" Enquiry submitted! Check your email.");
      } else {
        setStatus(` Error: ${data.message}`);
      }
    } catch (error) {
      setStatus(" Failed to send enquiry.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl mx-auto bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-xl mt-10"
    >
      <motion.h2
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-blue-700 mb-6 text-center"
      >
        ✈️ Travel Enquiry Form
      </motion.h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Personal Info */}
        <motion.input whileFocus={{ scale: 1.02 }} type="text" name="name" placeholder="Full Name" required onChange={handleChange} className="border p-2 rounded-lg"/>
        <motion.input whileFocus={{ scale: 1.02 }} type="email" name="email" placeholder="Email Address" required onChange={handleChange} className="border p-2 rounded-lg"/>
        <motion.input whileFocus={{ scale: 1.02 }} type="tel" name="phone" placeholder="Phone Number" required onChange={handleChange} className="border p-2 rounded-lg"/>

        {/* Travel Info */}
        <motion.input whileFocus={{ scale: 1.02 }} type="text" name="destination" placeholder="Destination" required onChange={handleChange} className="border p-2 rounded-lg"/>
        <motion.input whileFocus={{ scale: 1.02 }} type="date" name="date" required onChange={handleChange} className="border p-2 rounded-lg"/>
        <motion.input whileFocus={{ scale: 1.02 }} type="date" name="returnDate" required onChange={handleChange} className="border p-2 rounded-lg"/>

        {/* Package & Travelers */}
        <motion.select whileFocus={{ scale: 1.02 }} name="package" required onChange={handleChange} className="border p-2 rounded-lg">
          <option value="">Select Package</option>
          <option value="Basic">Basic Package</option>
          <option value="Standard">Standard Package</option>
          <option value="Luxury">Luxury Package</option>
        </motion.select>

        <motion.input whileFocus={{ scale: 1.02 }} type="number" name="travelers" placeholder="Number of Travelers" required onChange={handleChange} className="border p-2 rounded-lg"/>

        {/* Travel Type */}
        <motion.select whileFocus={{ scale: 1.02 }} name="travelType" required onChange={handleChange} className="border p-2 rounded-lg">
          <option value="">Travel Type</option>
          <option value="Solo">Solo</option>
          <option value="Family">Family</option>
          <option value="Group">Group</option>
          <option value="Honeymoon">Honeymoon</option>
          <option value="Business">Business</option>
        </motion.select>

        {/* Budget */}
        <motion.select whileFocus={{ scale: 1.02 }} name="budget" required onChange={handleChange} className="border p-2 rounded-lg">
          <option value="">Budget Range</option>
          <option value="Under $500">Under $500</option>
          <option value="$500 - $1000">$500 - $1000</option>
          <option value="$1000 - $2000">$1000 - $2000</option>
          <option value="Above $2000">Above $2000</option>
        </motion.select>

        {/* Accommodation */}
        <motion.select whileFocus={{ scale: 1.02 }} name="accommodation" required onChange={handleChange} className="border p-2 rounded-lg">
          <option value="">Accommodation Preference</option>
          <option value="Hotel">Hotel</option>
          <option value="Resort">Resort</option>
          <option value="Homestay">Homestay</option>
          <option value="Hostel">Hostel</option>
        </motion.select>

        {/* Transport */}
        <motion.select whileFocus={{ scale: 1.02 }} name="transport" required onChange={handleChange} className="border p-2 rounded-lg">
          <option value="">Transport Preference</option>
          <option value="Flight">Flight</option>
          <option value="Train">Train</option>
          <option value="Bus">Bus</option>
          <option value="Private Car">Private Car</option>
        </motion.select>

        {/* Message */}
        <motion.textarea whileFocus={{ scale: 1.02 }} name="message" placeholder="Special Requests / Notes" onChange={handleChange} className="md:col-span-2 border p-2 rounded-lg"/>

        {/* Submit */}
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit" className="md:col-span-2 bg-blue-600 text-white p-3 rounded-lg shadow-lg hover:bg-blue-700">
          Submit Enquiry
        </motion.button>
      </form>

      {status && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-center text-sm font-medium">
          {status}
        </motion.p>
      )}
    </motion.div>
  );
}
