import React, { useContext } from "react";
import Home from "./pages/Home";
import BuyCredits from "./pages/BuyCredits";
import Result from "./pages/Result";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./components/Login";
import { AppContext } from "./context/AppContex";

function App() {
  const { showLogin } = useContext(AppContext);

  return (
    <div className="px-4 sm:px-10 md:px-20 lg:px-28 xl:px-60 2xl:px-80 min-h-screen bg-linear-to-b from-teal-50 to-orange-50">
      <Navbar />

      {showLogin && <Login />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<BuyCredits />} />
        <Route path="/result" element={<Result />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;