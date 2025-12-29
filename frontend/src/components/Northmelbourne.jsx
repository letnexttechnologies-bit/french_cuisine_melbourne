import React, { useEffect } from "react";
import "./northmelbourne.css";

const Northmelbourne = () => {
  useEffect(() => {
    const handleScrollAnimations = () => {
      const elements = document.querySelectorAll(
        ".nm-hero, .nm-why, .nm-menu, .nm-location-contact-container"
      );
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

  return (
    
    <section id="northmelbourne" className="northmelbourne-section">
      {/* ==============================
          HERO CONTENT
      =============================== */}
      <div className="nm-hero">
        <div className="nm-text">
          <h2>Parisian Charm in North Melbourne</h2>
          <p>
            Nestled in the heart of North Melbourne, Bistro De Paris brings the
            essence of Parisian charm to the city. With a refined ambience and a
            dedication to authenticity, we offer a dining experience that
            celebrates tradition, craftsmanship, and culinary artistry.
          </p>
        </div>
        <div className="nm-image">
          <img src="/north.png" alt="Dining in North Melbourne" />
        </div>
      </div>

      {/* ==============================
          WHY VISIT US
      =============================== */}
      <div className="nm-why">
        <div className="nm-why-image">
          <img src="/north1.png" alt="Interior of Bistro De Paris" />
        </div>
        <div className="nm-why-text">
          <h2>Why Visit Us?</h2>
          <ul>
            <li>
              <strong>Timeless Atmosphere</strong>
              <p>A sophisticated space inspired by classic French bistros.</p>
            </li>
            <li>
              <strong>Locally Sourced Ingredients</strong>
              <p>Fresh, seasonal produce for an exquisite dining experience.</p>
            </li>
            <li>
              <strong>Passion for Excellence</strong>
              <p>Every dish crafted with precision and care.</p>
            </li>
          </ul>
        </div>
      </div>

      {/* ==============================
          FOOD MENU
      =============================== */}
      <div className="nm-menu">
        <h2 className="nm-menu-title">Food Menu</h2>
        <div className="nm-menu-content">
          <img src="/north3.png" alt="Food Menu" />
        </div>
      </div>
    </section>
  );
};

export default Northmelbourne;