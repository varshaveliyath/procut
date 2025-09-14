import React, { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import image1 from "./assets/image1.png";
import image2 from "./assets/image2.png";
import image3 from "./assets/image3.png";
import image4 from "./assets/image4.png";
import image5 from "./assets/image5.png";
import image6 from "./assets/image6.png";
import image7 from "./assets/image7.png";
import image8 from "./assets/image8.png";
import image9 from "./assets/image9.png";
export default function App() {
  const images = [image1, image2, image3, image4, image5];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentImage((prev) => (prev + 1) % images.length),
      5000
    );
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="App">
      <Navbar />

      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="hero-left">
  <h1 className="hero-title">
    Transform Your <span>Look</span> with Procut Hair Salon
  </h1>
  <p className="hero-text">
    Step into a world of style and sophistication. <br />
    Our expert stylists craft the perfect look tailored just for you.
  </p>
  <button className="hero-btn">Book Your Appointment</button>
</div>


          <div className="hero-right">
            <img
              src={image5}
              alt="Procut showcase"
              className="hero-image"
            />
          </div>
        </div>
      </section>
{/* ---------- SERVICES ---------- */}
<section className="services">
  <h2 className="section-title">Our Services</h2>

 <div className="service-grid">
  <div className="service-card" style={{ backgroundImage: `url(${image2})` }}>
    <div className="overlay" />
    <div className="service-content">
      <h3>Haircuts & Styling</h3>
      <p>Precision cuts and trendy styles tailored to your personality.</p>
    </div>
  </div>

  <div className="service-card" style={{ backgroundImage: `url(${image3})` }}>
    <div className="overlay" />
    <div className="service-content">
      <h3>Hair Coloring</h3>
      <p>Vibrant colors, highlights, balayage, and natural shades.</p>
    </div>
  </div>
  <div className="service-card" style={{ backgroundImage: `url(${image7})` }}>
    <div className="overlay" />
    <div className="service-content">
      <h3>Hair Massage</h3>
      <p>A good massage wakens up the roots for better growth.</p>
    </div>
  </div>

  <div className="service-card" style={{ backgroundImage: `url(${image4})` }}>
    <div className="overlay" />
    <div className="service-content">
      <h3>Hair Treatments</h3>
      <p>Deep conditioning, keratin, and nourishment for healthy hair.</p>
    </div>
  </div>

  <div className="service-card" style={{ backgroundImage: `url(${image8})` }}>
    <div className="overlay" />
    <div className="service-content">
      <h3>Bridal & Event Styling</h3>
      <p>Elegant, custom hairstyles for weddings, parties, and events.</p>
    </div>
  </div>

  <div className="service-card" style={{ backgroundImage: `url(${image6})` }}>
    <div className="overlay" />
    <div className="service-content">
      <h3>Scalp & Hair Care</h3>
      <p>Revitalize your scalp with massages, treatments, and care routines.</p>
    </div>
  </div>



  </div>
</section>


{/* ---------- ABOUT ---------- */}
<section className="about">
  <div className="about-content">
    
    <img src={image9} alt="About Procut" className="about-img" />
    <div className="about-text">
      <h2>About Us</h2>
      <p style={{ textAlign: "justify" }}>
  At <strong>Procut Hair Salon</strong>, we believe that every hairstyle tells a story. 
  Our mission is to help you express your personality, confidence, and style through 
  expert haircuts, vibrant coloring, and personalized treatments. With a team of 
  experienced stylists, we stay ahead of the latest trends while honoring timeless 
  techniques that enhance the natural beauty of your hair. 
</p>


    </div>
  </div>
</section>

      {/* ---------- TESTIMONIALS ---------- */}
<section className="testimonials">
  <div className="testimonials-bg" />
  <div className="testimonials-overlay" />

  <h2 className="section-title">What Our Clients Say</h2>

  <div className="testimonial-grid">
    <div className="testimonial-card">
  <p>“Procut Hair Salon completely transformed my look! The stylists are true artists.”</p>
  <span>- Ananya</span>
</div>
<div className="testimonial-card">
  <p>“From the moment I walked in, I felt pampered. The color and cut exceeded my expectations!”</p>
  <span>- Rohan</span>
</div>
<div className="testimonial-card">
  <p>“Professional, creative, and attentive to every detail. My hair has never looked better!”</p>
  <span>- Meera</span>
</div>

  </div>
</section>


{/* ---------- CONTACT ---------- */}
<section className="contact">
  <div className="contact-card">
    <h2>Contact Us</h2>
    <form className="contact-form">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea placeholder="Your Message" rows="5" required />
      <button type="submit">Send Message</button>
    </form>
  </div>
</section>


{/* ---------- FOOTER ---------- */}
<footer className="footer">
  <div className="footer-content">
    <div className="footer-contact">
      
      <div className="footer-links">
        <a href="mailto:info@procut.com">LinkedIn</a>
        <a href="https://instagram.com/procuthairsalon" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://goo.gl/maps/example" target="_blank" rel="noreferrer">Facebook</a>
        <span className="footer-address">123 Salon Street, Mumbai, India, 1XXX00. Mob: +91 1234567890</span>
      </div>
    </div>
    <div className="footer-copy">
      <p>© {new Date().getFullYear()} Procut Hair Salon. All rights reserved.</p>
    </div>
  </div>
</footer>



    </div>
  );
}
