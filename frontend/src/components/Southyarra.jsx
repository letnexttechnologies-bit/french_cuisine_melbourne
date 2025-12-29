import React, { useEffect } from "react";
import './southyarra.css'
const Southyarra = () => {
  useEffect(() => {
    const handleScrollAnimations = () => {
      const elements = document.querySelectorAll(
        ".sy-hero, .sy-special"
      );
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          el.classList.add("animate");
        }
      });
    };

    window.addEventListener("scroll", handleScrollAnimations);
    handleScrollAnimations();

    return () =>
      window.removeEventListener("scroll", handleScrollAnimations);
  }, []);

  return (
   <section id="southyarra" className="southyarra-section">
        {/* ==============================
            HERO SECTION
        =============================== */}
        <div className="sy-hero">
          <div className="sy-text">
            <h2>Authentic French Dining in South Yarra</h2>
            <p>
              Located in the vibrant heart of South Yarra, Bistro De Paris brings
              the essence of French sophistication to this lively neighborhood.
              With an inviting atmosphere and a passion for culinary excellence,
              we offer an unforgettable dining experience that blends tradition
              with modern refinement.
            </p>
          </div>
          <div className="sy-image">
            <img src="/south.png" alt="French Dining in South Yarra" />
          </div>
        </div>

        {/* ==============================
            WHAT MAKES US SPECIAL
        =============================== */}
        <div className="sy-special">
          <div className="sy-special-image">
            <img src="/south2.png" alt="South Yarra Bistro Interior" />
          </div>
          <div className="sy-special-text">
            <h2>What Makes Us Special?</h2>
            <div className="special-card">
              <h4>✨ Charming Ambiance</h4>
              <p>A refined setting inspired by Parisian bistros.</p>
            </div>
            <div className="special-card">
              <h4>🌿 Seasonal Delights</h4>
              <p>Fresh, locally sourced ingredients crafted into exquisite dishes.</p>
            </div>
            <div className="special-card">
              <h4>🍷 A Culinary Escape</h4>
              <p>Immerse yourself in the flavors of France.</p>
            </div>
          </div>
        </div>
      </section>
  );
};

export default Southyarra;
