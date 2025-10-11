import React from 'react';
import { useNavigate } from 'react-router-dom';

const StartPage = () => {
    const navigate=useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFB74D]/20 via-white to-[#A7F3D0]/20 flex justify-center items-center p-6">
      
      {/* Main Card */}
      <div className="bg-white shadow-2xl rounded-3xl max-w-5xl w-full flex flex-col md:flex-row-reverse overflow-hidden border border-[#9CA3AF]/20">
        
        {/* Right Side - Pet Image */}
        <div className="md:w-1/2 bg-[#FFB74D]/10 flex justify-center items-center p-6">
          <img 
            src="https://imgs.search.brave.com/d4GgwQLGACTUjrdOpaINywl9AsvnDWAK-1fJ_bZ0zKo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE2LzI2LzM3LzM2/LzM2MF9GXzE2MjYz/NzM2MzBfcGNVaEFi/Y0xBUXZwYVRGUm1U/SGFsMUFvMGhKcXZt/MUYuanBn" 
            alt="Cute Pet" 
            className="rounded-2xl w-full h-full object-cover "
          />
        </div>

        {/* Left Side - Welcome Text + Buttons */}
        <div className="md:w-1/2 flex flex-col justify-center items-center text-center p-10">
          
          {/* Headline */}
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#FFB74D] mb-4 ">
            🐾 Welcome to PetConnect 
          </h1>
          
          {/* Subheading */}
          <p className="text-[#374151] text-lg md:text-xl mb-8 max-w-md">
            Find adorable pets, adopt your new best friend, and bring happiness home! 🐶🐱
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6">
            <button onClick={()=>navigate("/login")} className="bg-[#A7F3D0] hover:bg-[#8FE9BE] text-[#374151] font-bold py-3 px-8 rounded-2xl shadow-lg transition-all text-lg transform hover:-translate-y-1 hover:scale-105">
              Login
            </button>
            <button onClick={()=>navigate("/register")}className="bg-[#FFB74D] hover:bg-[#ffa726] text-white font-bold py-3 px-8 rounded-2xl shadow-lg transition-all text-lg transform hover:-translate-y-1 hover:scale-105">
              Register
            </button>
          </div>

          {/* Optional Catchy Footer */}
          <p className="mt-6 text-[#6B7280] italic">
            Bringing pets & people together, one paw at a time 🐾
          </p>
        </div>
      </div>
    </div>
  );
};

export default StartPage;
