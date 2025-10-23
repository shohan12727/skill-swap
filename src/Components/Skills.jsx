import React from "react";
import { Star, Mail, DollarSign, Clock } from "lucide-react";
import { Link } from "react-router";

const Skills = ({ skill }) => {
  const {
    skillId,
    skillName,
    providerName,
    providerEmail,
    price,
    rating,
    slotsAvailable,
    description,
    image,
    category,
  } = skill;

  return (
    <div className= "bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="relative h-48 ">
        {
          <img
            src={image}
            alt={skillName}
            className="w-full h-full object-cover"
          />
        }
        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
          {category}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800 flex-1">
            {skillName}
          </h3>
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-700">
              {rating}
            </span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{description}</p>

        <div className="mb-4 pb-4 border-b border-gray-200">
          <p className="text-sm font-semibold text-gray-700 mb-1">
            {providerName}
          </p>
          <div className="flex items-center gap-1 text-gray-500">
            <Mail className="w-3 h-3" />
            <span className="text-xs">{providerEmail}</span>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-1">
            <DollarSign className="w-5 h-5 text-green-600" />
            <span className="text-2xl font-bold text-gray-800">{price}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span className="text-sm">
              <strong>{slotsAvailable}</strong> slots left
            </span>
          </div>
        </div>

        <Link
          to={`/skills-details/${skillId}`}
          className="w-full bg-[#002855] btn text-white font-semibold py-3 rounded-lg"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default Skills;
