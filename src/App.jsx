
import { useState } from 'react'
import './App.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        <img
          src="/Images/logo.png"
          alt="Isivikelo Technologies logo"
          className="brand-logo"
        />
      </a>

      <button
        className={`menu-toggle${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`nav-links${menuOpen ? ' open' : ''}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
        <a href="#contact" className="nav-contact" onClick={closeMenu}>Contact Us</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">WELCOME TO ISIVIKELO TECHNOLOGIES</p>

        <h1>
          Technology That
          <span> Moves Your Business Forward.</span>
        </h1>

        <p className="hero-description">
          We create modern digital solutions that help businesses
          grow, connect with customers and operate more effectively.
        </p>

        <div className="hero-buttons">
          <a href="#services" className="btn-primary">
            Explore Our Services
          </a>

          <a href="#contact" className="btn-secondary">
            Get In Touch
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <img
  src="/Images/logo.png"
  alt="Isivikelo Technologies"
  className="hero-logo"
/>
         
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about section" id="about">
      <p className="eyebrow">WHO WE ARE</p>
      <h2>Building technology with purpose.</h2>

      <p>
        Isivikelo Technologies is a technology-focused business
        committed to developing practical digital solutions.
        We aim to help businesses establish their digital presence
        through reliable, accessible and effective technology.
      </p>
    </section>
  )
}


function Services() {
  return (
    <section className="services section" id="services">
      <p className="eyebrow">WHAT WE DO</p>
      <h2>Website Solutions for Your Business</h2>

      <p className="section-description">
        We help businesses establish a professional online
        presence through affordable and effective websites.
      </p>

      <div className="service-grid">

        <article className="service-card">
          <h3>Website Design</h3>
          <p>
            Clean, modern website designs that reflect your
            business identity and help you make a strong
            first impression.
          </p>
        </article>

        <article className="service-card">
          <h3>Website Development</h3>
          <p>
            Functional and responsive websites built to
            work across desktops, tablets and mobile devices.
          </p>
        </article>

        <article className="service-card">
          <h3>Website Setup</h3>
          <p>
            Assistance with getting your website ready
            for the internet so customers can find and
            interact with your business.
          </p>
        </article>

      </div>
    </section>
  )
}


function Portfolio() {
  return (
    <section className="portfolio section" id="portfolio">
      <p className="eyebrow">OUR WORK</p>

      <h2>Website Concepts & Demonstrations</h2>

      <p className="section-description">
        Explore sample website concepts created to demonstrate
        how we can help businesses establish their online presence.
      </p>

      <div className="portfolio-grid">

        <article className="portfolio-card">
          <div className="portfolio-image ">
           <img src="/Images/barber.jpg" alt="Barbershop Website" />
          </div>

          <div className="portfolio-info">
            <h3>Barbershop Website</h3>
            <p>
              A modern website concept for a barbershop,
              featuring services, pricing and contact details.
            </p>
            <span className="project-label">WEBSITE CONCEPT</span>
          </div>
        </article>

        <article className="portfolio-card">
           <div className="portfolio-image ">
           <img src="/Images/cleaning.jpg" alt="Cleaning Business Website" />
          </div>


          <div className="portfolio-info">
            <h3>Cleaning Business Website</h3>
            <p>
              A clean and professional concept showcasing
              cleaning services and business information.
            </p>
            <span className="project-label">WEBSITE CONCEPT</span>
          </div>
        </article>

        <article className="portfolio-card">
           <div className="portfolio-image ">
           <img src="/Images/car-wash.jpg" alt="Car Wash Website" />
          </div>


          <div className="portfolio-info">
            <h3>Car Wash Website</h3>
            <p>
              A bold website concept highlighting car wash
              packages, services and customer enquiries.
            </p>
            <span className="project-label">WEBSITE CONCEPT</span>
          </div>
        </article>

      </div>
    </section>
  )
}


function Contact() {
  return (
    <section className="contact section" id="contact">
      <p className="eyebrow">LET'S WORK TOGETHER</p>

      <h2>Have a project in mind?</h2>

      <p>
        Looking for an affordable, professional website
        for your business? Let's make it happen.
      </p>

      <div className="contact-details">
        <a href="mailto:mlambobrian233@gmail.com">
          mlambobrian233@gmail.com
        </a>

        <a href="tel:+27720464018">
          072 046 4018
        </a>

        <a
          href="https://wa.me/27720464018"
          target="_blank"
          rel="noopener noreferrer"
        >
          Chat with us on WhatsApp
        </a>
      </div>
    </section>
  )
}


function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Isivikelo Technologies. All rights reserved.</p>
      <p>Built on Trust. Designed to Protect.</p>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
