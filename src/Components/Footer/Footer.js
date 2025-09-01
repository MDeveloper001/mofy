import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark-gray white pv4 ph3 tc">
      <p className="f6">© {new Date().getFullYear()} Mofy Academy. All Rights Reserved.</p>
      <div className="mt3">
        <a href="#home" className="link dim white dib mh2">
          Home
        </a>
        <a href="#about" className="link dim white dib mh2">
          About
        </a>
        <a href="#products" className="link dim white dib mh2">
          Products
        </a>
        <a href="#contact" className="link dim white dib mh2">
          Contact
        </a>
      </div>
    </footer>
  );
};

export default Footer;
