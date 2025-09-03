import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

const packages = [
  {
    id: 1,
    name: "Sunny Beach Escape",
    category: "Beach",
    price: "$499",
    dates: "Sep 15 - Sep 22, 2025",
    description: "Relax on pristine beaches and enjoy water sports.",
    img: "./beach.jpg",
  },
  {
    id: 2,
    name: "Mountain Adventure",
    category: "Adventure",
    price: "$699",
    dates: "Oct 5 - Oct 12, 2025",
    description: "Hiking, camping, and exploring breathtaking mountains.",
    img: "./mountain.jpg",
  },
  {
    id: 3,
    name: "Cultural Europe Tour",
    category: "Cultural",
    price: "$999",
    dates: "Nov 10 - Nov 25, 2025",
    description: "Discover historic cities, museums, and local cuisines.",
    img: "./europe.jpg",
  },
  {
    id: 4,
    name: "Safari Adventure",
    category: "Wildlife",
    price: "$850",
    dates: "Dec 1 - Dec 10, 2025",
    description: "Experience wildlife safaris and nature adventures.",
    img: "./safari.jpg",
  },
  {
    id: 5,
    name: "Romantic Paris Getaway",
    category: "Romantic",
    price: "$1200",
    dates: "Feb 14 - Feb 20, 2026",
    description: "Explore the city of love, Eiffel Tower & Seine cruises.",
    img: "./pariss.jpg",
  },
   {
    id: 6,
    name: "Tropical Island Retreat",
    category: "Beach",
    price: "$750",
    dates: "Mar 5 - Mar 12, 2026",
    description: "Stay at luxury resorts and enjoy island life.",
    img: "./island.jpg",
  },
  {
    id: 7,
    name: "Ancient Temples Tour",
    category: "Cultural",
    price: "$650",
    dates: "Apr 10 - Apr 18, 2026",
    description: "Visit historic temples and learn local traditions.",
    img: "./temple.jpg",
  },
  {
    id: 8,
    name: "Alpine Ski Adventure",
    category: "Adventure",
    price: "$900",
    dates: "Dec 15 - Dec 22, 2025",
    description: "Ski down snowy slopes and enjoy cozy mountain cabins.",
    img: "./sky.jpg",
  },
  {
    id: 9,
    name: "Amazon Jungle Expedition",
    category: "Wildlife",
    price: "$1100",
    dates: "Jan 5 - Jan 15, 2026",
    description: "Explore dense rainforests and spot exotic wildlife.",
    img: "./amazon.jpg",
  },
  {
    id: 10,
    name: "City Lights Tour",
    category: "Urban",
    price: "$600",
    dates: "Mar 20 - Mar 27, 2026",
    description: "Discover vibrant cities, nightlife, and cultural hotspots.",
    img: "./city.jpg",
  },
  {
  id: 11,
  name: "Mediterranean Cruise",
  category: "Cruise",
  price: "$1500",
  dates: "May 1 - May 12, 2026",
  description: "Sail across beautiful Mediterranean cities with luxury amenities.",
  img: "./cruise.jpg",
},
{
  id: 12,
  name: "Sakura Japan Tour",
  category: "Cultural",
  price: "$1300",
  dates: "Apr 1 - Apr 10, 2026",
  description: "Witness the cherry blossoms and explore Japan's rich heritage.",
  img: "./tokyo.jpg",
},

];

const Packages = () => {
  return (
    <section className="py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-500 italic">Explore</p>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
            Travel Packages
          </h2>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={pkg.img}
                  alt={pkg.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-blue-900">{pkg.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{pkg.category}</p>
                <p className="text-gray-700 mt-2 flex-grow">{pkg.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <p className="text-blue-600 font-semibold">{pkg.price}</p>
                  <p className="text-gray-500 text-sm">{pkg.dates}</p>
                </div>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-full">
                <Link to="/enquiry"> Book Now</Link>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
