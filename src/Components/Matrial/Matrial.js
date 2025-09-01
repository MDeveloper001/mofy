import React from "react";
import product1 from "../../Images/product1.jpg";
import product2 from "../../Images/product2.jpg";
import product3 from "../../Images/product3.jpg";


const Matrial = () => {
  return (
    <section className="pa5 bg-light-gray">
      <h2 className="tc f2">Our Work Materials</h2>
      <div className="flex flex-wrap justify-center mt4">
        
        {/* Material 1 */}
        <div className="bg-white pa3 ma3 br3 shadow-4 w5 tc grow">
          <img src={product1} alt="Product 1" className="br2 mb3" width="200" />
          <h3 className="f4">Material 1</h3>
          <p className="gray">High-quality durable material.</p>
        </div>
        
        {/* Material 2 */}
        <div className="bg-white pa3 ma3 br3 shadow-4 w5 tc grow">
          <img src={product2} alt="Product 2" className="br2 mb3" width="200" />
          <h3 className="f4">Material 2</h3>
          <p className="gray">Eco-friendly and affordable.</p>
        </div>
        
        {/* Material 3 */}
        <div className="bg-white pa3 ma3 br3 shadow-4 w5 tc grow">
          <img src={product3} alt="Product 3" className="br2 mb3" width="200" />
          <h3 className="f4">Material 3</h3>
          <p className="gray">Perfect for professional use.</p>
        </div>
      
      </div>
    </section>
  );
};

export default Matrial;

