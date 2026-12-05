
import React from 'react';
import './About.css';

function About() {
  const features = [
    {
      icon: '🚜',
      title: 'Quality Equipment',
      description:
        'Access reliable construction machinery designed to support different project requirements.'
    },
    {
      icon: '⚡',
      title: 'Easy Management',
      description:
        'Simplify equipment rental activities with an organized and user-friendly management platform.'
    },
    {
      icon: '🤝',
      title: 'Customer Focus',
      description:
        'We believe in providing a smooth rental experience with dependable service and support.'
    },
    {
      icon: '🛠️',
      title: 'Reliable Service',
      description:
        'Keep your projects moving with dependable equipment and efficient rental coordination.'
    }
  ];

  return (
    <div className="about-page">

      {/* About Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-label">ABOUT US</span>

          <h1>
            Building Progress,
            <span> One Project at a Time.</span>
          </h1>

          <p>
            We make construction equipment rental easier,
            smarter, and more accessible. Our platform helps
            customers and administrators manage rental
            activities with confidence and convenience.
          </p>

          <a href="/equipment" className="about-hero-btn">
            Explore Our Equipment <span>→</span>
          </a>
        </div>

        <div className="about-hero-image">
          <div className="about-image-caption">
            <span>POWERING CONSTRUCTION</span>
            <h3>Built for Every Challenge.</h3>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="about-intro">
        <div className="about-intro-image">
          <img
            src="/images/jcb-about.jpg"
            alt="Construction equipment at a project site"
          />
        </div>

        <div className="about-intro-content">
          <span className="about-label">WHO WE ARE</span>

          <h2>
            Your Trusted Partner in
            <span> Equipment Rental.</span>
          </h2>

          <p>
            Construction projects need the right equipment
            at the right time. We aim to make that process
            simple and convenient through our equipment
            rental management platform.
          </p>

          <p>
            From exploring available machinery to managing
            rental requests, our platform provides an
            organized experience that helps make rental
            operations more efficient.
          </p>

          <div className="about-highlight">
            <span>✓</span>
            <p>Simple and convenient rental management</p>
          </div>

          <div className="about-highlight">
            <span>✓</span>
            <p>Organized equipment and booking information</p>
          </div>

          <div className="about-highlight">
            <span>✓</span>
            <p>Designed around customer convenience</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <span>OUR MISSION</span>
          <h3>Making Equipment Rental Easier.</h3>
          <p>
            To simplify construction equipment rental through
            accessible technology, organized management,
            and a convenient customer experience.
          </p>
        </div>

        <div className="mission-card vision-card">
          <div className="mission-icon">🔭</div>
          <span>OUR VISION</span>
          <h3>Supporting Better Construction.</h3>
          <p>
            To create a smarter and more efficient equipment
            rental experience that supports construction
            projects of every scale.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-features">
        <div className="about-section-heading">
          <span className="about-label">WHY CHOOSE US</span>

          <h2>
            Everything You Need,
            <span> In One Place.</span>
          </h2>

          <p>
            We focus on making equipment rental and
            management more convenient and efficient.
          </p>
        </div>

        <div className="about-features-grid">
          {features.map((feature, index) => (
            <div className="about-feature-card" key={index}>
              <div className="about-feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div>
          <span>LET'S BUILD THE FUTURE</span>
          <h2>Ready to Get Your Project Moving?</h2>
          <p>
            Discover the right equipment for your next
            construction project.
          </p>
        </div>

        <a href="/equipment" className="about-cta-btn">
          Explore Equipment →
        </a>
      </section>

    </div>
  );
}

export default About;
