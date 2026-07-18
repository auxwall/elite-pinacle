'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <Link href="/" className="logo-container">
          <div className="logo-img-wrapper">
            <Image 
              src="/extracted_images/page_1_img_1.jpeg" 
              alt="Elite Pinnacle Logo" 
              width={48} 
              height={48}
              priority
              className="logo-img"
            />
          </div>
          <span className="logo-text">
            ELITE <span className="gold-text">PINNACLE</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.name} 
                href={link.path}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link href="/contact" className="glow-btn header-cta">
            Get a Quote
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button 
          className={`mobile-menu-btn ${isOpen ? 'open' : ''}`} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav-overlay ${isOpen ? 'active' : ''}`}>
        <nav className="mobile-nav">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.name} 
                href={link.path}
                className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            );
          })}
          <Link 
            href="/contact" 
            className="glow-btn"
            onClick={() => setIsOpen(false)}
            style={{ marginTop: '1.5rem', width: '100%', justifyContent: 'center' }}
          >
            Get a Quote
          </Link>
        </nav>
      </div>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          background: rgba(8, 10, 13, 0.4);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          transition: all 0.3s ease;
          padding: 1.25rem 0;
        }

        .header.scrolled {
          background: rgba(8, 10, 13, 0.9);
          padding: 0.75rem 0;
          border-bottom-color: rgba(207, 168, 60, 0.15);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.4rem;
          letter-spacing: 0.05em;
        }

        .logo-img-wrapper {
          width: 42px;
          height: 42px;
          border-radius: 6px;
          overflow: hidden;
          border: 1.5px solid var(--primary-gold);
          background: #fff;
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

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-link {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
          position: relative;
          padding: 0.5rem 0;
        }

        .nav-link:hover, .nav-link.active {
          color: var(--text-primary);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary-gold);
          transition: width 0.25s ease;
        }

        .nav-link.active::after, .nav-link:hover::after {
          width: 100%;
        }

        .header-cta {
          font-size: 0.85rem;
          padding: 0.5rem 1.25rem;
        }

        .mobile-menu-btn {
          display: none;
          flex-direction: column;
          justify-content: space-between;
          width: 24px;
          height: 18px;
          z-index: 1001;
        }

        .mobile-menu-btn span {
          display: block;
          height: 2px;
          width: 100%;
          background: var(--text-primary);
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .mobile-menu-btn.open span:nth-child(1) {
          transform: translateY(8px) rotate(45deg);
          background: var(--primary-gold);
        }

        .mobile-menu-btn.open span:nth-child(2) {
          opacity: 0;
        }

        .mobile-menu-btn.open span:nth-child(3) {
          transform: translateY(-8px) rotate(-45deg);
          background: var(--primary-gold);
        }

        .mobile-nav-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: rgba(8, 10, 13, 0.98);
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          pointer-events: none;
          transition: all 0.3s ease;
        }

        .mobile-nav-overlay.active {
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.75rem;
          width: 80%;
          text-align: center;
        }

        .mobile-nav-link {
          font-size: 1.5rem;
          font-weight: 600;
          font-family: var(--font-heading);
          color: var(--text-secondary);
        }

        .mobile-nav-link:hover, .mobile-nav-link.active {
          color: var(--primary-gold);
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
