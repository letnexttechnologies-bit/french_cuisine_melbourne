import React from "react";
import "./cookingschool.css";

const Cookingschool = () => {
  return (
    <section id="cookingschool" className="cookingschool-section">
        {/* ==============================
            HERO CONTENT
        =============================== */}
        <div className="cs-hero">
          <h2>Bistro De Paris Cooking Experience</h2>
          <h3>Cooking, Creating, & Capturing</h3>
          <div className="cs-hero-images">
            <img src="/school.png" alt="Cooking class dish 1" />
            <img src="/school1.png" alt="Cooking class dish 2" />
            <img src="/school2.png" alt="Cooking class dish 3" />
          </div>
        </div>

        {/* ==============================
            MASTERCLASS CARDS
        =============================== */}
        <div className="cs-classes">
          <div className="cs-card">
            <h3>Soufflé Master Class</h3>
            <p>
              A Culinary Journey to Fluffy Perfection! <br />
              Welcome, aspiring souffle masters! Today, we embark on a delicious
              journey to conquer the art of the souffle. Get ready to impress your
              friends and family with two incredible variations: the savoury
              Twice-Baked Cheese Soufflé with Roquefort Sauce and the decadent
              Valrhona Chocolate Soufflé with Vanilla Bean Ice Cream.
            </p>
            <p>
              <strong>On the menu:</strong> Twice-Baked Cheese Soufflé with
              Roquefort Sauce. This savoury masterpiece combines the sharp tang of
              Roquefort cheese with a fluffy, cheesy base. Double baking creates a
              delightfully crispy exterior, making each bite an explosion of
              flavour and texture.
            </p>
            <p>
              Valrhona Chocolate Soufflé with Vanilla Bean Ice Cream: Prepare to
              be enchanted by the rich, intense chocolate flavour of Valrhona
              chocolate, beautifully contrasted with the cool, creamy sweetness of
              vanilla bean ice cream.
            </p>
            <button className="cs-btn">Book Now</button>
          </div>

          <div className="cs-card">
            <h3>Seafood Master Class</h3>
            <p>
              This masterclass is all about celebrating the ocean’s bounty at its
              finest. Highlighting the natural flavours of the freshest salmon and
              John Dory, paired with nutty Beurre Noisette sauce. Unlock the
              secrets to seafood cooking that lets those incredible flavours
              shine.
            </p>
            <button className="cs-btn">Book Now</button>
          </div>

          <div className="cs-card">
            <h3>Steak and Mouth Watering Sauces</h3>
            <p>
              A great sauce can make or break a dish. Learn the secrets behind
              Sauce Béarnaise, Peppercorn Sauce, and Red Wine Jus. Elevate your
              cooking with bold flavours and classic French technique.
            </p>
            <button className="cs-btn">Book Now</button>
          </div>

          <div className="cs-card">
            <h3>Pasta and Risotto Masterclass</h3>
            <p>
              Transform simple ingredients into culinary masterpieces. Learn
              kneading, shaping, and saucing fresh pasta, and unlock the secrets
              to creamy, perfectly cooked risotto. Time to unleash your inner
              Italian chef!
            </p>
            <button className="cs-btn">Book Now</button>
          </div>

          <div className="cs-card">
            <h3>Kids Baking Masterclass</h3>
            <p>
              A fun adventure for young bakers! Whip up chocolate cookies, make
              homemade Nutella, and decorate colourful cupcakes. A sweet and
              creative journey for kids!
            </p>
            <button className="cs-btn">Book Now</button>
          </div>

          <div className="cs-card">
            <h3>Sunday Roast Masterclass</h3>
            <p>
              Learn how to prepare a classic Sunday roast with all the trimmings.
              A delicious experience focusing on perfect cooking techniques and
              presentation.
            </p>
            <button className="cs-btn">Book Now</button>
          </div>
        </div>
      </section>
  );
};

export default Cookingschool;
