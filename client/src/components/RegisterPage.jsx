import React, { useState } from "react";
import axios from "axios";
import { Bounce, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate=useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setMessage("⚠️ Passwords do not match!");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        },
        { withCredentials: true }
      );

      if (response.data.success) {
        setMessage("✅ Registered successfully!");
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
        navigate("/login");
        toast.success(response.data.message, {
          position: "top-right",
          autoClose: 5000,
          theme: "dark",
          transition: Bounce,
        });
      } else {
        setMessage(`⚠️ ${response.data.message}`);
      }
    } catch (error) {
      console.error("Registration error:", error);
      setMessage("❌ Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFDF8]">
      <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-3xl overflow-hidden w-[90%] md:w-[850px]">
        
        {/* Left Section */}
        <div className="flex flex-col items-center justify-center bg-[#FFB74D] text-white p-10 md:w-1/2">
          <img
            src="https://imgs.search.brave.com/YDJWLVHMg4BzJj58Z4bYT96MBvF6oPEMV7bp4vcqLac/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTIw/NjIwMDM5Ni9waG90/by9wb3J0cmFpdC1v/Zi1hLWN1dGUteW91/bmctc21hbGwtZG9n/LWxvb2tpbmctYXQt/dGhlLWNhbWVyYS13/aXRoLWEteWVsbG93/LXNjYXJmLWNvdmVy/aW5nLWhpbS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9Z0tf/NFBFNzhnV2U1dE9B/MGJLN1ZrTHZxcUEt/d2p6eVpOUG1ZV2E3/SERsQT0"
            alt="Pet Logo"
            className="w-50 h-50 mb-6"
          />
          <h1 className="text-3xl font-bold mb-2">Join PetConnect</h1>
          <p className="text-white/90 text-center">
            Create your account and start your journey of connecting with adorable pets 🐾
          </p>
        </div>

        {/* Right Section */}
        <div className="p-10 md:w-1/2 flex flex-col justify-center bg-[#F9FAFB]">
          <h2 className="text-2xl font-semibold text-[#374151] mb-6 text-center">
            Create an Account
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="p-3 rounded-xl border border-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="p-3 rounded-xl border border-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="p-3 rounded-xl border border-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="p-3 rounded-xl border border-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-[#FFB74D] hover:bg-[#f9a23a] text-white py-3 rounded-xl font-semibold transition-all"
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          {message && (
            <p className="text-center text-sm mt-4 text-[#374151]">{message}</p>
          )}

          <div className="text-center text-sm text-[#6B7280] mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-[#3ec485] hover:underline">
              Login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
