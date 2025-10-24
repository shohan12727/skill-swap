import React, { use, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router";

const UpdateProfile = () => {
  const { user, userUpdate, setUser } = use(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    displayName: "",
    photoURL: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError("");
    setSuccess("");
  };

  const handleUpdateProfile = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (!formData.displayName.trim() && !formData.photoURL.trim()) {
        setError("Please enter at least one field to update");
        setLoading(false);
        return;
      }

      const updateData = {};
      if (formData.displayName.trim()) {
        updateData.displayName = formData.displayName;
      }
      if (formData.photoURL.trim()) {
        updateData.photoURL = formData.photoURL;
      }

      await userUpdate(updateData);

      setUser({
        ...user,
        ...updateData
      });

      setSuccess("Profile updated successfully!");
      setTimeout(() => {
        navigate("/profile");
      }, 500);
    } catch (err) {
      setError(err.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/profile");
  };

  return (
    <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6">Update Profile</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            User Name
          </label>
          <input
            type="text"
            name="displayName"
            value={formData.displayName}
            onChange={handleInputChange}
            placeholder="Enter new name"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#002855]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Photo URL
          </label>
          <input
            type="url"
            name="photoURL"
            value={formData.photoURL}
            onChange={handleInputChange}
            placeholder="Enter your photo URL"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#002855]"
          />
        </div>

        {error && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {success}
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleUpdateProfile}
            disabled={loading}
            className="flex-1 bg-[#002855] text-white py-2 px-4 rounded hover:bg-[#003366] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;