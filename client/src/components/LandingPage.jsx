import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate=useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFB74D]/20 via-white to-[#A7F3D0]/20 flex flex-col">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center py-4 px-8 bg-white shadow-2xl rounded-b-3xl">
        <div className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
            alt="PetConnect Logo"
            className="w-12 h-12 animate-bounce-slow"
          />
          <h1 className="text-2xl font-bold text-[#FFB74D] animate-pulse">PetConnect</h1>
        </div>
        {/* <div className="flex gap-6">
          <button className="bg-[#A7F3D0] hover:bg-[#8FE9BE] text-[#374151] py-3 px-6 rounded-2xl font-semibold shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
            Add Pet
          </button>
          <button className="bg-[#FFB74D] hover:bg-[#ffa726] text-white py-3 px-6 rounded-2xl font-semibold shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
            Explore Pets
          </button>
        </div> */}
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row-reverse items-center justify-center flex-grow px-8 py-16 md:py-24">
        {/* Right Side - Hero Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://imgs.search.brave.com/4gwVfpHUF_3P-fkPt-0qBS7DQl65AurPbj0NZClqsbY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTA5/NzAwOTQ4Mi9waG90/by9mdW5ueS1wb3J0/cmFpdC1vZi1wZXRz/LWlzb2xhdGVkLW9u/LXdoaXRlLWJhY2tn/cm91bmQuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPVJObDZU/djI0SGRtRGp5UHYt/R0JtWHlTYnBIay1a/OWlxUmtOcFI4aHgt/b0U9"
            alt="Hero Pet"
            className="w-72 md:w-96 drop-shadow-2xl rounded-2xl"
          />
        </div>

        {/* Left Side - Content */}
        <div className="md:w-1/2 flex flex-col justify-center items-start text-left space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#FFB74D] ">
            Find Your Perfect Pet Companion 🐶🐾
          </h2>
          <p className="text-[#374151] text-lg md:text-xl max-w-md animate-fade-in">
            Connect with adorable pets looking for a loving home. Adopt, foster, or just explore – PetConnect makes it joyful and easy!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 mt-4">
            <button onClick={()=>navigate("/add-pet")}className="bg-[#A7F3D0] hover:bg-[#8FE9BE] text-[#374151] py-3 px-8 rounded-2xl font-bold shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
              Add Pet
            </button>
            <button onClick={()=>navigate("/explore")}className="bg-[#FFB74D] hover:bg-[#ffa726] text-white py-3 px-8 rounded-2xl font-bold shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 hover:scale-105">
              Explore Pets
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 px-8 md:px-16 rounded-t-3xl shadow-inner">
        <h3 className="text-3xl font-bold text-center text-[#FFB74D] mb-12 animate-pulse">
          Why Choose PetConnect?
        </h3>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-[#FFF8EF] p-6 rounded-2xl shadow-md hover:shadow-lg transition-all animate-fade-in">
            <h4 className="text-xl font-semibold text-[#374151] mb-2">🐕 Adopt with Ease</h4>
            <p className="text-[#6B7280]">
              Discover pets nearby and adopt safely through verified owners and shelters.
            </p>
          </div>
          <div className="bg-[#FFF8EF] p-6 rounded-2xl shadow-md hover:shadow-lg transition-all animate-fade-in delay-100">
            <h4 className="text-xl font-semibold text-[#374151] mb-2">🩵 Connect & Share</h4>
            <p className="text-[#6B7280]">
              Join a community of pet lovers and share your experiences and stories.
            </p>
          </div>
          <div className="bg-[#FFF8EF] p-6 rounded-2xl shadow-md hover:shadow-lg transition-all animate-fade-in delay-200">
            <h4 className="text-xl font-semibold text-[#374151] mb-2">🏠 Give a Home</h4>
            <p className="text-[#6B7280]">
              Help homeless pets find their forever home and make a new best friend!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FFB74D] text-white text-center py-4 mt-auto rounded-t-2xl shadow-inner">
        <p>© {new Date().getFullYear()} PetConnect. All rights reserved. 🐾</p>
      </footer>
    </div>
  );
};

export default LandingPage;
