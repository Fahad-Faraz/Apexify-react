import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

// Pages
import Home from "./Pages/Home";
import AboutUs from "./Pages/AboutUs";
import Services from "./Pages/Services";
import Projects from "./Pages/Projects";
import ContactUs from "./Pages/ContactUs";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home page shows all sections scrollable */}
        <Route path="/" element={<Home />} />

        {/* Separate pages for direct navigation */}
        <Route path="/aboutUs" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contactUs" element={<ContactUs />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
