import React from "react";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "The Impact of Covid-19 on Travel & Tourism Industry",
    date: "July 13, 2025 • Admin",
    img: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df",
  },
  {
    id: 2,
    title: "Best Beaches Around The World To Visit in 2025",
    date: "Aug 02, 2025 • Admin",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
  {
    id: 3,
    title: "Top 10 Mountain Escapes for Adventure Lovers",
    date: "Sep 10, 2025 • Admin",
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  },
  {
    id: 4,
    title: "A Guide to Luxury Travel Experiences",
    date: "Oct 05, 2025 • Admin",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
  {
    id: 5,
    title: "Street Food Destinations You Must Try",
    date: "Oct 22, 2025 • Admin",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  },
  {
    id: 6,
    title: "Budget Travel Tips for 2025",
    date: "Nov 01, 2025 • Admin",
    img: "https://images.unsplash.com/photo-1473625247510-8ceb1760943f",
  },
];

const BlogSection = () => {
  return (
    <section className="py-16 bg-white">
      {/* Section Header */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="text-blue-500 italic">Updates</p>
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
          Latest Travel Guides
        </h2>
      </motion.div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
        {blogs.map((blog, index) => (
          <motion.div
            key={blog.id}
            className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Image */}
            <div className="h-48 w-full overflow-hidden">
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
              <p className="text-gray-500 text-sm">{blog.date}</p>
              <h3 className="text-lg font-bold text-black mt-2 hover:text-blue-600 cursor-pointer">
                {blog.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2 flex-grow">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore
                hidden gems, unique cultures, and must-visit destinations.
              </p>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition w-max">
                Read More →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
