import React, { useState } from "react";
import Northmelbourne from "./Northmelbourne";
import Southyarra from "./Southyarra";
import "./home.css";
import Cookingschool from "./Cookingschool";
import Friendsandfamily from "./Friendsandfamily";
import Catering from "./Catering";
const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    
    <div className="app-container">
      {/* ==============================
          NAVIGATION BAR
      ============================== */}
      <header className="main-header">
        <img src="/logo.png" alt="Bistro De Paris Logo" className="logo" />

        <button className="menu-toggle" onClick={toggleMenu}>
          ☰
        </button>

        <nav className={`nav-bar ${isMenuOpen ? "active" : ""}`}>
          <ul>
            <li>
              <a href="#hero-section" onClick={toggleMenu}>
                Home
              </a>
            </li>
            <li>
              <a href="#northmelbourne" onClick={toggleMenu}>
                North Melbourne
              </a>
            </li>
            <li>
              <a href="#southyarra" onClick={toggleMenu}>
                South Yarra
              </a>
            </li>
            <li>
              <a href="#cookingschool" onClick={toggleMenu}>
                Cooking School Calendar
              </a>
            </li>
            <li>
              <a href="#friendsandfamily" onClick={toggleMenu}>
                Friends and Family Program
              </a>
            </li>
            <li>
              <a href="#catering" onClick={toggleMenu}>
                French Catering & Events
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* ==============================
          HOME PAGE CONTENT
      ============================== */}
      <main id="hero-section" className="hero-section">
        <div className="hero-content">
          <h2>
            Experience Authentic Parisian <br /> Dining in Melbourne
          </h2>
          <p>
            Savour Classic French Flavours Crafted by Michelin-Trained Chef in an
            Elegant Setting
          </p>
          <button className="book-now-button">Book Now</button>
        </div>
      </main>

      <section className="about-us-section">
        <div className="about-us-content">
          <div className="text-container">
            <h2>A Refined Taste of France</h2>
            <p>
              At Bistro De Paris, we honour French culinary traditions with the
              finest Australian produce. Our menus blend classic techniques with
              locally sourced meats and seafood, creating an authentic and elegant
              bistro experience in Melbourne.
            </p>
          </div>
          <div className="image-container">
            <img
              src="/section.png"
              alt="A refined dish"
              className="about-us-image"
            />
          </div>
        </div>
      </section>

      <section className="chef-section">
        <div className="chef-content">
          <div className="chef-text-container">
            <h2>Meet Chef Sathya Ramalingam</h2>
            <p>
              Trained in Michelin-starred restaurants in London, Chef Sathya honed
              his skills under celebrity chefs Anthony Demetree and Emmanuel
              Bonneau at Arbutus, Wild Honey, and London Hilton on Park Lane. His
              creations go beyond tradition, offering dishes that carry deep
              personal meaning – inviting diners to experience his passion through
              Bistro De Paris.
            </p>
          </div>
          <div className="chef-image-container">
            <img
              src="/section6.png"
              alt="Chef Sathya Ramalingam"
              className="chef-image"
            />
          </div>
        </div>
      </section>

      <section className="menu-section">
        <div className="menu-content">
          <div className="menu-text-container">
            <h2>
              À La Carte Selection Featuring <br /> French Classics
            </h2>
            <ul>
              <li>Escargots</li>
              <li>Cheese Soufflé</li>
              <li>French Onion Soup</li>
              <li>Traditional Bouillabaisse</li>
              <li>Steak with Béarnaise Sauce</li>
            </ul>
          </div>
          <div className="menu-image-container">
            <img
              src="/section2.png"
              alt="Menu dish"
              className="menu-image-1"
            />
            <img
              src="/section3.png"
              alt="Menu dish 2"
              className="menu-image-2"
            />
          </div>
        </div>
      </section>

      <section className="gift-cards-section">
        <div className="gift-cards-content">
          <div className="gift-cards-text-container">
            <h2>Gift Cards Available</h2>
            <p>Share the joy of fine dining</p>
            <button className="purchase-button">Purchase a Gift Card</button>
          </div>
          <div className="gift-cards-image-container">
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <img src="/section4.png" alt="Gift Card Front" />
                </div>
                <div className="flip-card-back">
                  <img src="/section5.png" alt="Gift Card Back" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          NORTH MELBOURNE SECTION
      ============================== */}
      <Northmelbourne />
      <Southyarra/>
      <Cookingschool/>
      <Friendsandfamily/>
      <Catering/>
    </div>
  );
};

export default Home;
