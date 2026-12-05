
import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      icon: '🚜',
      number: '01',
      title: 'Construction Equipment Rental',
      description:
        'Rent reliable construction machinery for excavation, earthmoving, loading and other project requirements.',
      features: ['Flexible rental periods', 'Quality machinery', 'Multiple equipment options'],
    },
    {
      icon: '📅',
      number: '02',
      title: 'Easy Rental Booking',
      description:
        'Find suitable equipment and submit rental requests through a simple and convenient booking process.',
      features: ['Simple booking process', 'Rental request management', 'Booking updates'],
    },
    {
      icon: '🛠️',
      number: '03',
      title: 'Equipment Maintenance',
      description:
        'Support equipment reliability through regular maintenance coordination and machinery condition monitoring.',
      features: ['Maintenance coordination', 'Equipment inspections', 'Service records'],
    },
    {
      icon: '👷',
      number: '04',
      title: 'Project Equipment Solutions',
      description:
        'Choose suitable machinery based on your construction activities and project requirements.',
      features: ['Project-based equipment selection', 'Flexible solutions', 'Equipment guidance'],
    },
    {
      icon: '📋',
      number: '05',
      title: 'Rental Management',
      description:
        'Keep rental activities organized with booking records, equipment availability and rental information.',
      features: ['Rental tracking', 'Availability management', 'Organized records'],
    },
    {
      icon: '🤝',
      number: '06',
      title: 'Customer Support',
      description:
        'Get assistance with equipment inquiries, rental requests and general service-related questions.',
      features: ['Rental inquiries', 'Booking assistance', 'Customer communication'],
    },
  ];

  return (
    <div className="services-page">

      {/* Hero Section */}
      <section className="services-hero">
        <div className="services-hero-content">
          <span className="services-label">WHAT WE OFFER</span>

          <h1>
            Complete Solutions
            <span> For Your Construction Needs.</span>
          </h1>

          <p>
            From reliable equipment rentals to convenient
            rental management, we provide solutions to
            support your construction projects.
          </p>

          <a href="#our-services" className="services-hero-btn">
            Explore Our Services →
          </a>
        </div>

        <div className="services-hero-image">
          <div className="services-image-caption">
            <span>POWERING YOUR PROJECTS</span>
            <h3>Reliable Equipment. Better Results.</h3>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-list-section" id="our-services">

        <div className="services-heading">
          <span className="services-label">OUR SERVICES</span>

          <h2>
            How We Can <span>Help You.</span>
          </h2>

          <p>
            Explore our services designed to make equipment
            rental and project management easier.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-item-card" key={service.number}>

              <div className="service-card-top">
                <div className="service-item-icon">
                  {service.icon}
                </div>

                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <h3>{service.title}</h3>

              <p className="service-description">
                {service.description}
              </p>

              <div className="service-features">
                {service.features.map((feature, index) => (
                  <div key={index}>
                    <span>✓</span>
                    {feature}
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="services-benefits">
        <div className="benefits-content">
          <span className="services-label">OUR COMMITMENT</span>

          <h2>
            Making Equipment Rental
            <span> Simple and Convenient.</span>
          </h2>

          <p>
            We focus on providing an organized rental
            experience that helps customers find suitable
            machinery and manage their equipment needs.
          </p>

          <a href="/contact" className="benefits-btn">
            Talk to Our Team →
          </a>
        </div>

        <div className="benefits-list">
          <div className="benefit-item">
            <span>01</span>
            <div>
              <h3>Convenient Process</h3>
              <p>Simple equipment inquiries and rental requests.</p>
            </div>
          </div>

          <div className="benefit-item">
            <span>02</span>
            <div>
              <h3>Organized Management</h3>
              <p>Better visibility of equipment and rental activities.</p>
            </div>
          </div>

          <div className="benefit-item">
            <span>03</span>
            <div>
              <h3>Customer-Focused Support</h3>
              <p>Assistance throughout the rental inquiry process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div>
          <span>LET'S WORK TOGETHER</span>
          <h2>Looking for the Right Equipment?</h2>
          <p>
            Contact us today and tell us about your
            construction project.
          </p>
        </div>

        <a href="/contact" className="services-cta-btn">
          Contact Us →
        </a>
      </section>

    </div>
  );
}

export default Services;
