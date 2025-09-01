import React from "react";
import { FaLaptopCode, FaChartLine, FaCogs } from "react-icons/fa"; 
import "./App.css";
import "tachyons";

// Components
import Navbar from "./Components/Navbar/Navbar.js";
import Home from "./Components/Home/Home.js";
import About from "./Components/About/About.js";
import Matrial from "./Components/Matrial/Matrial.js";  // ✅ fixed spelling
import Contect from "./Components/Contect/Contect.js";
import Footer from "./Components/Footer/Footer.js";


<div className="tc mt4">
  <FaLaptopCode size={40} className="ma3" />
  <FaChartLine size={40} className="ma3" />
  <FaCogs size={40} className="ma3" />
</div>

function App() {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Sections */}
      <Home />
      <About />
      <Matrial />
      <Contect />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
