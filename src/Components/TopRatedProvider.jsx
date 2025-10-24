import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const TopRatedProvider = () => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const topRatedProviders = [
    {
      image: "https://i.ibb.co.com/j9vwSWjX/image.png",
      name: "Maya Patel",
      skill: "Yoga Starter Series",
    },
    {
      image: "https://i.ibb.co.com/214Nhfx1/image.png",
      name: "Lucia Rossi",
      skill: "Italian Cooking Hub",
    },
    {
      image: "https://i.ibb.co.com/TDLwxtkd/image.png",
      name: "Kevin Smith",
      skill: "Python Coding Basics",
    },
    {
      image: "https://i.ibb.co.com/GvrFc09V/image.png",
      name: "Alex Martin",
      skill: "Beginner Guitar Class",
    },
  ];

  return (
    <div className="w-11/12 mx-auto  py-10">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Top Rated Providers
      </h2>

      <div
        data-aos="flip-left"
        data-aos-easing="ease-out-cubic"
        data-aos-duration="2000"
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
      >
        {topRatedProviders.map((provider, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-2xl p-5 text-center hover:shadow-lg transition"
          >
            <img
              src={provider.image}
              alt={provider.name}
              className="w-24 h-24 rounded-full mx-auto object-cover mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-900">
              {provider.name}
            </h3>
            <p className="text-gray-600 text-sm mt-1">{provider.skill}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRatedProvider;
