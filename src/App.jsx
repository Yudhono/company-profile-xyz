import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitting(true);

    setTimeout(() => {
      setFormSubmitting(false);
      setFormSubmitted(true);

      setTimeout(() => {
        setFormSubmitted(false);
      }, 2000);
    }, 1500);
  };

  const properties = [
    {
      id: 1,
      title: "The Azure Residence",
      price: "$4,500,000",
      location: "Beverly Hills, California",
      beds: 5,
      baths: 6,
      sqft: "8,500",
      description:
        "A masterpiece of contemporary design featuring floor-to-ceiling glass walls, infinity pool, and panoramic city views.",
    },
    {
      id: 2,
      title: "Coastal Paradise",
      price: "$7,200,000",
      location: "Malibu, California",
      beds: 6,
      baths: 7,
      sqft: "12,000",
      description:
        "Breathtaking oceanfront estate with private beach access, infinity pool, and seamless indoor-outdoor living spaces.",
    },
    {
      id: 3,
      title: "Skyline Penthouse",
      price: "$5,800,000",
      location: "Manhattan, New York",
      beds: 4,
      baths: 5,
      sqft: "6,200",
      description:
        "Elevated luxury with wraparound terrace, private elevator, and stunning views of Central Park and the city skyline.",
    },
    {
      id: 4,
      title: "The Manor House",
      price: "$6,500,000",
      location: "Greenwich, Connecticut",
      beds: 7,
      baths: 8,
      sqft: "15,000",
      description:
        "Magnificent country estate on 5 acres with tennis court, pool house, and beautifully landscaped gardens.",
    },
  ];

  const awards = [
    { year: "2024", name: "Top Luxury Brokerage - Los Angeles" },
    { year: "2023", name: "Best in Client Satisfaction - National" },
    { year: "2022", name: "Record Sales Achievement - $500M+" },
  ];

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="nav-logo">
          XYZ <span>Estates</span>
        </a>
        <ul className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
          <li>
            <a
              href="#home"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#portfolio"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Portfolio
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
        <div
          className="nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background"></div>
        <div className="hero-parallax"></div>
        <div className="hero-content">
          <p className="hero-subtitle">Exceptional Living</p>
          <h1 className="hero-title">
            Discover Your
            <span>Dream Residence</span>
          </h1>
          <p className="hero-description">
            Curating the finest luxury properties for discerning clients who
            demand nothing but the extraordinary.
          </p>
          <a href="#portfolio" className="hero-cta">
            Explore Properties
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
        <div className="hero-scroll">
          <span className="hero-scroll-text">Scroll</span>
          <div className="hero-scroll-indicator"></div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="section portfolio">
        <div className="section-header">
          <p className="section-subtitle">Our Collection</p>
          <h2 className="section-title">Featured Properties</h2>
        </div>
        <div className="portfolio-grid">
          {properties.map((property, index) => (
            <article
              key={property.id}
              className="property-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="property-image">
                <div className="property-image-placeholder">
                  <span className="property-image-text">{property.title}</span>
                </div>
                <div className="property-overlay"></div>
                <div className="property-details">
                  <p className="property-price">{property.price}</p>
                  <p className="property-location">{property.location}</p>
                  <div className="property-specs">
                    <span className="property-spec">{property.beds} Beds</span>
                    <span className="property-spec">
                      {property.baths} Baths
                    </span>
                    <span className="property-spec">{property.sqft} sq ft</span>
                  </div>
                </div>
              </div>
              <div className="property-info">
                <h3 className="property-title">{property.title}</h3>
                <p className="property-description">{property.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Biography Section */}
      <section id="about" className="section biography">
        <div className="section-header">
          <p className="section-subtitle">Meet The Expert</p>
          <h2 className="section-title">About XYZ Estates</h2>
        </div>
        <div className="biography-content">
          <div className="biography-image">
            <div className="biography-image-placeholder">
              <span>Professional</span>
            </div>
          </div>
          <div className="biography-text">
            <p className="biography-intro">
              "Excellence is not a skill, it's an attitude. Every property we
              represent is a testament to our unwavering commitment to
              perfection."
            </p>
            <p className="biography-description">
              For over two decades, XYZ Estates has been the premier destination
              for luxury real estate in the most prestigious markets worldwide.
              Our founder, a renowned expert in high-end properties, has
              cultivated an unparalleled network and deep understanding of what
              discerning clients truly desire.
            </p>
            <p className="biography-description">
              We believe that finding the perfect home is more than a
              transaction—it's a journey. Our personalized approach combines
              market expertise with white-glove service, ensuring that every
              client receives an experience as exceptional as the properties we
              represent.
            </p>
            <div className="biography-awards">
              {awards.map((award, index) => (
                <div
                  key={index}
                  className="award"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <span className="award-year">{award.year}</span>
                  <span className="award-name">{award.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact">
        <div className="section-header">
          <p className="section-subtitle">Get In Touch</p>
          <h2 className="section-title">Begin Your Journey</h2>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <p className="contact-intro">
              Ready to discover your dream property? Our team of luxury real
              estate experts is here to guide you every step of the way. Reach
              out today to schedule a private consultation.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fi fi-rr-map-pin"></i>
                </div>
                <div className="contact-text">
                  <h4>Address</h4>
                  <p>
                    9876 Wilshire Boulevard, Suite 100
                    <br />
                    Beverly Hills, CA 90210
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fi fi-rr-phone-call"></i>
                </div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <p>+1 (310) 555-0123</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <i className="fi fi-rr-envelope"></i>
                </div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <p>concierge@xyzestates.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-textarea"
                  placeholder="Tell us about your dream property..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className={`form-submit ${formSubmitted ? "submitted" : ""}`}
                disabled={formSubmitting}
              >
                {formSubmitting
                  ? "Sending..."
                  : formSubmitted
                    ? "Message Sent!"
                    : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            XYZ <span>Estates</span>
          </div>
          <ul className="footer-links">
            <li>
              <a href="#home" className="footer-link">
                Home
              </a>
            </li>
            <li>
              <a href="#portfolio" className="footer-link">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#about" className="footer-link">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="footer-link">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 XYZ Estates. All rights reserved.</p>
          <p>Designed with excellence.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
