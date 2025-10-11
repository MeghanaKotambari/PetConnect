import React, { useState } from "react";
import axios from "axios";
import { Bounce, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddPetPage = () => {
  const navigate=useNavigate();
  const [formData, setFormData] = useState({
    petName: "",
    petType: "",
    petBreed: "",
    petGender: "",
    petAge: "",
    petCost: "",
    petImage: "",
    petOwnerName: "",
    petOwnerEmail: "",
    petOwnerContact: "",
    petOwnerAddress: "",
  });

  const [uploadingImage, setUploadingImage] = useState(false);

  // 🐾 Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 🖼️ Upload Image to Cloudinary
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    const cloudData = new FormData();
    cloudData.append("file", file);
    cloudData.append("upload_preset", "crowdfunding"); // your Cloudinary preset

    try {
      const response = await fetch(
        "https://api.cloudinary.com/v1_1/dyp7pxrli/image/upload",
        {
          method: "POST",
          body: cloudData,
        }
      );
      const data = await response.json();
      setFormData((prev) => ({ ...prev, petImage: data.secure_url }));
      alert("✅ Image uploaded successfully!");
      navigate("/explore");

      toast.success(response.data.message, {
          position: "top-right",
          autoClose: 5000,
          theme: "dark",
          transition: Bounce,
        });
    } catch (error) {
      console.error("Image upload failed:", error);
      alert("❌ Image upload failed!");
    } finally {
      setUploadingImage(false);
    }
  };

  // 🐶 Submit Pet Data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/pet/createpost", formData);
      alert("🐾 Pet added successfully!");
      console.log(res.data);

      // reset form after success
      setFormData({
        petName: "",
        petType: "",
        petBreed: "",
        petGender: "",
        petAge: "",
        petCost: "",
        petImage: "",
        petOwnerName: "",
        petOwnerEmail: "",
        petOwnerContact: "",
        petOwnerAddress: "",
      });
    } catch (error) {
      console.error("Error adding pet:", error);
      alert("Failed to add pet 😿");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFDF8]">
      <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-3xl overflow-hidden w-[90%] md:w-[950px]">
        {/* Left Section */}
        <div className="flex flex-col items-center justify-center bg-[#FFB74D] text-white p-10 md:w-1/2">
          <img
            src="https://imgs.search.brave.com/gpxVspn897HgVnz12P2xUGF445UzeR5vmkOuxNs_LdE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzE2LzAxLzgxLzYx/LzM2MF9GXzE2MDE4/MTYxMThfMTJBNDRP/Z0ZNMGhXYkpXcjJs/WjdIaENrSVNnbjhl/MTUuanBn"
            alt="Pet Illustration"
            className="w-80 h-80 mb-6 rounded-2xl shadow-lg"
          />
          <h1 className="text-3xl font-bold mb-2">Add a New Pet 🐾</h1>
          <p className="text-white/90 text-center">
            Help pets find loving homes by listing them on PetConnect.
          </p>
        </div>

        {/* Right Section (Form) */}
        <div className="p-10 md:w-1/2 flex flex-col justify-center bg-[#F9FAFB]">
          <h2 className="text-2xl font-semibold text-[#374151] mb-6 text-center">
            Pet Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Grid Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "petName",
                "petType",
                "petBreed",
                "petGender",
                "petAge",
                "petCost",
                "petOwnerName",
                "petOwnerEmail",
                "petOwnerContact",
                "petOwnerAddress",
              ].map((field) => (
                <input
                  key={field}
                  type={field.includes("Age") || field.includes("Cost") ? "number" : "text"}
                  name={field}
                  placeholder={
                    field === "petType"
                      ? "Pet Type (Dog, Cat, etc.)"
                      : field.replace(/([A-Z])/g, " $1")
                  }
                  value={formData[field]}
                  onChange={handleChange}
                  className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
                  required
                />
              ))}
            </div>

            {/* Image Upload */}
            <div className="flex flex-col mt-2">
              <label className="text-sm text-gray-600 font-medium mb-1">
                Pet Image
              </label>
              <input
                type="file"
                name="petImage"
                accept="image/*"
                onChange={handleImageUpload}
                className="p-2 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
              />
              {uploadingImage && (
                <p className="text-xs text-gray-500 mt-1">Uploading image...</p>
              )}
              {formData.petImage && (
                <img
                  src={formData.petImage}
                  alt="Pet Preview"
                  className="mt-3 w-24 h-24 object-cover rounded-xl border"
                />
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={uploadingImage}
              className={`w-full ${
                uploadingImage ? "bg-gray-400" : "bg-[#FFB74D] hover:bg-[#f9a23a]"
              } text-white py-3 rounded-xl font-semibold transition-all mt-4`}
            >
              {uploadingImage ? "Uploading..." : "Add Pet"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPetPage;
