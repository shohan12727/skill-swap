import React from "react";

const HeroSwiper = () => {
  return (
    <div className="carousel w-full">
      {/* Slide 1 */}
      <div id="slide1" className="carousel-item relative w-full flex flex-col sm:flex-row gap-2">
        <img
          src="https://i.ibb.co.com/ymgGWXh6/image.png"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <img
          src="https://i.ibb.co.com/nsN57GDy/image.png"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <img
          src="https://i.ibb.co.com/1Jdyyv37/image.png"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
          <a href="#slide4" className="btn btn-circle">❮</a>
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Slide 2 */}
      <div id="slide2" className="carousel-item relative w-full flex flex-col sm:flex-row gap-2">
        <img
          src="https://i.ibb.co.com/MxwzcsYk/image.png"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <img
          src="https://i.ibb.co.com/3y27yxn1/image.png"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <img
          src="https://i.ibb.co.com/1tyhxRXv/image.png"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Slide 3 */}
      <div id="slide3" className="carousel-item relative w-full flex flex-col sm:flex-row gap-2">
        <img
          src="https://i.ibb.co.com/RTVVvHh8/image.png"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <img
          src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <img
          src="https://i.ibb.co.com/FLB4xkYL/image.png"
          className="w-full sm:w-1/3 h-60 object-cover rounded-lg"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a>
        </div>
      </div>
    </div>
  );
};

export default HeroSwiper;
