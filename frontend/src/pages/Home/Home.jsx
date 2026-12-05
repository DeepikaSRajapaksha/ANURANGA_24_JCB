
import React from 'react';
import './Home.css';

function Home() {
  const services = [
    {
      icon: '🚜',
      title: 'Equipment Rental',
      description:
        'Explore our range of reliable construction equipment for your project needs.',
    },
    {
      icon: '📋',
      title: 'Easy Booking',
      description:
        'Manage rental requests and bookings through a simple and convenient process.',
    },
    {
      icon: '🛠️',
      title: 'Reliable Support',
      description:
        'Get assistance and support to keep your construction projects moving.',
    },
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            CONSTRUCTION EQUIPMENT RENTAL
          </span>

          <h1>
            Power Your Projects.
            <span> Build Without Limits.</span>
          </h1>

          <p>
            Find the right construction equipment for your
            next project. Reliable machines, flexible rental
            solutions, and easy management all in one place.
          </p>

          <div className="hero-buttons">
            <a href="/equipment" className="btn-primary">
              Explore Equipment <span>→</span>
            </a>

            <a href="/rentals" className="btn-secondary">
              View Rentals
            </a>
          </div>

          <div className="hero-features">
            <span>✓ Quality Equipment</span>
            <span>✓ Easy Management</span>
            <span>✓ Reliable Service</span>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-overlay"></div>
          <div className="hero-image-caption">
            <span>BUILT FOR EVERY CHALLENGE</span>
            <h3>Get the Job Done Right.</h3>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="section-heading">
          <span className="section-label">WELCOME TO JCB RENTAL</span>

          <h2>
            Your Project Deserves
            <span> The Right Equipment.</span>
          </h2>

          <p>
            We make construction equipment rental easier.
            Discover equipment, manage bookings, and keep
            your projects organized with our rental platform.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <span className="service-arrow">→</span>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div>
          <span>READY TO GET STARTED?</span>
          <h2>Let's Build Something Great.</h2>
          <p>
            Find the equipment you need and take your
            next construction project forward.
          </p>
        </div>

        <a href="/equipment" className="cta-button">
          Find Equipment <span>→</span>
        </a>
      </section>

    </div>
  );
}

export default Home;
