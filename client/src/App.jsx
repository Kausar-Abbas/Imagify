import React from "react";
import Home from "./pages/Home";
import BuyCredits from "./pages/BuyCredits";
import Result from "./pages/Result";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div className="px-4 sm:px-10 md:px-20 lg:px-28 xl:px-60 2xl:px-80 min-h-screen bg-linear-to-b from-teal-50 to-orange-50">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy-credits" element={<BuyCredits />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </div>
  );
}

export default App;
