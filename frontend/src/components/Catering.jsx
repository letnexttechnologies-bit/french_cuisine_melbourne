import React, { useEffect } from "react";
import "./catering.css";

const Catering = () => {
  useEffect(() => {
    // Handle scroll animations
    const handleScrollAnimations = () => {
      const elements = document.querySelectorAll(".catering-hero, .catering-content");
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          el.classList.add("animate");
        }
      });
    };

    window.addEventListener("scroll", handleScrollAnimations);
    handleScrollAnimations(); // Trigger on initial load

    return () => window.removeEventListener("scroll", handleScrollAnimations);
  }, []);

  const handleVisitWebsite = () => {
    window.open("https://frenchcateringevents.com", "_blank");
  };

  return (
    <section id="catering" className="catering-section">
      <div className="catering-hero">
        <h1>Welcome to the French Catering and Events</h1>
        <p>Experience the art of French culinary excellence for your special occasions</p>
      </div>
      
      <div className="catering-content">
        <div className="catering-text">
          <p>
            Let us bring the authentic flavors of France to your next event. Our expert chefs 
            create exquisite dishes using traditional techniques and the finest ingredients.
          </p>
          <p>
            From intimate gatherings to grand celebrations, we offer customized menus 
            that will impress your guests and create unforgettable memories.
          </p>
          <button className="catering-btn" onClick={handleVisitWebsite}>
            Visit Our Catering Website
          </button>
        </div>
        
        <div className="catering-image">
          <img 
            src="https://images.unsplash.com/photo-1586016413664-864c0dd76f53?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80" 
            alt="French Catering Presentation"
          />
        </div>
      </div>
    </section>
  );
};

export default Catering;