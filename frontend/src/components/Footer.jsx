import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook } from 'react-icons/fa';
import './footer.css';
// import './northmelbourne.css'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaTimesCircle } from 'react-icons/fa';

const Footer = () => {
    return (

        <footer className="footer-section">
         {/* ==============================
                  NEW LOCATION & CONTACT SECTION
              =============================== */}
              <div className="nm-location-contact-container">
                <div className="nm-contact-info">
                  <h2>Get In Touch</h2>
                  <ul>
                    <li>
                      <span className="icon"><FaMapMarkerAlt /></span>
                      <a
                        href="https://www.google.com/maps/place/Bistro+De+Paris/@-37.801686,144.954201,17z/data=!3m1!4b1!4m6!3m5!1s0x6ad65d4d3b6f8f7f:0xc6b6b7a5e8f7a8b8!8m2!3d-37.801686!4d144.954201!16s%2Fg%2F11b6b5z_x_"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        63 Errol Street, North Melbourne,
                        <br />
                        Victoria 3051, Australia
                      </a>
                    </li>
                    <li>
                      <span className="icon"><FaPhone /></span>
                      <a href="tel:0403460385">0403 460 385</a>
                    </li>
                    <li>
                      <span className="icon"><FaEnvelope /></span>
                      <a href="mailto:manager@bistrodeparis.com.au">
                        manager@bistrodeparis.com.au
                      </a>
                    </li>
                    <li>
                      <span className="icon"><FaClock /></span>
                      <div>
                        <strong>Tue - Sat:</strong> 5:00 PM – 9:00 PM
                      </div>
                    </li>
                    <li>
                      <span className="icon"></span>
                      <div>
                        <strong>Sunday Lunch:</strong> 12:00 PM – 3:00 PM
                      </div>
                    </li>
                    <li>
                      <span className="icon"></span>
                      <div>
                        <strong>Sunday Dinner:</strong> 5:30 PM – 9:00 PM
                      </div>
                    </li>
                    <li>
                      <span className="icon"><FaTimesCircle /></span>
                      <div>
                        <strong>Monday:</strong> Closed
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="nm-map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3152.091173623041!2d144.954201!3d-37.801686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4d3b6f8f7f%3A0xc6b6b7a5e8f7a8b8!2sBistro%20De%20Paris!5e0!3m2!1sen!2sus!4v1663493774885!5m2!1sen!2sus"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bistro De Paris Location"
                  ></iframe>
                </div>
              </div>
            <div className="footer-overlay"></div>
            <div className="footer-content">

                {/* Left Section */}
                <div className="footer-logo-container">
                    <img src="/logo.png" alt="Bistro de Paris Logo" className="footer-logo" />
                    <p className="footer-tagline">Experience Authentic French Dining</p>
                </div>

                {/* Middle Section */}
                <div className="footer-links-container">
                    <ul className="footer-links">

                        <li><a href="#hero-section" >Home</a></li>
                        <li><a href="#northmelbourne">North Melbourne</a></li>
                        <li><a href="#southyarra" >South Yarra</a></li>
                        <li><a href="#cookingschool" >Cooking School Calendar</a></li>
                        <li><a href="#friendsandfamily" >Friends and Family Program</a></li>
                        <li><a href="#catering" >French Catering & Events</a></li>

                    </ul>
                </div>

                {/* Right Section */}
                <div className="footer-social-container">
                    <a href="https://www.instagram.com/bistro_deparis/" target="_blank" rel="noopener noreferrer" className="social-icon">
                        <FaInstagram size={35} />
                    </a>
                    <a href="https://www.facebook.com/p/Bistro-de-Paris-100082871485449/" target="_blank" rel="noopener noreferrer" className="social-icon">
                        <FaFacebook size={35} />
                    </a>
                </div>
            </div>
            <div className="footer-copyright-container">
                <p className="footer-copyright">
                    © 2025, Bistro De Paris. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;