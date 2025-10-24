import React, { use } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Link } from "react-router";

const Profile = () => {
  const { user } = use(AuthContext);
  const { displayName, email, photoURL } = user;

  return (
    <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6">Profile</h2>

      <div className="flex flex-col items-center mb-6 text-center justify-center  text-2xl">
        <img
          src={photoURL}
          alt="USER"
          className="w-32 h-32 rounded-full object-cover mb-4 border-2"
          style={{ borderColor: "#002855" }}
        />
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            User Name
          </label>
          <div className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded">
            {displayName}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            User Email
          </label>
          <div className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded">
            {email}
          </div>
        </div>

       <div className="flex justify-center items-center">
         <Link
          to="/update-profile"
          className=" bg-[#002855] text-white py-2 px-4 rounded"
        >
          Update Profile
        </Link>
       </div>
      </div>
    </div>
  );
};

export default Profile;
