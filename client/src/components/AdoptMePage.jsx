import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Bounce, toast } from "react-toastify";

const AdoptMePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pet = location.state?.pet;

  // ✅ Hooks at the top
  const [adopter, setAdopter] = useState({
    AdopterName: "",
    AdopterEmail: "",
    AdopterContact: "",
    AdopterAddress: "",
    AdoptionMessage: "",
    AdoptionDate: new Date().toISOString().split("T")[0],
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setAdopter({ ...adopter, [e.target.name]: e.target.value });
  };

  // Submit adoption request
  const handleSubmit = async (e) => {
    
    e.preventDefault();

    if (!pet?._id) {
      alert("Pet not found. Please go back to the explore page.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `http://localhost:3000/api/adopt/${pet._id}`,
        adopter
      );

      alert(`✅ ${response.data.message}`);
      navigate("/explore"); // redirect after submission

      toast.success(response.data.message, {
          position: "top-right",
          autoClose: 5000,
          theme: "dark",
          transition: Bounce,
        });
    } catch (error) {
      console.error(error);
      alert("❌ Error submitting adoption request");
    } finally {
      setLoading(false);
    }
  };

  // Render if pet not found
  if (!pet) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center text-gray-600">
        <p className="text-lg">
          🐾 Pet not found. Please go back to the explore page.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFB74D]/30 via-white to-[#A7F3D0]/30 flex justify-center items-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl border border-[#9CA3AF]/30">
        {/* 🐶 Pet Image */}
        <div className="w-full h-72 rounded-xl overflow-hidden mb-6">
          <img
            src={pet.petImage}
            alt={pet.petName}
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-3xl font-bold text-[#FFB74D] text-center mb-2">
          {pet.petName}
        </h2>
        <p className="text-center text-[#6B7280] text-lg mb-6 italic">
          {pet.petType} • {pet.petBreed}
        </p>

        {/* Pet Info */}
        <div className="grid grid-cols-2 gap-4 text-[#374151] mb-6">
          <div>
            <p>
              <strong>Gender:</strong> {pet.petGender}
            </p>
            <p>
              <strong>Age:</strong> {pet.petAge} years
            </p>
            <p>
              <strong>Cost:</strong> ₹{pet.petCost}
            </p>
          </div>
          <div>
            <p>
              <strong>Status:</strong> Available ✅
            </p>
          </div>
        </div>

        {/* Owner Info */}
        <div className="bg-[#A7F3D0]/30 p-4 rounded-lg border border-[#9CA3AF]/30 mb-8">
          <h3 className="text-xl font-semibold text-[#374151] mb-2">
            🧍 Pet Owner Details
          </h3>
          <p>
            <strong>Name:</strong> {pet.petOwnerName}
          </p>
          <p>
            <strong>Email:</strong> {pet.petOwnerEmail}
          </p>
          <p>
            <strong>Contact:</strong> {pet.petOwnerContact}
          </p>
          <p>
            <strong>Address:</strong> {pet.petOwnerAddress}
          </p>
        </div>

        {/* Adoption Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#FFB74D]/10 p-6 rounded-xl border border-[#9CA3AF]/30 shadow-sm"
        >
          <h3 className="text-2xl font-bold text-[#FFB74D] mb-4 text-center">
            🐾 Adopt {pet.petName}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              name="AdopterName"
              value={adopter.AdopterName}
              onChange={handleChange}
              placeholder="Your Name"
              className="p-3 rounded-lg border border-[#9CA3AF]/30 focus:ring-2 focus:ring-[#A7F3D0] outline-none"
              required
            />
            <input
              type="email"
              name="AdopterEmail"
              value={adopter.AdopterEmail}
              onChange={handleChange}
              placeholder="Your Email"
              className="p-3 rounded-lg border border-[#9CA3AF]/30 focus:ring-2 focus:ring-[#A7F3D0] outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="number"
              name="AdopterContact"
              value={adopter.AdopterContact}
              onChange={handleChange}
              placeholder="Contact Number"
              className="p-3 rounded-lg border border-[#9CA3AF]/30 focus:ring-2 focus:ring-[#A7F3D0] outline-none"
              required
            />
            <input
              type="text"
              name="AdopterAddress"
              value={adopter.AdopterAddress}
              onChange={handleChange}
              placeholder="Address"
              className="p-3 rounded-lg border border-[#9CA3AF]/30 focus:ring-2 focus:ring-[#A7F3D0] outline-none"
              required
            />
          </div>

          <textarea
            name="AdoptionMessage"
            value={adopter.AdoptionMessage}
            onChange={handleChange}
            placeholder="Why do you want to adopt this pet? 💕"
            rows="3"
            className="w-full p-3 rounded-lg border border-[#9CA3AF]/30 focus:ring-2 focus:ring-[#A7F3D0] outline-none mb-4"
          ></textarea>

          <div className="text-sm text-[#6B7280] mb-4">
            <label className="font-semibold text-[#374151] mr-2">
              Adoption Date:
            </label>
            <input
              type="date"
              name="AdoptionDate"
              value={adopter.AdoptionDate}
              onChange={handleChange}
              className="p-2 rounded-md border border-[#9CA3AF]/30 focus:ring-2 focus:ring-[#A7F3D0] outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#FFB74D] text-white py-3 rounded-lg font-semibold hover:bg-[#ffa726] transition-all shadow-md hover:shadow-xl"
          >
            {loading ? "Submitting..." : "💌 Adopt Me"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdoptMePage;
