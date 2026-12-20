
import "./App.css";

function App() {
  const address =
    "47, Ramasamy Muthaliyar Street, Kochadai, Madurai - 625016, Tamil Nadu, India";

  const mapUrl =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  const services = [
    {
      image: "/images/household.jpg",
      number: "01",
      title: "Household Shifting",
      description: "Careful packing and reliable transportation for your household belongings."
    },
    {
      image: "/images/office.jpg",
      number: "02",
      title: "Office Relocation",
      description: "Organized relocation solutions for offices, workspaces and businesses."
    },
    {
      image: "/images/domestic.jpg",
      number: "03",
      title: "Domestic Shifting",
      description: "Moving assistance for local and long-distance relocation across India."
    },
    {
      image: "/images/packing.jpg",
      number: "04",
      title: "Packing & Unpacking",
      description: "Professional packing support to help protect your valuable belongings."
    },
    {
      image: "/images/international.jpg",
      number: "05",
      title: "International Relocation",
      description: "Relocation assistance for customers moving to international destinations."
    },
    {
      image: "/images/vehicle.jpg",
      number: "06",
      title: "Vehicle Transportation",
      description: "Convenient transportation solutions for your vehicle relocation needs."
    }
  ];

  const advantages = [
    {
      icon: "✦",
      title: "Careful Handling",
      description: "Attention and care for your valuable belongings."
    },
    {
      icon: "▣",
      title: "Quality Packing",
      description: "Suitable packing methods for different items."
    },
    {
      icon: "➜",
      title: "Moving Support",
      description: "Assistance for local and long-distance moves."
    },
    {
      icon: "♧",
      title: "Customer Care",
      description: "Helpful support throughout your relocation."
    }
  ];

  const gallery = [
    { image: "/images/team.jpg", title: "Moving Team" },
    { image: "/images/furniture.jpg", title: "Furniture Protection" },
    { image: "/images/cartons.jpg", title: "Packing Materials" }
  ];

  return (
    <div className="website">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <span>MANI</span>
          <small>PACKERS & MOVERS</small>
        </a>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#location">Location</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="tel:+918667461656" className="nav-button">
          Call Us <span>↗</span>
        </a>
      </nav>

      {/* Homepage */}
      <section className="hero-section" id="home">

        <div className="hero-content">
          <p className="tagline">
            <span className="gold-line"></span>
            YOUR TRUSTED MOVING PARTNER
          </p>

          <h1>
            Every Move
            <br />
            Deserves <span>Expert Care.</span>
          </h1>

          <p className="hero-description">
            From your first packed box to the final delivery,
            Mani Packers & Movers makes relocation easier
            with thoughtful packing and dependable moving support.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="gold-button">
              Get a Free Quote ↗
            </a>

            <a href="tel:+918667461656" className="outline-button">
              Call +91 8667461656
            </a>
          </div>

          <div className="hero-trust">
            <span className="trust-icon">✓</span>
            <p>Household · Office · Domestic · International</p>
          </div>
        </div>

        {/* MANI branded moving photograph */}
        <div className="hero-image">
          <img
            src="/images/mani-moving-hero.jpg"
            alt="Mani Packers and Movers"
            loading="eager"
          />
        </div>

      </section>

      {/* Service Highlights */}
      <section className="highlight-strip">
        <div><span>01</span><p>Household Relocation</p></div>
        <div><span>02</span><p>Office Moving</p></div>
        <div><span>03</span><p>Domestic Transport</p></div>
        <div><span>04</span><p>International Moves</p></div>
      </section>

      {/* About */}
      <section className="about-section" id="about">

        <div className="about-image">
          <img
            src="/images/furniture.jpg"
            alt="Furniture prepared for relocation"
            loading="lazy"
          />

          <div className="about-image-label">
            <span>MANI</span>
            <small>PACKERS & MOVERS</small>
          </div>
        </div>

        <div className="about-content">
          <p className="section-label">ABOUT OUR COMPANY</p>

          <h2>
            Moving Is More Than
            <span> Just Transportation.</span>
          </h2>

          <p>
            Mani Packers & Movers provides packing, transportation
            and relocation assistance for households and businesses.
            We understand that every move involves important
            belongings and personal expectations.
          </p>

          <p>
            Based in Kochadai, Madurai, we assist customers with
            relocation within India and international moving needs.
            Our aim is to make every moving experience organized,
            convenient and stress-free.
          </p>

          <a href="#contact" className="text-link">
            Talk to Our Team →
          </a>
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="why-section">

        <div className="section-heading">
          <p className="section-label">WHY CHOOSE MANI</p>
          <h2>Care That Goes Along <span>With You.</span></h2>
          <p>Thoughtful moving support for the things that matter most.</p>
        </div>

        <div className="why-grid">
          {advantages.map((item, index) => (
            <div className="why-card" key={index}>
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

      </section>

      {/* Services */}
      <section className="services-section" id="services">

        <div className="section-heading">
          <p className="section-label">WHAT WE DO</p>
          <h2>Moving Solutions for <span>Every Need.</span></h2>
          <p>Explore our packing, shifting and transportation services.</p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>

              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />
                <span className="service-number">{service.number}</span>
              </div>

              <div className="service-card-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact">Enquire Now →</a>
              </div>

            </article>
          ))}
        </div>

      </section>

      {/* Moving Banner */}
      <section className="moving-banner">

        <div>
          <p className="section-label">YOUR NEXT MOVE STARTS HERE</p>
          <h2>Planning a Move? <span>Let's Make It Easier.</span></h2>
          <p>
            Get in touch with Mani Packers & Movers for relocation assistance.
          </p>
        </div>

        <a
          href="https://wa.me/918667461656"
          target="_blank"
          rel="noreferrer"
          className="gold-button"
        >
          WhatsApp Us ↗
        </a>

      </section>

      {/* Gallery */}
      <section className="gallery-section" id="gallery">

        <div className="section-heading">
          <p className="section-label">OUR GALLERY</p>
          <h2>A Glimpse of <span>Moving With Care.</span></h2>
          <p>Explore packing and relocation related visuals.</p>
        </div>

        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <div className="gallery-card" key={index}>
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="gallery-caption">
                <h3>{item.title}</h3>
                <span>0{index + 1}</span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">

        <div className="contact-intro">
          <p className="section-label">GET IN TOUCH</p>
          <h2>Let's Plan Your <span>Next Move.</span></h2>

          <p>
            Have a relocation requirement? Contact our team
            to discuss your moving needs.
          </p>

          <div className="contact-buttons">
            <a
              href="https://wa.me/918667461656"
              target="_blank"
              rel="noreferrer"
              className="gold-button"
            >
              Chat on WhatsApp ↗
            </a>

            <a href="tel:+918667461656" className="outline-button">
              Call Now
            </a>
          </div>
        </div>

        <div className="contact-details">

          <div className="contact-item">
            <span>☎</span>
            <div>
              <small>CALL US</small>
              <a href="tel:+918667461656">+91 8667461656</a>
            </div>
          </div>

          <div className="contact-item">
            <span>✉</span>
            <div>
              <small>EMAIL US</small>
              <a href="mailto:manipackersandmovers15@gmail.com">
                manipackersandmovers15@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <span>⌖</span>
            <div>
              <small>VISIT US</small>
              <p>{address}</p>
            </div>
          </div>

        </div>

      </section>

      {/* Office Location */}
      <section className="location-section" id="location">

        <div className="location-heading">
          <p className="section-label">OUR OFFICE LOCATION</p>

          <h2>Find <span>Us.</span></h2>

          <p>
            Visit Mani Packers & Movers at our Madurai office.
            We are here to help with your relocation needs.
          </p>
        </div>

        <div className="location-address">
          <span className="location-pin">⌖</span>
          <p>{address}</p>
        </div>

        <div className="map-container">
          <iframe
            title="Mani Packers and Movers Office in Kochadai Madurai"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noreferrer"
          className="map-link"
        >
          View Larger Map ↗
        </a>

      </section>

      {/* Service Areas and Local SEO */}
      <section className="service-areas-section" id="service-areas">
        <div className="section-heading">
          <p className="section-label">OUR SERVICE NETWORK</p>
          <h2>Packers & Movers in <span>Madurai and Nearby Districts.</span></h2>
          <p>Contact Mani Packers & Movers to confirm availability, moving schedules and a quote for your area.</p>
        </div>
        <div className="areas-content">
          <div className="area-group">
            <h3>Madurai Local Areas</h3>
            <p>We serve customers across Madurai and nearby neighborhoods, subject to route and booking confirmation.</p>
            <ul>{["Anna Nagar", "KK Nagar", "Arapalayam", "Periyar", "SS Colony", "Vilangudi", "Mattuthavani", "Andalpuram", "Madakulam", "K. Pudur", "Kochadai", "Tirunagar", "Tirupparankundram", "Tirumangalam"].map(area => <li key={area}>{area}, Madurai</li>)}</ul>
          </div>
          <div className="area-group">
            <h3>Districts & Cities</h3>
            <p>For intercity and long-distance household, office and domestic relocation, ask our team about service availability.</p>
            <ul>{["Madurai", "Theni", "Dindigul", "Virudhunagar", "Coimbatore", "Sivagangai", "Salem"].map(area => <li key={area}>Packers and Movers in {area}</li>)}</ul>
          </div>
        </div>
        <div className="area-seo-copy">
          <h3>Moving and Shifting Services in Madurai</h3>
          <p>Looking for packers and movers in Madurai, house shifting services in Madurai, office relocation or affordable moving assistance? Mani Packers & Movers is based in Kochadai, Madurai. Contact us to discuss packing, loading, transportation and unloading requirements. Customers searching for packers and movers near me or movers in Kochadai can reach us by phone or WhatsApp for a service enquiry and estimate.</p>
          <p>Availability and pricing depend on the pickup and delivery locations, inventory, access conditions and requested moving date. We confirm service coverage and quote details directly before booking.</p>
        </div>
      </section>

      {/* Footer */}
      <footer>

        <a href="#home" className="footer-logo">
          MANI
          <small>PACKERS & MOVERS</small>
        </a>

        <p>Moving Your World With Care.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#location">Location</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © 2027 Mani Packers & Movers. All Rights Reserved.
        </p>

      </footer>

      {/* Floating Call and WhatsApp buttons */}
      <div className="floating-contact" aria-label="Quick contact">
        <a
          href="tel:+918667461656"
          className="floating-call"
          aria-label="Call Mani Packers and Movers"
          title="Call Now"
        >
          <span aria-hidden="true">☎</span>
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/918667461656"
          target="_blank"
          rel="noreferrer"
          className="floating-whatsapp"
          aria-label="Chat with Mani Packers and Movers on WhatsApp"
          title="WhatsApp Us"
        >
          <span aria-hidden="true">☏</span>
          <span>WhatsApp</span>
        </a>
      </div>

    </div>
  );
}

export default App;
