import React from "react";

const HowWorks = () => {
  return (
    <div className="bg-white py-12">
      <div className="w-11/12 mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-[#002855]">How It Works</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-10">
          Our platform connects people who want to learn and teach valuable
          skills within their local or online community. Whether you’re
          interested in
          <span className="font-semibold">
            {" "}
            music, languages, coding, photography, or fitness
          </span>
          —you’ll find experienced providers ready to guide you.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3 text-[#002855]">
              1. Discover Skills
            </h3>
            <p className="text-gray-600 text-justify">
              Browse through diverse skill categories such as Programming,
              Cooking, Design, or Yoga. Each listing shows the provider’s
              rating, price, and available slots to help you choose easily.
            </p>
          </div>

          <div className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3 text-[#002855]">
              2. Connect & Learn
            </h3>
            <p className="text-gray-600 text-justify">
              Once you find a skill that interests you, book a session directly
              with the provider. They’ll guide you through personalized lessons
              built to match your pace and goals.
            </p>
          </div>

          <div className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-3 text-[#002855]">
              3. Rate & Grow
            </h3>
            <p className="text-gray-600 text-justify">
              After completing your session, rate your experience to help others
              make informed choices. Keep learning new skills or even start
              teaching your own.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowWorks;
