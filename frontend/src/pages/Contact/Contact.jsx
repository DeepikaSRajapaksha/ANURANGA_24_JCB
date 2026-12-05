
import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demonstration only.
    // Connect this form to Laravel before production.
    console.log('Contact Form:', formData);

    alert('Thank you! Your message has been submitted.');

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="contact-page">

      {/* Hero */}
      <section className="contact-hero">
        <span className="contact-label">CONTACT US</span>

        <h1>
          Let's Talk About
          <span> Your Next Project.</span>
        </h1>

        <p>
          Have questions about our equipment or rental services?
          We'd love to hear from you. Get in touch with our team.
        </p>
      </section>

      {/* Contact Information and Form */}
      <section className="contact-main">

        <div className="contact-info">

          <span className="contact-label">GET IN TOUCH</span>

          <h2>We Are Here to Help.</h2>

          <p className="contact-info-description">
            Contact us for equipment inquiries, rental
            information, bookings or any other assistance.
          </p>

          <div className="contact-info-card">
            <div className="contact-info-icon">📞</div>
            <div>
              <h3>Phone Number</h3>
              <p>+94 XX XXX XXXX</p>
              <span>Call us for immediate assistance.</span>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">✉️</div>
            <div>
              <h3>Email Address</h3>
              <p>info@jcbrental.com</p>
              <span>Send us your inquiries anytime.</span>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">📍</div>
            <div>
              <h3>Our Location</h3>
              <p>Sri Lanka</p>
              <span>Contact us for our business location.</span>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">🕒</div>
            <div>
              <h3>Business Hours</h3>
              <p>Monday – Saturday</p>
              <span>Business hours: Please contact us.</span>
            </div>
          </div>

          <div className="contact-social">
            <h3>Let's Connect</h3>
            <a href="mailto:info@jcbrental.com">Email Us →</a>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form-container">

          <div className="contact-form-heading">
            <h2>Send Us a Message</h2>
            <p>
              Complete the form below and let us know how
              we can assist you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">

            <div className="contact-form-row">

              <div className="contact-field">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="contact-form-row">

              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject *</label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="Equipment Inquiry">
                    Equipment Inquiry
                  </option>
                  <option value="Rental Request">
                    Rental Request
                  </option>
                  <option value="Booking Support">
                    Booking Support
                  </option>
                  <option value="General Inquiry">
                    General Inquiry
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Your Message *</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Tell us how we can help..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message <span>→</span>
            </button>

            <p className="contact-form-note">
              * Required fields
            </p>

          </form>
        </div>

      </section>

      {/* FAQ */}
      <section className="contact-faq">

        <div className="contact-faq-heading">
          <span className="contact-label">COMMON QUESTIONS</span>
          <h2>Frequently Asked Questions</h2>
          <p>Some helpful information about our rental services.</p>
        </div>

        <div className="faq-grid">

          <div className="faq-item">
            <h3>How can I rent a machine?</h3>
            <p>
              Browse our equipment collection and contact
              our team or submit a rental inquiry.
            </p>
          </div>

          <div className="faq-item">
            <h3>Can I inquire about equipment availability?</h3>
            <p>
              Yes. Contact us with your preferred machine
              and rental dates to check availability.
            </p>
          </div>

          <div className="faq-item">
            <h3>Can I request a rental period?</h3>
            <p>
              Yes. Include your required rental period
              when submitting your inquiry.
            </p>
          </div>

          <div className="faq-item">
            <h3>How can I get additional information?</h3>
            <p>
              Send us a message through the contact form
              or reach out using our contact details.
            </p>
          </div>

        </div>

      </section>

      {/* Bottom CTA */}
      <section className="contact-bottom-cta">
        <div>
          <span>NEED EQUIPMENT FOR YOUR PROJECT?</span>
          <h2>Let's Get Your Project Moving.</h2>
        </div>

        <a href="/equipment">Explore Equipment →</a>
      </section>

    </div>
  );
}

export default Contact;

