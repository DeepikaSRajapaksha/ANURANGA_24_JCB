
import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>
            JCB<span> RENTAL</span>
          </h2>
          <p>
            Your trusted partner for reliable construction
            equipment rentals. Making every project easier,
            faster, and more efficient.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/dashboard">Dashboard</a>
          <a href="/rentals">Rentals</a>
          <a href="/equipment">Equipment</a>
          <a href="/customers">Customers</a>
        </div>

        <div className="footer-support">
          <h3>Support</h3>
          <a href="/profile">My Profile</a>
          <a href="/settings">Settings</a>
          <a href="mailto:support@j cbrental.com">
            Contact Support
          </a>
        </div>

        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>Reliable Equipment. Reliable Service.</p>
          <p>Professional rental management for your business.</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} JCB Rental Management.
          All rights reserved.
        </p>

        <p className="footer-tagline">
          Built for Better Project Management.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
