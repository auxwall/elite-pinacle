'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col-brand">
          <Link href="/" className="footer-logo">
            <div className="logo-img-wrapper">
              <Image 
                src="/extracted_images/page_1_img_1.jpeg" 
                alt="Elite Pinnacle Logo" 
                width={36} 
                height={36}
                className="logo-img"
              />
            </div>
            <span>ELITE <span className="gold-text">PINNACLE</span></span>
          </Link>
          <p className="brand-desc">
            A premier UAE-based construction and fit-out firm delivering state-of-the-art commercial, residential, and industrial solutions.
          </p>
          <div className="license-info">
            <span>Specializing in High-Quality Fit-out & Construction Works</span>
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Our Services</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Core Expertise</h3>
          <ul className="footer-links">
            <li><Link href="/services">Full Interior Fitouts</Link></li>
            <li><Link href="/services">Architectural Designs</Link></li>
            <li><Link href="/services">Rope Access Services</Link></li>
            <li><Link href="/services">MEP Installation & Works</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Get In Touch</h3>
          <ul className="contact-details">
            <li>
              <span className="contact-icon">📞</span>
              <div className="contact-text">
                <a href="tel:+971585899021">+971 58 589 9021</a>
                <a href="tel:+971509957664">+971 50 995 7664</a>
              </div>
            </li>
            <li>
              <span className="contact-icon">✉️</span>
              <a href="mailto:DURGGADASTP88@GMAIL.COM">DURGGADASTP88@GMAIL.COM</a>
            </li>
            <li>
              <span className="contact-icon">📍</span>
              <span>United Arab Emirates (UAE)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p>&copy; {currentYear} Elite Pinnacle. All rights reserved.</p>
          <div className="bottom-links">
            <span>Quality. Integrity. Innovation.</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: #06070a;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
          padding: 5rem 0 2rem 0;
          margin-top: auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        .footer-col-brand {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.3rem;
          letter-spacing: 0.05em;
        }

        .logo-img-wrapper {
          width: 32px;
          height: 32px;
          border-radius: 4px;
          overflow: hidden;
          background: #fff;
          border: 1px solid var(--primary-gold);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-img {
          object-fit: cover;
          width: 100%;
          height: 100%;
        }

        .gold-text {
          color: var(--primary-gold);
        }

        .brand-desc {
          color: var(--text-secondary);
          line-height: 1.6;
          font-size: 0.95rem;
        }

        .license-info {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .footer-col h3 {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
          letter-spacing: 0.02em;
          position: relative;
        }

        .footer-col h3::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 24px;
          height: 2px;
          background: var(--primary-gold);
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .footer-links a:hover {
          color: var(--primary-gold);
          transform: translateX(4px);
        }

        .contact-details {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .contact-details li {
          display: flex;
          gap: 0.75rem;
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .contact-icon {
          color: var(--primary-gold);
          font-size: 1.1rem;
        }

        .contact-text {
          display: flex;
          flex-direction: column;
        }

        .contact-text a:hover, .contact-details a:hover {
          color: var(--primary-gold);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          padding-top: 2rem;
        }

        .bottom-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .bottom-links {
          display: flex;
          gap: 1.5rem;
          color: var(--primary-gold);
          font-weight: 500;
          letter-spacing: 0.05em;
        }

        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
          }
        }

        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .bottom-container {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
