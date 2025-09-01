import React from "react";
import { FaLaptopCode, FaChartLine, FaCogs } from "react-icons/fa"; // import icons

const Products = () => {
  return (
    <section className="cards pa5 bg-light-gray tc">
      <h2 className="f2 b mb4 fade-in-up">Our Courses</h2>
      <div className="flex flex-wrap justify-center">
        
        {/* Card 1 */}
        <div className="card bg-white br3 pa4 ma3 shadow-4 w-30 grow fade-in-up delay-1">
          <FaLaptopCode className="green f1 mb3" />
          <h3 className="f3 green b">Web Development</h3>
          <p className="f5 gray">
            Learn to build modern websites using HTML, CSS, JavaScript, React, and PHP.
          </p>
        </div>

        {/* Card 2 */}
        <div className="card bg-white br3 pa4 ma3 shadow-4 w-30 grow fade-in-up delay-2">
          <FaChartLine className="green f1 mb3" />
          <h3 className="f3 green b">Data Science</h3>
          <p className="f5 gray">
            Explore data analysis, Python, and AI tools to uncover insights and trends.
          </p>
        </div>

        {/* Card 3 */}
        <div className="card bg-white br3 pa4 ma3 shadow-4 w-30 grow fade-in-up delay-3">
          <FaCogs className="green f1 mb3" />
          <h3 className="f3 green b">Software Engineering</h3>
          <p className="f5 gray">
            Master coding principles, software design, and engineering best practices.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Products;

