import React, { useState } from "react";
import axios from "axios";
import { Bounce, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const LoginPage = () => {
  const navigate=useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          email: formData.email,
          password: formData.password,
        },
        { withCredentials: true } // allows cookie (token) to be stored
      );

      if (response.data.success) {
        setMessage("✅ Login successful!");
        setFormData({ email: "", password: "" });
        navigate("/landing")
        toast.success(response.data.message, {
          position: "top-right",
          autoClose: 5000,
          theme: "dark",
          transition: Bounce,
        });

 

        // optional: redirect to dashboard or homepage
        // window.location.href = "/dashboard";
      } else {
        setMessage(`⚠️ ${response.data.message}`);
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("❌ Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFDF8]">
      {/* Outer container */}
      <div className="flex flex-col md:flex-row bg-white shadow-2xl rounded-3xl overflow-hidden w-[90%] md:w-[800px]">
        
        {/* Left Section (Illustration / Info) */}
        <div className="flex flex-col items-center justify-center bg-[#FFB74D] text-white p-10 md:w-1/2">
          <img
            src="https://imgs.search.brave.com/jfRu8f1WLlwqhXSKOBHnCjqCnh_v-8HptWIaD0I-SJ0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTE2/ODQ1MTA0Ni9waG90/by9jYXQtYW5kLWRv/Zy1zbGVlcGluZy1w/dXBweS1hbmQta2l0/dGVuLXNsZWVwLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1X/dWZkYXFaaGh3T1Q2/c0pGQWI2ZzctbGFW/b0JXYWY2NlhlZmlX/VXQ0NEJRPQ"
            alt="Pet Logo"
            className="w-70 h-70 mb-6"
          />
          <h1 className="text-xl font-bold mb-2">Welcome to PetConnect</h1>
          <p className="text-white/90 text-center">
            Connect with loving pets and find your furry friend today! 🐾
          </p>
        </div>

        {/* Right Section (Login Form) */}
        <div className="p-10 md:w-1/2 flex flex-col justify-center bg-[#F9FAFB]">
          <h2 className="text-2xl font-semibold text-[#374151] mb-6 text-center">
            Login to your account
          </h2>
          
          <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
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
            <button
              type="submit"
              disabled={loading}
              className="bg-[#FFB74D] hover:bg-[#f9a23a] text-white py-3 rounded-xl font-semibold transition-all"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {message && (
            <p className="text-center text-sm mt-4 text-[#374151]">{message}</p>
          )}

          <div className="text-center text-sm text-[#6B7280] mt-4">
            Don’t have an account?{" "}
            <a href="/register" className="text-[#3ec485] hover:underline">
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
