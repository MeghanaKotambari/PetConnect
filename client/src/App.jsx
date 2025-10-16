import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AddPetPage from "./components/AddPetPage";
import LandingPage from "./components/LandingPage"
import PetExplorePage from "./components/PetExplorePage";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import AdoptMePage from "./components/AdoptMePage";
import StartPage from "./components/StartPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StartPage />} />
         <Route path="/landing" element={< LandingPage/>} />
      

        <Route path="/add-pet" element={<AddPetPage />} />
        <Route path="/explore" element={<PetExplorePage />} />
        <Route path="/adopt/:id" element={<AdoptMePage />} />

      
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="*" element={<h2 className="text-center mt-10">404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
