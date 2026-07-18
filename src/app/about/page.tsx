'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  return (
    <div className="about-page">
      {/* Banner / Title Header */}
      <section className="about-header">
        <div className="banner-bg">
          <Image 
            src="/extracted_images/page_1_img_3.jpeg" 
            alt="Elite Pinnacle Office" 
            fill
            className="banner-img"
          />
          <div className="banner-overlay"></div>
        </div>
        <div className="container banner-content">
          <span className="section-tag">Who We Are</span>
          <h1>About Elite Pinnacle</h1>
          <p>Constructing the future of UAE with reliability, safety, and modern design standards.</p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="about-narrative">
        <div className="container narrative-grid">
          <div className="narrative-text">
            <h2>Building with Integrity and Excellence Since Inception</h2>
            <p>
              ELITE PINNACLE is a premier construction firm based in the UAE. We have built a robust reputation by delivering high-quality residential, commercial, and infrastructural projects.
            </p>
            <p>
              Our operations combine the best of local knowledge and international safety and construction standards. Every project we undertake is managed by a team of highly qualified engineers, project managers, and technicians, ensuring that we consistently deliver on time and within budget.
            </p>
            <blockquote>
              "From initial design to final execution, we prioritize safety, quality, and efficiency, contributing to the UAE's dynamic growth and development."
            </blockquote>
          </div>
          <div className="narrative-stats">
            <div className="narrative-img-wrapper">
              <Image 
                src="/extracted_images/page_2_img_1.jpeg" 
                alt="Elite Pinnacle Construction Site Work" 
                width={500} 
                height={350}
                className="narrative-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="core-values">
        <div className="container">
          <div className="text-center-header">
            <span className="section-tag">Our Guidelines</span>
            <h2>Our Core Foundations</h2>
            <p className="section-desc">The principles that guide our project management and client delivery every day.</p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-number">01</div>
              <h3>Mission</h3>
              <p>
                Our mission is to deliver exceptional construction services while maintaining the highest standards of safety, quality, and environmental responsibility. We strive to exceed our client’s expectations and contribute to the advancement of infrastructure and urban development.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-number">02</div>
              <h3>Vision</h3>
              <p>
                To be a leading construction firm, recognized for our commitment to quality, innovation, and sustainability. We envision building not just physical structures, but lasting landmarks that enrich communities.
              </p>
            </div>

            <div className="value-card">
              <div className="value-number">03</div>
              <h3>Philosophy</h3>
              <p>
                We believe every structure we build is a testament to quality, integrity, and innovation. Our philosophy is rooted in a commitment to excellence and customer satisfaction. We strive to create environments that are safe, functional, and aesthetically pleasing, all while respecting the environment and communities we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* UAE Commitment / Banner */}
      <section className="uae-commitment">
        <div className="container commitment-grid">
          <div className="commitment-img">
            <Image 
              src="/extracted_images/page_18_img_2.png" 
              alt="Engineering Work Elite Pinnacle" 
              width={500}
              height={350}
              className="c-img"
            />
          </div>
          <div className="commitment-text">
            <h2>Our UAE Roots</h2>
            <p>
              Based in the United Arab Emirates, Elite Pinnacle is proud to contribute to the country's iconic skyline and infrastructural progress. By utilizing innovative technologies and sustainable practices, we meet diverse client requirements in accordance with UAE building regulations and green building codes.
            </p>
            <div className="bullets-grid">
              <div className="bullet-item">
                <span className="bullet-tick">✔</span>
                <span>Fully Licensed & Regulated UAE Contractor</span>
              </div>
              <div className="bullet-item">
                <span className="bullet-tick">✔</span>
                <span>Experienced in Local Municipality Standards</span>
              </div>
              <div className="bullet-item">
                <span className="bullet-tick">✔</span>
                <span>Wide Network of Premium Material Suppliers</span>
              </div>
              <div className="bullet-item">
                <span className="bullet-tick">✔</span>
                <span>Experienced Team of Multi-national Experts</span>
              </div>
            </div>
            <Link href="/contact" className="glow-btn" style={{ marginTop: '2rem' }}>
              Connect With Us Today
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-page {
          display: flex;
          flex-direction: column;
        }

        /* Banner */
        .about-header {
          position: relative;
          padding: 8rem 0 6rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .banner-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .banner-img {
          object-fit: cover;
          filter: brightness(0.4);
        }

        .banner-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(8, 10, 13, 0.2), rgba(8, 10, 13, 0.95));
        }

        .banner-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
        }

        .banner-content h1 {
          font-size: 3rem;
          margin-top: 0.5rem;
          margin-bottom: 1rem;
        }

        .banner-content p {
          color: var(--text-secondary);
          font-size: 1.2rem;
          line-height: 1.5;
        }

        /* Narrative */
        .about-narrative {
          padding: 6rem 0;
          background: var(--bg-deep);
        }

        .narrative-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .narrative-text h2 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
          line-height: 1.3;
        }

        .narrative-text p {
          color: var(--text-secondary);
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        blockquote {
          border-left: 3px solid var(--primary-gold);
          padding-left: 1.5rem;
          color: var(--primary-gold);
          font-size: 1.15rem;
          font-style: italic;
          margin: 2rem 0;
          line-height: 1.6;
        }

        .narrative-img-wrapper {
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid var(--border-color);
        }

        .narrative-img {
          object-fit: cover;
          width: 100%;
          height: auto;
          display: block;
        }

        /* Core Values */
        .core-values {
          padding: 6rem 0;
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

        .values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .value-card {
          background: var(--bg-deep);
          border: 1px solid var(--border-color);
          padding: 3rem 2rem;
          border-radius: 6px;
          position: relative;
          transition: all 0.3s ease;
        }

        .value-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-gold);
        }

        .value-number {
          position: absolute;
          top: 1.5rem;
          right: 2rem;
          font-size: 3rem;
          font-family: var(--font-heading);
          font-weight: 800;
          color: rgba(207, 168, 60, 0.1);
        }

        .value-card h3 {
          font-size: 1.4rem;
          margin-bottom: 1.25rem;
          color: var(--primary-gold);
        }

        .value-card p {
          color: var(--text-secondary);
          line-height: 1.7;
          font-size: 0.95rem;
        }

        /* UAE Commitment */
        .uae-commitment {
          padding: 6rem 0;
          background: var(--bg-deep);
        }

        .commitment-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
          align-items: center;
        }

        .commitment-img {
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid var(--border-color);
        }

        .c-img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
        }

        .commitment-text h2 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
        }

        .commitment-text p {
          color: var(--text-secondary);
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .bullets-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .bullet-item {
          display: flex;
          gap: 0.5rem;
          align-items: center;
          font-size: 0.95rem;
          color: var(--text-primary);
        }

        .bullet-tick {
          color: var(--primary-gold);
          font-weight: bold;
        }

        @media (max-width: 992px) {
          .narrative-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .values-grid {
            grid-template-columns: 1fr;
          }
          .commitment-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .commitment-grid .commitment-img {
            order: 2;
          }
          .commitment-grid .commitment-text {
            order: 1;
          }
        }

        @media (max-width: 576px) {
          .bullets-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
