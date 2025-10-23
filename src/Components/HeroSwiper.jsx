import React from "react";

const HeroSwiper = () => {
  return (
    <>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-center mt-6 drop-shadow-lg animate__animated animate__flipInX">
        Featured Skills
        <span className="block w-70 h-1 bg-[#002855] mx-auto mt-2 rounded"></span>
      </h1>

      <div className="carousel w-full my-5">
        <div id="slide1" className="carousel-item relative w-full flex gap-2">
          <img
            src="https://i.ibb.co/1tyhxRXv/image.png"
            className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
          />
          <img
            src="https://i.ibb.co/3y27yxn1/image.png"
            className="hidden sm:block w-1/3 h-60 object-cover rounded-lg"
          />
          <img
            src="https://i.ibb.co/FLB4xkYL/image.png"
            className="hidden sm:block w-1/3 h-60 object-cover rounded-lg"
          />
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a href="#slide4" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide2" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>

        <div id="slide2" className="carousel-item relative w-full flex gap-2">
          <img
            src="https://i.ibb.co/MxwzcsYk/image.png"
            className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
          />
          <img
            src="https://i.ibb.co.com/nsN57GDy/image.png"
            className="hidden sm:block w-1/3 h-60 object-cover rounded-lg"
          />
          <img
            src="https://i.ibb.co.com/ymgGWXh6/image.png"
            className="hidden sm:block w-1/3 h-60 object-cover rounded-lg"
          />
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>

        <div id="slide3" className="carousel-item relative w-full flex gap-2">
          <img
            src="https://i.ibb.co/RTVVvHh8/image.png"
            className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
          />
          <img
            src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
            className="hidden sm:block w-1/3 h-60 object-cover rounded-lg"
          />
          <img
            src="https://i.ibb.co.com/1Jdyyv37/image.png"
            className="hidden sm:block w-1/3 h-60 object-cover rounded-lg"
          />
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
            <a href="#slide2" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSwiper;
