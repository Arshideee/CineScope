import React from "react";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top container py-5">
        <div className="row g-4">
          {/* Brand & Description */}
          <div className="col-12 col-md-4">
            <h2 className="footer-logo">CineScope</h2>
            <p className="footer-desc">
              Discover the ultimate destination for movie lovers with authentic reviews, in-depth analysis, and honest ratings on the latest blockbusters and timeless classics.
            </p>
          </div>

          {/* Popular Categories */}
          <div className="col-6 col-md-2">
            <h5>Popular Categories</h5>
            <ul className="footer-links">
              <li><a href="#">Action</a></li>
              <li><a href="#">Comedy</a></li>
              <li><a href="#">Drama</a></li>
              <li><a href="#">Horror</a></li>
              <li><a href="#">Editor's Picks</a></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="col-6 col-md-2">
            <h5>Useful Links</h5>
            <ul className="footer-links">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">My Account</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-12 col-md-4">
            <h5>Get In Touch</h5>
            <div className="footer-social mt-3">
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
              <a href="#" className="social-icon"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom text-center py-3">
        <small>© 2024 CineScope. All rights reserved. Unauthorized use of content is strictly prohibited.</small>
      </div>
    </footer>
  );
}
