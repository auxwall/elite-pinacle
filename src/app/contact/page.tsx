'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { servicesData } from '@/data/services';

function ContactFormContent() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: preselectedService,
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setFormData(prev => ({ ...prev, service: serviceParam }));
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setIsSubmitted(true);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <div className="contact-grid">
      {/* Contact Cards Info */}
      <div className="info-col">
        <span className="section-tag">Direct Lines</span>
        <h2>Get in touch with Elite Pinnacle</h2>
        <p className="intro-text">
          Have an upcoming residential fit-out, commercial build, or facility maintenance requirement? Reach out to our engineers.
        </p>

        <div className="contact-card-list">
          <div className="info-card">
            <span className="info-icon">📞</span>
            <div>
              <h3>Call Us</h3>
              <p>Speak directly to our project coordinators:</p>
              <a href="tel:+971585899021" className="phone-link">+971 58 589 9021</a>
              <a href="tel:+971509957664" className="phone-link">+971 50 995 7664</a>
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon">✉️</span>
            <div>
              <h3>Email Us</h3>
              <p>For tender drawings, RFQs, and business proposals:</p>
              <a href="mailto:DURGGADASTP88@GMAIL.COM" className="email-link">DURGGADASTP88@GMAIL.COM</a>
            </div>
          </div>

          <div className="info-card">
            <span className="info-icon">📍</span>
            <div>
              <h3>Region Served</h3>
              <p>Active across all emirates of the United Arab Emirates:</p>
              <span>Dubai, Abu Dhabi, Sharjah, Ajman, UAQ, RAK & Fujairah</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form Col */}
      <div className="form-col">
        <div className="form-card">
          {isSubmitted ? (
            <div className="success-box">
              <span className="success-icon">✓</span>
              <h3>Thank You!</h3>
              <p>Your inquiry has been successfully sent. A project engineer from Elite Pinnacle will review your details and contact you shortly.</p>
              <button 
                className="glow-btn"
                onClick={() => setIsSubmitted(false)}
                style={{ marginTop: '1.5rem' }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <h3>Submit an Inquiry</h3>
              <p className="form-subtitle">Fill in the form below and we will get back to you within 24 hours.</p>
              
              <div className="form-group">
                <label htmlFor="name">Your Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john@example.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    required 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +971 50 123 4567"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="service">Service of Interest</label>
                <select 
                  id="service" 
                  name="service" 
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option value="">General Construction / Fit-out Inquiry</option>
                  {servicesData.map(s => (
                    <option key={s.id} value={s.name}>{s.name} (#{s.id})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Project Description / Message *</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={5} 
                  required 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Please describe your requirements, project scope, dimensions or site location..."
                ></textarea>
              </div>

              <button type="submit" className="glow-btn" style={{ width: '100%', justifyContent: 'center' }}>
                Submit Project Inquiry ➔
              </button>
            </form>
          )}
        </div>
      </div>

      <style jsx>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
          margin-top: 3rem;
        }

        .info-col {
          display: flex;
          flex-direction: column;
        }

        .intro-text {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.6;
          margin-bottom: 2.5rem;
        }

        .contact-card-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .info-card {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          padding: 1.75rem;
          border-radius: 6px;
          transition: border-color 0.25s ease;
        }

        .info-card:hover {
          border-color: var(--primary-gold);
        }

        .info-icon {
          background: rgba(207, 168, 60, 0.1);
          color: var(--primary-gold);
          width: 44px;
          height: 44px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
          flex-shrink: 0;
        }

        .info-card h3 {
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
        }

        .info-card p {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .phone-link, .email-link {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          display: block;
          margin-top: 0.25rem;
        }

        .phone-link:hover, .email-link:hover {
          color: var(--primary-gold);
        }

        /* Form Card */
        .form-card {
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 3rem;
          position: sticky;
          top: 110px;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .contact-form h3 {
          font-size: 1.6rem;
        }

        .form-subtitle {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-top: -0.5rem;
          margin-bottom: 0.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        input, select, textarea {
          background: rgba(8, 10, 13, 0.6);
          border: 1px solid var(--border-color);
          border-radius: 4px;
          padding: 0.75rem 1rem;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.95rem;
          transition: border-color 0.25s ease;
        }

        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: var(--primary-gold);
        }

        select option {
          background: var(--bg-surface);
          color: var(--text-primary);
        }

        /* Success Box */
        .success-box {
          text-align: center;
          padding: 2rem 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .success-icon {
          background: rgba(16, 185, 129, 0.1);
          color: var(--success);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          font-weight: bold;
        }

        .success-box h3 {
          font-size: 1.8rem;
          color: var(--text-primary);
        }

        .success-box p {
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 400px;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .form-card {
            position: static;
            padding: 2rem;
          }
        }

        @media (max-width: 576px) {
          .form-group-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Banner / Title Header */}
      <section className="contact-header">
        <div className="banner-bg">
          <Image 
            src="/extracted_images/page_1_img_2.jpeg" 
            alt="Elite Pinnacle Dubai Construction" 
            fill
            className="banner-img"
          />
          <div className="banner-overlay"></div>
        </div>
        <div className="container banner-content">
          <span className="section-tag">Let's Connect</span>
          <h1>Contact Our Office</h1>
          <p>Get professional engineering quotes and services setup across the UAE.</p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="contact-main">
        <div className="container">
          <Suspense fallback={<div style={{ textAlign: 'center', padding: '5rem 0', color: '#94a3b8' }}>Loading inquiry form...</div>}>
            <ContactFormContent />
          </Suspense>
        </div>
      </section>

      <style jsx>{`
        .contact-page {
          display: flex;
          flex-direction: column;
        }

        /* Banner */
        .contact-header {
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

        .contact-main {
          padding: 5rem 0 8rem 0;
          background: var(--bg-deep);
        }
      `}</style>
    </div>
  );
}
