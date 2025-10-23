import React from "react";
import { Star, Mail, User, Calendar, DollarSign } from "lucide-react";
import SkillDetailsForm from "./SkillDetailsForm";

const SkillsDetailsCard = ({ allSkill }) => {
  const {
    category,
    description,
    image,
    price,
    providerEmail,
    providerName,
    rating,
    skillName,
    slotsAvailable,
  } = allSkill;

  return (
    <>
      <div className="w-11/12 my-6 mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="relative h-60 w-full md:w-1/2 mx-auto rounded-md overflow-hidden ">
          <img
            src={image}
            alt={skillName}
            className="w-full h-full object-fit opacity-95"
          />
          <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-gray-700 shadow-md">
            {category}
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl font-bold text-gray-800">{skillName}</h2>
            <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-lg">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-gray-700">{rating}</span>
            </div>
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <User className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-xs text-gray-500">Provider</p>
                <p className="font-semibold text-gray-800">{providerName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Mail className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-xs text-gray-500">Contact</p>
                <p className="font-semibold text-gray-800 text-sm truncate">
                  {providerEmail}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <DollarSign className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-xs text-gray-500">Price</p>
                <p className="font-semibold text-gray-800">${price}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Calendar className="w-5 h-5 text-orange-500" />
              <div>
                <p className="text-xs text-gray-500">Availability</p>
                <p className="font-semibold text-gray-800">
                  {slotsAvailable} slots available
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <SkillDetailsForm></SkillDetailsForm>
      </div>
    </>
  );
};

export default SkillsDetailsCard;
