import React, { useState } from "react";
import {
  FaSearch,
  FaUmbrellaBeach,
  FaMapMarked,
  FaShoppingBasket,
  FaCity,
} from "react-icons/fa";
import { IoRocket } from "react-icons/io5";
import { FaSailboat } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { Link } from "react-router";
import "swiper/css";
import "swiper/css/navigation";
import { motion } from "framer-motion";


const Main = () => {
  const destinations = [
    { id: 1, name: "Paris, France", tours: "20+ Tours", img: "./paris.jpg" },
    { id: 2, name: "Bali, Indonesia", tours: "15+ Tours", img: "./bali.jpg" },
    { id: 3, name: "New York, USA", tours: "30+ Tours", img: "./newyork.jpg" },
    { id: 4, name: "Dubai, UAE", tours: "10+ Tours", img: "./dubai.jpg" },
    { id: 5, name: "Tokyo, Japan", tours: "25+ Tours", img: "./tokyo.jpg" },
  ];

  const [location, setLocation] = useState("Chennai City");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div
        className="w-full min-h-screen bg-no-repeat bg-center bg-cover relative flex flex-col"
        style={{ backgroundImage: 'url("/image.png")' }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-12 lg:px-20 flex-grow">
          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white"
          >
            Escape from ordinary <br />
            <span className="text-yellow-400">Explore the extraordinary</span>
          </motion.h1>

          {/* Avatars + Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col md:flex-row items-center justify-center mt-6 gap-4"
          >
            <div className="flex -space-x-3">
              {[
                "/avatar.png",
                "/avatar2.jpg",
                "/avatar3.jpg",
                "/avatar4.jpg",
              ].map((src, i) => (
                <motion.img
                  key={i}
                  src={src}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white"
                  alt="user"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                />
              ))}
              <motion.div
                className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-yellow-400 text-white text-xs sm:text-sm font-bold border-2 border-white"
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                5k+
              </motion.div>
            </div>
            <p className="text-base sm:text-lg font-semibold text-white">
              <span>10k People Booked </span>
              <span className="text-yellow-200">Dream Place</span>
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="mt-8 bg-white rounded-2xl shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 w-full max-w-5xl"
    >
      {/* Location */}
      <div className="flex flex-col text-left px-2 flex-1">
        <span className="text-xs sm:text-sm font-medium text-gray-500">
          Location:
        </span>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="text-sm sm:text-base font-semibold text-gray-700 focus:outline-none border-b border-gray-300"
        />
      </div>

      {/* Check In */}
      <div className="flex flex-col text-left px-2 flex-1">
        <span className="text-xs sm:text-sm font-medium text-gray-500">
          Check In:
        </span>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="text-sm sm:text-base font-semibold text-gray-700 focus:outline-none border-b border-gray-300"
        />
      </div>

      {/* Check Out */}
      <div className="flex flex-col text-left px-2 flex-1">
        <span className="text-xs sm:text-sm font-medium text-gray-500">
          Check Out:
        </span>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="text-sm sm:text-base font-semibold text-gray-700 focus:outline-none border-b border-gray-300"
        />
      </div>

      {/* Guests */}
      <div className="flex flex-col text-left px-2 flex-1">
        <span className="text-xs sm:text-sm font-medium text-gray-500">
          Guests:
        </span>
        <input
          type="number"
          min="1"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="text-sm sm:text-base font-semibold text-gray-700 focus:outline-none border-b border-gray-300"
        />
      </div>

      {/* Search Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center gap-2 bg-purple-600 text-white px-5 py-3 rounded-full font-semibold hover:bg-purple-700 transition w-full md:w-auto"
      >
        <FaSearch /> Search
      </motion.button>
    </motion.div>
        </div>
      </div>

      {/* Destinations */}
      <section className="w-full bg-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-sm font-semibold text-amber-600 uppercase tracking-wide">
              Top Destinations
            </h3>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
              Explore Popular Travel Spots
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
              Discover handpicked destinations loved by thousands of travelers
              around the world.
            </p>
          </div>

          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={15}
            slidesPerView={1}
            navigation
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
          >
            {destinations.map((place) => (
              <SwiperSlide key={place.id}>
                <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:scale-105">
                  <img
                    src={place.img}
                    alt={place.name}
                    className="w-full h-40 sm:h-48 object-cover"
                  />
                  <div className="p-4 text-center">
                    <h3 className="text-base sm:text-lg font-semibold">
                      {place.name}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      {place.tours}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Categories */}
      <section className="w-full bg-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-10">
            <h3 className="text-sm font-semibold text-amber-600 uppercase tracking-wide">
              Browse by Category
            </h3>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
              Explore Our Best Travel Categories
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
              Discover different ways to enjoy your journey — from relaxing
              beaches to adventurous tours, we have something for everyone.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {[
              {
                icon: <FaCity className="w-7 h-7 sm:w-8 sm:h-8" />,
                title: "City Tours",
              },
              {
                icon: <FaShoppingBasket className="w-7 h-7 sm:w-8 sm:h-8" />,
                title: "Shopping",
              },
              {
                icon: <FaMapMarked className="w-7 h-7 sm:w-8 sm:h-8" />,
                title: "Map Explore",
              },
              {
                icon: <FaUmbrellaBeach className="w-7 h-7 sm:w-8 sm:h-8" />,
                title: "Beaches",
              },
              {
                icon: <FaSailboat className="w-7 h-7 sm:w-8 sm:h-8" />,
                title: "Boating",
              },
              {
                icon: <IoRocket className="w-7 h-7 sm:w-8 sm:h-8" />,
                title: "Adventure",
              },
            ].map((cat, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center group"
              >
                <div className="p-4 bg-amber-100 rounded-full transform transition duration-500 group-hover:scale-110 group-hover:rotate-3">
                  {cat.icon}
                </div>
                <h2 className="mt-2 font-semibold text-sm sm:text-base group-hover:text-amber-600">
                  {cat.title}
                </h2>
                <h5 className="text-gray-600 text-xs sm:text-sm">10 Tours+</h5>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Who we are */}
      <section className="w-full bg-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 flex justify-center">
            <img
              src="./photo.png"
              alt="Traveler"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-2xl shadow-lg object-cover"
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <span className="text-sm font-semibold text-purple-600 uppercase tracking-wide">
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-4 leading-snug">
              Here Is Great Opportunity For <br className="hidden sm:block" />{" "}
              Adventure & Travels
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
              Travel is not just about reaching new destinations, it’s about
              embracing different cultures, meeting new people, and creating
              memories that last a lifetime. Every adventure opens up
              opportunities to learn, explore, and discover parts of the
              world—and yourself—that you never knew existed.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-6">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-purple-600">
                  5,000+
                </p>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Top Destination
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-purple-600">
                  3,000+
                </p>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Booking Completed
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-purple-600">
                  10,000+
                </p>
                <p className="text-gray-700 text-xs sm:text-sm">
                  Satisfied Clients
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link
                to="/about"
                className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium shadow-md hover:bg-purple-700 transition"
              >
                More About Us
              </Link>

              <div className="flex items-center gap-3">
                <img
                  src="./avatar5.jpg"
                  alt="CEO"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border"
                />
                <div>
                  <p className="font-semibold text-sm sm:text-base">Albert</p>
                  <p className="text-xs sm:text-sm text-gray-500">
                    CEO & Founder
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Main;
