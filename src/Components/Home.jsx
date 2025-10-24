import React from "react";
import HeroSwiper from "./HeroSwiper";
import Skills from "./Skills";
import { useLoaderData } from "react-router";
import TopRatedProvider from "./TopRatedProvider";
import HowWorks from "./HowWorks";
import CommonQuestion from "./CommonQuestion";

const Home = () => {
  const skills = useLoaderData();

  return (
    <div>
      <HeroSwiper></HeroSwiper>
      <section className="w-11/12 mx-auto py-10">
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 relative inline-block animate__bounceIn">
            All Skills
            <span className="block w-40 h-1 bg-[#002855] mx-auto mt-2 rounded-full"></span>
          </h1>
          <p className="text-gray-500 mt-2 animate__animated animate__lightSpeedInRight">
            An interactive local platform where users offer, learn, and exchange
            skills like coding, yoga, or guitar with ratings and connections.
          </p>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skills.map((skill) => (
          <Skills key={skill.skillId} skill={skill} />
        ))}
      </div>
      </section>
      <div>
        <TopRatedProvider></TopRatedProvider>
      </div>
      <div>
        <HowWorks>
         
        </HowWorks>
      </div>
      <div>
         <CommonQuestion></CommonQuestion>
      </div>
    </div>
  );
};

export default Home;
