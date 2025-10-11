import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PetExplorePage = () => {
  
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/pet/getallposts");
        setPets(response.data.pets || []);
      } catch (error) {
        console.error("Error fetching pets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  const handleViewDetails = (pet) => {
    navigate(`/adopt/${pet._id}`, { state: { pet } });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex flex-col items-center py-10 px-6">
      <h1 className="text-4xl font-bold text-[#374151] mb-6 text-center">
        🐾 Explore Adorable Pets
      </h1>
      <p className="text-[#6B7280] text-center mb-10 max-w-xl">
        Discover lovely companions waiting for their forever homes.  
        Adopt a pet, spread love, and change a life today! ❤️
      </p>

      {loading ? (
        <p className="text-[#9CA3AF] text-lg font-medium text-center">
          Loading pets... 🐶🐱
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-6xl">
          {pets.length > 0 ? (
            pets.map((pet) => (
              <div
                key={pet._id}
                className="bg-white shadow-xl rounded-3xl overflow-hidden transform transition-all hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
                onClick={() => handleViewDetails(pet)}
              >
                <img
                  src={pet.petImage}
                  alt={pet.petName}
                  className="h-48 w-full object-cover"
                />
                <div className="p-5 flex flex-col">
                  <h2 className="text-2xl font-semibold text-[#374151] mb-2">
                    {pet.petName}
                  </h2>
                  <p className="text-[#6B7280] text-sm mb-2">
                    {pet.petType} • {pet.petBreed} • {pet.petGender}
                  </p>
                  <p className="text-[#374151] font-medium mb-2">
                    Age: {pet.petAge} yrs
                  </p>
                  <p className="text-[#FFB74D] font-semibold mb-3">
                    ₹{pet.petCost}
                  </p>
                  <div className="text-sm text-[#6B7280] mb-3">
                    <p>👤 {pet.petOwnerName}</p>
                    <p>📍 {pet.petOwnerAddress}</p>
                  </div>
                  <button className="mt-auto bg-[#A7F3D0] text-[#374151] font-semibold py-2 rounded-xl hover:bg-[#8FE9BE] transition-all">
                    View Details
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-[#9CA3AF] text-lg font-medium text-center col-span-full">
              No pets available right now 😿
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PetExplorePage;
