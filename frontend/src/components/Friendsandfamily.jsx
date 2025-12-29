import React, { useEffect } from "react";
import "./friendsandfamily.css";
import { FiPhone, FiMail } from "react-icons/fi"; // ✅ React Icons

const Friendsandfamily = () => {
  useEffect(() => {
    const handleScrollAnimations = () => {
      const elements = document.querySelectorAll(
        ".ff-hero, .ff-benefits, .ff-contact"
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

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="friendsandfamily" className="friends-family-section">
      {/* ==============================
          HERO CONTENT
      =============================== */}
      <div className="ff-hero">
        <h1>Bistro De Paris Friends and Family Program</h1>
        <p>
          The Bistro De Paris Friends and Family Program is here to provide
          incredible value with a variety of exclusive benefits:
        </p>
      </div>

      {/* ==============================
          BENEFITS
      =============================== */}
      <div className="ff-benefits">
        <div className="ff-benefits-text">
          <ul>
            <li>
              <b>Complimentary Cooking Session:</b> Participate in a cooking
              session with Chef Sathya once a year.
            </li>
            <li>
              <b>Discounted Wine Dinner:</b> Access members-only wine dinner
              events at a discounted price, held once a month.
            </li>
            <li>
              <b>Kids’ Education:</b> Complimentary food science and cooking
              classes for your children.
            </li>
            <li>
              <b>Priority Booking:</b> Get reservations on special occasions
              like Christmas and Valentine’s Day.
            </li>
            <li>
              <b>Special Pricing:</b> 2 Courses $75 | 3 Courses $90.
            </li>
          </ul>
          <p className="note">
            Please note that there is an annual membership fee, which is
            non-refundable. This program is designed to enhance your dining
            experience while offering great value!
          </p>
          <button
            className="signup-btn"
            onClick={() => scrollToSection("contact")}
          >
            Sign Up Now
          </button>
        </div>
        <div className="ff-benefits-image">
          <img src="friend.png" alt="Friends and family" />
        </div>
      </div>

      {/* ==============================
          CONTACT SECTION
      =============================== */}
      <div id="contact" className="ff-contact">
        <h2>Reach Out to Us</h2>
        <div className="ff-contact-info">
          <p>
            <FiPhone className="ff-icon" /> 0403 460 385
          </p>
          <p>
            <FiMail className="ff-icon" /> manager@bistrodeparis.com.au
          </p>
        </div>
        <form className="ff-contact-form">
          <input type="text" placeholder="Name *" required />
          <input type="email" placeholder="Email *" required />
          <textarea placeholder="Message *" required></textarea>
          <input type="text" placeholder="Phone" />
          <button type="submit">Submit</button>
        </form>
      </div>
    </section>
  );
};

export default Friendsandfamily;
