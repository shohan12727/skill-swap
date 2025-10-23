import React, { useState, useEffect } from "react";

const HeroSwiper = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const skillsData = [
    {
      skillName: "Beginner Guitar Class",
      rating: 4.8,
      image: "https://i.ibb.co/ymgGWXh6/image.png",
      category: "Music",
    },
    {
      skillName: "Spoken English Guide",
      rating: 4.6,
      image: "https://i.ibb.co/nsN57GDy/image.png",
      category: "Language",
    },
    {
      skillName: "Photography Starter Lab",
      rating: 4.7,
      image: "https://i.ibb.co/1Jdyyv37/image.png",
      category: "Photography",
    },
    {
      skillName: "Yoga Starter Series",
      rating: 4.9,
      image: "https://i.ibb.co/MxwzcsYk/image.png",
      category: "Health",
    },
    {
      skillName: "Python Coding Basics",
      rating: 4.8,
      image: "https://i.ibb.co/3y27yxn1/image.png",
      category: "Programming",
    },
    {
      skillName: "Italian Cooking Hub",
      rating: 4.9,
      image: "https://i.ibb.co/1tyhxRXv/image.png",
      category: "Cooking",
    },
    {
      skillName: "Digital Market Zone",
      rating: 4.7,
      image: "https://i.ibb.co/RTVVvHh8/image.png",
      category: "Business",
    },
    {
      skillName: "Canva Design Studio",
      rating: 4.5,
      image: "https://i.ibb.co/FLB4xkYL/image.png",
      category: "Design",
    },
    {
      skillName: "Yoga Starter Series",
      rating: 4.9,
      image: "https://i.ibb.co/MxwzcsYk/image.png",
      category: "Health",
    },
  ];

  const createSlides = () => {
    if (isMobile) {
      return skillsData.map((skill) => [skill]);
    } else {
      const slides = [];
      for (let i = 0; i < skillsData.length; i += 3) {
        slides.push(skillsData.slice(i, i + 3));
      }
      return slides;
    }
  };

  const slides = createSlides();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    setCurrentSlide(0);
  }, [isMobile]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, currentSlide, slides.length]);

  const getCategoryColor = (category) => {
    const colors = {
      Music: "bg-purple-500",
      Language: "bg-blue-500",
      Photography: "bg-pink-500",
      Health: "bg-green-500",
      Programming: "bg-indigo-500",
      Cooking: "bg-orange-500",
      Business: "bg-red-500",
      Design: "bg-cyan-500",
    };
    return colors[category] || "bg-gray-500";
  };

  return (
    <div className="w-full mx-auto py-8">
      <h1 className="text-4xl  font-extrabold text-center mb-4 text-gray-800 animate__animated  animate__rubberBand">
        Featured Skills
        <span className="block w-72 h-1 bg-blue-900 mx-auto mt-2 rounded-full"></span>
      </h1>

      <div className="relative w-full rounded-xl overflow-hidden">
        <div className="overflow-hidden relative min-h-[420px]">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slideSkills, index) => (
              <div
                key={index}
                className={`w-full flex-shrink-0 p-4 sm:p-6 ${
                  isMobile
                    ? "flex justify-center items-center"
                    : "grid grid-cols-3 gap-4"
                }`}
              >
                {slideSkills.map((skill, idx) => (
                  <div
                    key={idx}
                    className={`bg-white rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 flex flex-col ${
                      isMobile ? "w-full max-w-sm" : "w-full"
                    }`}
                  >
                    <div className="relative h-64 lg:h-72 overflow-hidden">
                      <img
                        src={skill.image}
                        alt={skill.skillName}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span
                        className={`absolute top-3 left-3 ${getCategoryColor(
                          skill.category
                        )} text-white px-3 py-1 rounded-full text-xs font-semibold`}
                      >
                        {skill.category}
                      </span>
                      <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full flex items-center gap-1">
                        <svg
                          className="w-4 h-4 text-yellow-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-semibold text-gray-700">
                          {skill.rating}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-center">
                      <h3 className="text-xl font-bold text-gray-800 text-center">
                        {skill.skillName}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 z-10"
          aria-label="Previous slide"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 z-10"
          aria-label="Next slide"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>


        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-blue-900 w-8 sm:w-10"
                  : "bg-gray-400 w-2 hover:bg-gray-600"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSwiper;
