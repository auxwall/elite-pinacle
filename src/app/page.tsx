'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { servicesData, categories } from '@/data/services';

export default function Home() {
  // Select a few services to highlight on the homepage
  const featuredServices = servicesData.filter(s => [1, 2, 5, 13, 14, 20].includes(s.id));

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg-overlay">
          <Image 
            src="/extracted_images/page_1_img_2.jpeg" 
            alt="Elite Pinnacle Construction UAE" 
            fill
            priority
            className="hero-bg-img"
          />
          <div className="hero-dark-layer"></div>
        </div>

        <div className="container hero-content">
          <div className="badge fadeIn">
            <span>UAE Premier Construction & Fit-out Specialist</span>
          </div>
          <h1 className="fadeIn" style={{ animationDelay: '0.1s' }}>
            Building Excellence <br />
            With <span className="gold-text">Pinnacle Precision</span>
          </h1>
          <p className="fadeIn" style={{ animationDelay: '0.2s' }}>
            Elite Pinnacle delivers high-quality residential, commercial, and infrastructural developments across the UAE. From luxury interior fit-outs to heavy engineering, we turn visions into structural reality.
          </p>
          <div className="hero-actions fadeIn" style={{ animationDelay: '0.3s' }}>
            <Link href="/services" className="glow-btn">
              Explore Our 30 Services <span>➔</span>
            </Link>
            <Link href="/contact" className="outline-btn">
              Inquire Now
            </Link>
          </div>
        </div>

        <div className="hero-stats container">
          <div className="stat-card">
            <h3>30+</h3>
            <p>Services Offered</p>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <p>Client Satisfaction</p>
          </div>
          <div className="stat-card">
            <h3>UAE</h3>
            <p>Coverage & Expertise</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-intro">
        <div className="container about-grid">
          <div className="about-text-col">
            <span className="section-tag">About Us</span>
            <h2 className="section-title">UAE's Trusted Partner in Engineering & Fit-out</h2>
            <p className="about-paragraph">
              <strong>ELITE PINNACLE</strong> is a construction firm based in the UAE, specializing in delivering high-quality residential, commercial, and infrastructural projects.
            </p>
            <p className="about-paragraph">
              With a commitment to excellence, we utilize innovative technologies and sustainable practices to meet diverse client needs. Our experienced team combines local expertise with international standards, ensuring timely project completion and client satisfaction.
            </p>
            <div className="philosophies-mini">
              <div className="phil-item">
                <span className="phil-icon">🛡️</span>
                <div>
                  <h4>Safety First</h4>
                  <p>Adhering to strict international safety standards on every site.</p>
                </div>
              </div>
              <div className="phil-item">
                <span className="phil-icon">✨</span>
                <div>
                  <h4>Uncompromising Quality</h4>
                  <p>Using premium materials and state-of-the-art construction techniques.</p>
                </div>
              </div>
            </div>
            <Link href="/about" className="outline-btn" style={{ marginTop: '1.5rem' }}>
              Read Our Full Story
            </Link>
          </div>
          <div className="about-img-col">
            <div className="about-img-wrapper">
              <Image 
                src="/extracted_images/page_22_img_1.jpeg" 
                alt="Elite Pinnacle Construction Site" 
                width={600}
                height={700}
                className="about-img"
              />
              <div className="experience-badge">
                <h4>UAE</h4>
                <p>Based Firm</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Cards */}
      <section className="philosophy-section">
        <div className="container text-center-header">
          <span className="section-tag">Our Foundations</span>
          <h2 className="section-title">Mission, Vision & Philosophy</h2>
          <p className="section-desc">Our actions are guided by a dedication to quality, environmental responsibility, and long-term customer relationships.</p>
        </div>
        
        <div className="container philosophy-grid">
          <div className="philosophy-card">
            <div className="icon-box">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To deliver exceptional construction services while maintaining the highest standards of safety, quality, and environmental responsibility. We strive to exceed client expectations and contribute to the advancement of infrastructure.
            </p>
          </div>
          <div className="philosophy-card highlighted">
            <div className="icon-box">👁️</div>
            <h3>Our Vision</h3>
            <p>
              To be a leading construction firm, recognized for our commitment to quality, innovation, and sustainability. Creating lasting communities that thrive for generations.
            </p>
          </div>
          <div className="philosophy-card">
            <div className="icon-box">💡</div>
            <h3>Our Philosophy</h3>
            <p>
              Every structure we build is a testament to quality, integrity, and innovation. We emphasize teamwork, transparency, and continuous improvement, ensuring that each project is executed with precision.
            </p>
          </div>
        </div>
      </section>

      {/* Services Categories */}
      <section className="categories-section">
        <div className="container">
          <span className="section-tag">Browse Expertise</span>
          <h2 className="section-title">Four Pillars of Our Services</h2>
          <p className="section-desc">We offer 30 specialized services structured across four main divisions to cover all your construction and maintenance needs.</p>

          <div className="categories-grid">
            {Object.entries(categories).map(([key, cat]) => (
              <div key={key} className="category-card">
                <div className="cat-header">
                  <span className="cat-icon">{cat.icon}</span>
                  <h3>{cat.title}</h3>
                </div>
                <p>{cat.desc}</p>
                <Link href={`/services?category=${key}`} className="cat-link">
                  View Category Services <span>➔</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlighted Projects / Services */}
      <section className="featured-section">
        <div className="container">
          <div className="featured-header">
            <div>
              <span className="section-tag">Our Capability</span>
              <h2 className="section-title">Featured Solutions</h2>
            </div>
            <Link href="/services" className="glow-btn">
              View All 30 Services
            </Link>
          </div>

          <div className="featured-grid">
            {featuredServices.map((service) => (
              <div key={service.id} className="featured-card">
                <div className="card-img-wrapper">
                  <Image 
                    src={service.image} 
                    alt={service.name} 
                    fill
                    className="card-img"
                  />
                  <span className="card-badge">{service.category.toUpperCase()}</span>
                </div>
                <div className="card-body">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <Link href={`/services?id=${service.id}`} className="card-link">
                    Learn Details <span>➔</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Quick Section */}
      <section className="quick-contact">
        <div className="container contact-container-bg">
          <div className="quick-contact-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Connect with our expert engineering team in the UAE. We provide customized quotes and consultations for all size projects.</p>
            <div className="quick-actions">
              <a href="tel:+971585899021" className="glow-btn">
                📞 Call +971 58 589 9021
              </a>
              <a href="mailto:DURGGADASTP88@GMAIL.COM" className="outline-btn">
                ✉️ Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .home-page {
          display: flex;
          flex-direction: column;
        }

        /* Hero Section */
        .hero {
          position: relative;
          min-height: calc(100vh - 80px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: 4rem;
          padding-bottom: 6rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .hero-bg-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .hero-bg-img {
          object-fit: cover;
          filter: brightness(0.65);
        }

        .hero-dark-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(8, 10, 13, 0.4), rgba(8, 10, 13, 0.95));
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
          margin-bottom: 4rem;
        }

        .badge {
          background: rgba(207, 168, 60, 0.1);
          border: 1px solid rgba(207, 168, 60, 0.3);
          color: var(--primary-gold);
          padding: 0.35rem 1rem;
          border-radius: 50px;
          display: inline-block;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 1.5rem;
        }

        .hero h1 {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-weight: 800;
        }

        .hero p {
          color: var(--text-secondary);
          font-size: 1.25rem;
          line-height: 1.6;
          margin-bottom: 2.5rem;
          max-width: 650px;
        }

        .hero-actions {
          display: flex;
          gap: 1.5rem;
        }

        .hero-stats {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          max-width: 900px;
        }

        .stat-card {
          background: rgba(16, 19, 26, 0.6);
          border: 1px solid var(--border-color);
          backdrop-filter: blur(10px);
          padding: 1.5rem;
          border-radius: 6px;
          text-align: center;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-gold);
        }

        .stat-card h3 {
          font-size: 2.5rem;
          color: var(--primary-gold);
          margin-bottom: 0.25rem;
        }

        .stat-card p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* About Section */
        .about-intro {
          padding: 7rem 0;
          background: var(--bg-deep);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .about-text-col {
          display: flex;
          flex-direction: column;
        }

        .about-paragraph {
          color: var(--text-secondary);
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 1.25rem;
        }

        .philosophies-mini {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin: 1.5rem 0;
        }

        .phil-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .phil-icon {
          background: rgba(207, 168, 60, 0.1);
          color: var(--primary-gold);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        .phil-item h4 {
          font-size: 1.05rem;
          margin-bottom: 0.25rem;
        }

        .phil-item p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.4;
        }

        .about-img-col {
          display: flex;
          justify-content: center;
        }

        .about-img-wrapper {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid var(--border-color);
        }

        .about-img {
          object-fit: cover;
          display: block;
          max-height: 500px;
          width: auto;
        }

        .experience-badge {
          position: absolute;
          bottom: 2rem;
          left: 2rem;
          background: var(--bg-surface);
          border: 1.5px solid var(--primary-gold);
          padding: 1rem 1.5rem;
          border-radius: 4px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          text-align: center;
        }

        .experience-badge h4 {
          font-size: 1.5rem;
          color: var(--primary-gold);
          margin-bottom: 0.1rem;
        }

        .experience-badge p {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }

        /* Philosophy Section */
        .philosophy-section {
          padding: 7rem 0;
          background: var(--bg-surface);
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        }

        .text-center-header {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .philosophy-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 2rem;
        }

        .philosophy-card {
          background: var(--bg-deep);
          border: 1px solid var(--border-color);
          padding: 3rem 2rem;
          border-radius: 6px;
          transition: all 0.3s ease;
        }

        .philosophy-card.highlighted {
          border-color: var(--primary-gold);
          box-shadow: 0 4px 20px var(--primary-gold-glow);
          transform: scale(1.03);
        }

        .philosophy-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-gold);
        }

        .philosophy-card.highlighted:hover {
          transform: scale(1.03) translateY(-5px);
        }

        .icon-box {
          font-size: 2rem;
          margin-bottom: 1.5rem;
          color: var(--primary-gold);
          display: inline-block;
        }

        .philosophy-card h3 {
          font-size: 1.4rem;
          margin-bottom: 1rem;
        }

        .philosophy-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          font-size: 0.95rem;
        }

        /* Categories Section */
        .categories-section {
          padding: 7rem 0;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .category-card {
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          padding: 2.5rem;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          transition: all 0.3s ease;
        }

        .category-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary-gold);
          background: var(--bg-surface-hover);
        }

        .cat-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .cat-icon {
          font-size: 1.8rem;
        }

        .cat-header h3 {
          font-size: 1.3rem;
        }

        .category-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }

        .cat-link {
          color: var(--primary-gold);
          font-weight: 600;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .cat-link:hover {
          color: var(--primary-gold-hover);
        }

        /* Featured Section */
        .featured-section {
          padding: 7rem 0;
          background: var(--bg-surface);
        }

        .featured-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 3rem;
        }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .featured-card {
          background: var(--bg-deep);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .featured-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-gold);
        }

        .card-img-wrapper {
          position: relative;
          height: 220px;
          width: 100%;
        }

        .card-img {
          object-fit: cover;
        }

        .card-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(8, 10, 13, 0.85);
          color: var(--primary-gold);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          border: 1px solid var(--primary-gold);
        }

        .card-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .card-body h3 {
          font-size: 1.2rem;
        }

        .card-body p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.5;
          height: 3.6em;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .card-link {
          color: var(--primary-gold);
          font-weight: 600;
          font-size: 0.85rem;
          margin-top: 0.5rem;
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }

        /* Quick Contact Section */
        .quick-contact {
          padding: 7rem 0;
          background: var(--bg-deep);
        }

        .contact-container-bg {
          background: linear-gradient(135deg, rgba(20, 24, 33, 0.9), rgba(10, 12, 16, 0.9)), url('/extracted_images/page_1_img_2.jpeg');
          background-size: cover;
          background-position: center;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 5rem 2rem;
          text-align: center;
        }

        .quick-contact-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .quick-contact-content h2 {
          font-size: 2.2rem;
          margin-bottom: 1rem;
        }

        .quick-contact-content p {
          color: var(--text-secondary);
          margin-bottom: 2rem;
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .quick-actions {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }

        @media (max-width: 992px) {
          .hero h1 {
            font-size: 3rem;
          }
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .philosophy-grid {
            grid-template-columns: 1fr;
          }
          .philosophy-card.highlighted {
            transform: none;
          }
          .philosophy-card.highlighted:hover {
            transform: translateY(-5px);
          }
          .featured-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .hero {
            padding-top: 2rem;
          }
          .hero-stats {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .categories-grid {
            grid-template-columns: 1fr;
          }
          .featured-grid {
            grid-template-columns: 1fr;
          }
          .quick-actions {
            flex-direction: column;
            gap: 1rem;
            align-items: center;
          }
          .quick-actions a {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
