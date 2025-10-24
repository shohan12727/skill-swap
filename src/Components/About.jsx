import React from "react";

const About = () => {
  return (
    <div className="bg-base-200 py-12">
      <div className="w-11/12 mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-[#002855]">About Us</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6 text-justify">
          We believe that everyone has something valuable to teach and something new to learn. 
          Our platform was built to make skill-sharing simple, accessible, and rewarding for 
          people of all backgrounds. Whether you want to master a new hobby, improve your career 
          skills, or share your expertise with others, we provide the space to make that happen.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed mb-6 text-justify">
          Every listing on our platform represents a real person ready to help you grow— 
          from coding mentors and language trainers to yoga guides and culinary creators. 
          We focus on connecting learners with trusted providers through transparent ratings, 
          fair pricing, and meaningful one-on-one interaction.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed text-justify">
          Together, we’re building a community where learning feels personal, teaching feels 
          impactful, and every skill learned opens a new door of possibility.
        </p>
      </div>
    </div>
  );
};

export default About;
