
import React from 'react';
import './Machine.css';

function Machine() {

  const machines = [
    {
      id: 1,
      name: 'JCB 3DX Backhoe Loader',
      category: 'Backhoe Loader',
      image: '/images/jcb-3dx.jpg',
      description: 'A versatile machine for excavation, loading and construction work.',
      power: '55 kW',
      weight: '8,100 kg',
      status: 'Available',
    },
    {
      id: 2,
      name: 'JCB JS220 Excavator',
      category: 'Excavator',
      image: '/images/jcb-js220.jpg',
      description: 'Powerful excavator designed for heavy-duty digging and earthmoving.',
      power: '129 kW',
      weight: '22,060 kg',
      status: 'Available',
    },
    {
      id: 3,
      name: 'JCB 3DX Super',
      category: 'Backhoe Loader',
      image: '/images/jcb-3dx-super.jpg',
      description: 'Reliable backhoe loader for demanding construction projects.',
      power: '68 kW',
      weight: '8,200 kg',
      status: 'Available',
    },
    {
      id: 4,
      name: 'JCB 540-170 Telehandler',
      category: 'Telehandler',
      image: '/images/jcb-telehandler.jpg',
      description: 'Ideal for lifting and moving materials at construction sites.',
      power: '55 kW',
      weight: '12,000 kg',
      status: 'Available',
    },
    {
      id: 5,
      name: 'JCB 220X Excavator',
      category: 'Excavator',
      image: '/images/jcb-220x.jpg',
      description: 'A robust excavator built for productivity and demanding work.',
      power: '129 kW',
      weight: '22,500 kg',
      status: 'Rented',
    },
    {
      id: 6,
      name: 'JCB 3CX Backhoe Loader',
      category: 'Backhoe Loader',
      image: '/images/jcb-3cx.jpg',
      description: 'A versatile machine suitable for multiple construction applications.',
      power: '68 kW',
      weight: '8,000 kg',
      status: 'Available',
    },
  ];

  return (
    <div className="machine-page">

      {/* Hero Section */}
      <section className="machine-hero">
        <div>
          <span className="machine-label">OUR MACHINERY</span>

          <h1>
            Find the Right Machine
            <span> for Every Project.</span>
          </h1>

          <p>
            Explore our construction equipment collection.
            Choose reliable machinery to help you complete
            your projects efficiently.
          </p>

          <a href="#machine-list" className="machine-hero-btn">
            Explore Machines ↓
          </a>
        </div>

        <div className="machine-hero-image"></div>
      </section>

      {/* Machinery Collection */}
      <section className="machine-collection" id="machine-list">

        <div className="machine-heading">
          <div>
            <span className="machine-label">OUR COLLECTION</span>
            <h2>Explore Our Machinery</h2>
            <p>Find suitable equipment for your construction needs.</p>
          </div>

          <div className="machine-count">
            <strong>{machines.length}</strong>
            <span>Machines Listed</span>
          </div>
        </div>

        <div className="machine-grid">
          {machines.map((machine) => (
            <div className="machine-card" key={machine.id}>

              <div className="machine-card-image">
                <img
                  src={machine.image}
                  alt={machine.name}
                  onError={(e) => {
                    e.currentTarget.src = '/images/machine-placeholder.jpg';
                  }}
                />

                <span
                  className={`machine-status ${
                    machine.status === 'Available'
                      ? 'available'
                      : 'rented'
                  }`}
                >
                  {machine.status}
                </span>
              </div>

              <div className="machine-card-content">

                <span className="machine-category">
                  {machine.category}
                </span>

                <h3>{machine.name}</h3>

                <p>{machine.description}</p>

                <div className="machine-specifications">
                  <div>
                    <span>Engine Power</span>
                    <strong>{machine.power}</strong>
                  </div>

                  <div>
                    <span>Operating Weight</span>
                    <strong>{machine.weight}</strong>
                  </div>
                </div>

                <a
                  href={
                    machine.status === 'Available'
                      ? `/contact?machine=${machine.id}`
                      : '#machine-list'
                  }
                  className={`machine-book-btn ${
                    machine.status === 'Rented' ? 'disabled' : ''
                  }`}
                  aria-disabled={machine.status === 'Rented'}
                  onClick={(e) => {
                    if (machine.status === 'Rented') {
                      e.preventDefault();
                    }
                  }}
                >
                  {machine.status === 'Available'
                    ? 'Inquire Now →'
                    : 'Currently Rented'}
                </a>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="machine-cta">
        <div>
          <span>NEED HELP CHOOSING?</span>
          <h2>Let's Find the Right Equipment for You.</h2>
          <p>
            Contact our team to find machinery that suits
            your project requirements.
          </p>
        </div>

        <a href="/contact" className="machine-cta-btn">
          Contact Us →
        </a>
      </section>

    </div>
  );
}

export default Machine;
