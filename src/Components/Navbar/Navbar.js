import React from "react";

const Navbar = () => {
  return (
    <header className="flex justify-between items-center pa3 bg-green white">
      <h1 className="f3 b">Logo</h1>
      <ul className="list flex ma0 pa0">
        <li className="mh2">
          <button className="bg-transparent bn white pointer dim">Home</button>
        </li>
        <li className="mh2">
          <button className="bg-transparent bn white pointer dim">About</button>
        </li>
        <li className="mh2">
          <button className="bg-transparent bn white pointer dim">Card</button>
        </li>
        <li className="mh2">
          <button className="bg-transparent bn white pointer dim">Contact</button>
        </li>
        <li className="mh2">
          <button className="bg-transparent bn white pointer dim">Product</button>
        </li>
      </ul>
    </header>
  );
};

export default Navbar;
