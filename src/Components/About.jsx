import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

const About = () => {
  return (
    <section className="bg-gradient-to-b from-amber-200 via-white to-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Tripzy Travel"
            className="rounded-2xl shadow-lg w-full h-[350px] object-cover"
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="absolute bottom-[-30px] left-6 bg-blue-600 text-white px-6 py-3 rounded-xl shadow-xl"
          >
            ✈️ Over 10,000 Happy Travelers
          </motion.div>
        </motion.div>

        {/* Right Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-500 font-semibold uppercase tracking-wide">About Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mt-2">
            Welcome to <span className="text-amber-500">Tripzy</span>
          </h2>
          <p className="text-gray-700 mt-4 leading-relaxed">
            At <span className="font-semibold text-blue-700">Tripzy</span>, we
            believe travel is not just about destinations—it’s about experiences,
            connections, and unforgettable memories. Whether you're seeking
            adventure, relaxation, or cultural immersion, our mission is to help
            you explore the world with ease and excitement.
          </p>

          {/* Our Mission */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-blue-900">Our Mission</h3>
            <p className="text-gray-700 mt-2">
              To provide personalized travel experiences that inspire, educate, and 
              create lifelong memories for our travelers.
            </p>
          </div>

          {/* Our Values */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-blue-900">Our Values</h3>
            <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
              <li>Customer First: Your happiness is our priority.</li>
              <li>Integrity: Honest guidance and transparent pricing.</li>
              <li>Sustainability: Respecting communities and the environment.</li>
              <li>Innovation: Unique experiences and creative itineraries.</li>
            </ul>
          </div>

          {/* Team Highlights */}
          <div className="mt-6">
            <h3 className="text-xl font-bold text-blue-900">Meet Our Team</h3>
            <p className="text-gray-700 mt-2">
              Tripzy is powered by a passionate team of travel experts, guides, and 
              customer experience specialists who are dedicated to making every trip unforgettable.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-8">
            <motion.div whileHover={{ scale: 1.1 }} className="bg-white rounded-xl shadow-md p-5 text-center">
              <h3 className="text-2xl font-bold text-blue-900">50+</h3>
              <p className="text-gray-500 text-sm">Destinations</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} className="bg-white rounded-xl shadow-md p-5 text-center">
              <h3 className="text-2xl font-bold text-blue-900">10k+</h3>
              <p className="text-gray-500 text-sm">Happy Travelers</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} className="bg-white rounded-xl shadow-md p-5 text-center">
              <h3 className="text-2xl font-bold text-blue-900">5+</h3>
              <p className="text-gray-500 text-sm">Years Experience</p>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#2563EB" }} // HEX for blue-600 hover
            className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md transition"
          >
           <Link to="/enquiry">Start Your Journey →</Link>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
