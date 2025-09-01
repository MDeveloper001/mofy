import React from "react";

const Contect = () => {
  return (
    <section className="contact pa5 bg-green white tc">
      {/* Contact Section */}
      <h2 className="f2 b mb4 fade-in-up">Contact Us</h2>
      <p className="f4 mb4 fade-in-up delay-1">
        Got questions? We’d love to hear from you. Fill out the form below 👇
      </p>

      <form className="mw6 center tl">
        {/* Name Field */}
        <div className="mb3 fade-in-up delay-1">
          <label className="db mb2 f5 b">Name</label>
          <input 
            type="text" 
            placeholder="Your name" 
            className="pa3 input-reset ba br3 w-100"
          />
        </div>

        {/* Email Field */}
        <div className="mb3 fade-in-up delay-2">
          <label className="db mb2 f5 b">Email</label>
          <input 
            type="email" 
            placeholder="you@example.com" 
            className="pa3 input-reset ba br3 w-100"
          />
        </div>

        {/* Message Field */}
        <div className="mb3 fade-in-up delay-3">
          <label className="db mb2 f5 b">Message</label>
          <textarea 
            placeholder="Type your message..." 
            className="pa3 input-reset ba br3 w-100 h4"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="pa3 bg-white green br3 b pointer grow fade-in-up delay-4"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contect;
