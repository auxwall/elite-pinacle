'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { servicesData, categories, Service } from '@/data/services';

function ServicesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Get initial filters from URL
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialSelectedId = searchParams.get('id');

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Sync category filter from URL if it changes
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
  }, [searchParams]);

  // Handle setting selected service from ID in URL
  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = servicesData.find(s => s.id === parseInt(idParam));
      if (found) {
        setSelectedService(found);
      }
    } else {
      setSelectedService(null);
    }
  }, [searchParams]);

  // Filter services based on category and search query
  const filteredServices = servicesData.filter((service) => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    const params = new URLSearchParams(window.location.search);
    if (category === 'all') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    // preserve search
    router.replace(`/services?${params.toString()}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    const params = new URLSearchParams(window.location.search);
    if (!query) {
      params.delete('search');
    } else {
      params.set('search', query);
    }
    router.replace(`/services?${params.toString()}`);
  };

  const openModal = (service: Service) => {
    setSelectedService(service);
    const params = new URLSearchParams(window.location.search);
    params.set('id', service.id.toString());
    router.replace(`/services?${params.toString()}`);
  };

  const closeModal = () => {
    setSelectedService(null);
    const params = new URLSearchParams(window.location.search);
    params.delete('id');
    router.replace(`/services?${params.toString()}`);
  };

  // Helper to get secondary image for modal detail if available
  const getSecondaryImage = (serviceId: number, pdfPage: number) => {
    // For some pages we have multiple images. Let's return page_X_img_2.jpeg if it exists.
    // Based on our analysis, many pages have a second image of size different than the watermark (86KB).
    // Let's dynamically map it.
    if ([1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30].includes(serviceId)) {
      // Return .png or .jpeg accordingly
      if ([15, 18, 19, 30].includes(serviceId)) {
        return `/extracted_images/page_${pdfPage}_img_2.png`;
      }
      return `/extracted_images/page_${pdfPage}_img_2.jpeg`;
    }
    return null;
  };

  return (
    <div className="services-directory">
      {/* Page Header */}
      <section className="services-hero">
        <div className="container">
          <span className="section-tag">Direct Catalog</span>
          <h1>Our 30 Professional Services</h1>
          <p>
            Explore our comprehensive range of services, each executed with the highest safety, efficiency, and engineering standards.
          </p>
        </div>
      </section>

      {/* Filter and Search Controls */}
      <section className="controls-section">
        <div className="container controls-wrapper">
          <div className="search-bar-wrapper">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Search services (e.g. Fitout, MEP, Rope)..." 
              value={searchQuery}
              onChange={handleSearchChange}
              className="search-input"
            />
          </div>

          <div className="category-tabs">
            <button 
              className={`tab-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              All Services ({servicesData.length})
            </button>
            {Object.entries(categories).map(([key, cat]) => {
              const count = servicesData.filter(s => s.category === key).length;
              return (
                <button 
                  key={key}
                  className={`tab-btn ${activeCategory === key ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(key)}
                >
                  {cat.title.split(' & ')[0]} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid of Cards */}
      <section className="services-grid-section">
        <div className="container">
          {filteredServices.length === 0 ? (
            <div className="no-results">
              <h3>No services found matching your criteria.</h3>
              <p>Try searching for a different keyword or reset the category filters.</p>
              <button 
                className="glow-btn"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                  router.replace('/services');
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="services-grid">
              {filteredServices.map((service) => (
                <div 
                  key={service.id} 
                  className="service-card"
                  onClick={() => openModal(service)}
                >
                  <div className="card-image-container">
                    <Image 
                      src={service.image} 
                      alt={service.name} 
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="card-img"
                    />
                    <div className="hover-overlay">
                      <span>View Details ➔</span>
                    </div>
                  </div>
                  <div className="card-content">
                    <div className="card-header-row">
                      <span className="card-number">#{service.id.toString().padStart(2, '0')}</span>
                      <span className="category-badge">{service.category.toUpperCase()}</span>
                    </div>
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeModal}>✕</button>
            
            <div className="modal-grid">
              <div className="modal-images-col">
                <div className="modal-main-image">
                  <Image 
                    src={selectedService.image} 
                    alt={selectedService.name} 
                    fill
                    className="m-img"
                  />
                </div>
                {getSecondaryImage(selectedService.id, selectedService.pdfPage) && (
                  <div className="modal-sub-images">
                    <div className="modal-sub-image">
                      <Image 
                        src={getSecondaryImage(selectedService.id, selectedService.pdfPage) || ''} 
                        alt={`${selectedService.name} Detail`} 
                        fill
                        className="m-sub-img"
                      />
                    </div>
                    <div className="sub-image-label">
                      <span>Brochure Detail View (Page {selectedService.pdfPage})</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-info-col">
                <span className="section-tag">{categories[selectedService.category].title}</span>
                <h2>{selectedService.name}</h2>
                <div className="modal-meta-row">
                  <span className="meta-badge">Catalog Item #{selectedService.id}</span>
                  <span className="meta-badge">Brochure Page {selectedService.pdfPage}</span>
                </div>
                <div className="divider"></div>
                <p className="modal-description">{selectedService.description}</p>
                
                <div className="inquiry-box">
                  <h4>Interested in this service?</h4>
                  <p>Inquire specifically about this service and our expert engineers will get in touch with you.</p>
                  <Link 
                    href={`/contact?service=${encodeURIComponent(selectedService.name)}`}
                    className="glow-btn"
                    style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
                  >
                    Send Inquiry for {selectedService.name}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .services-directory {
          background: var(--bg-deep);
          padding-bottom: 7rem;
        }

        /* Hero */
        .services-hero {
          background: linear-gradient(180deg, rgba(16, 19, 26, 0.8) 0%, var(--bg-deep) 100%);
          padding: 6rem 0 3rem 0;
          text-align: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.02);
        }

        .services-hero h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .services-hero p {
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.15rem;
          line-height: 1.6;
        }

        /* Controls */
        .controls-section {
          position: sticky;
          top: 80px;
          z-index: 100;
          background: rgba(8, 10, 13, 0.9);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          padding: 1.5rem 0;
        }

        .controls-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .search-bar-wrapper {
          position: relative;
          width: 100%;
        }

        .search-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1.1rem;
          color: var(--text-muted);
        }

        .search-input {
          width: 100%;
          padding: 0.85rem 1.25rem 0.85rem 3rem;
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          color: var(--text-primary);
          font-size: 0.95rem;
          font-family: var(--font-sans);
          transition: border-color 0.25s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--primary-gold);
        }

        .category-tabs {
          display: flex;
          gap: 0.75rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .category-tabs::-webkit-scrollbar {
          height: 4px;
        }

        .tab-btn {
          white-space: nowrap;
          padding: 0.5rem 1.25rem;
          font-size: 0.85rem;
          font-weight: 500;
          border-radius: 50px;
          border: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.02);
          color: var(--text-secondary);
        }

        .tab-btn:hover, .tab-btn.active {
          border-color: var(--primary-gold);
          color: var(--primary-gold);
          background: rgba(207, 168, 60, 0.05);
        }

        /* Grid */
        .services-grid-section {
          padding-top: 3rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .service-card {
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .service-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-gold);
        }

        .card-image-container {
          position: relative;
          height: 200px;
          width: 100%;
        }

        .card-img {
          object-fit: cover;
        }

        .hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(8, 10, 13, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .hover-overlay span {
          color: var(--primary-gold);
          font-weight: 600;
          border: 1px solid var(--primary-gold);
          padding: 0.5rem 1rem;
          border-radius: 4px;
          font-size: 0.85rem;
        }

        .service-card:hover .hover-overlay {
          opacity: 1;
        }

        .card-content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex-grow: 1;
        }

        .card-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-number {
          font-family: var(--font-heading);
          color: rgba(207, 168, 60, 0.6);
          font-weight: 800;
          font-size: 1.1rem;
        }

        .category-badge {
          background: rgba(255, 255, 255, 0.05);
          font-size: 0.7rem;
          font-weight: 700;
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          color: var(--text-secondary);
        }

        .card-content h3 {
          font-size: 1.2rem;
          line-height: 1.3;
        }

        .card-content p {
          color: var(--text-secondary);
          font-size: 0.9rem;
          line-height: 1.5;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
        }

        .no-results {
          text-align: center;
          padding: 5rem 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .no-results h3 {
          font-size: 1.5rem;
        }

        .no-results p {
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: rgba(4, 5, 7, 0.85);
          backdrop-filter: blur(8px);
          z-index: 1100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .modal-content {
          background: var(--bg-surface);
          border: 1px solid var(--primary-gold);
          width: 100%;
          max-width: 950px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 8px;
          position: relative;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.8);
          animation: scaleUp 0.3s ease;
        }

        .modal-close-btn {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          font-size: 1.25rem;
          color: var(--text-secondary);
          z-index: 10;
        }

        .modal-close-btn:hover {
          color: var(--primary-gold);
        }

        .modal-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
        }

        .modal-images-col {
          padding: 2.5rem;
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .modal-main-image {
          position: relative;
          height: 350px;
          width: 100%;
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid var(--border-color);
        }

        .m-img {
          object-fit: cover;
        }

        .modal-sub-images {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.5rem;
        }

        .modal-sub-image {
          position: relative;
          height: 180px;
          width: 100%;
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid var(--border-color);
        }

        .m-sub-img {
          object-fit: cover;
        }

        .sub-image-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          text-align: center;
        }

        .modal-info-col {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
        }

        .modal-info-col h2 {
          font-size: 2rem;
          margin-top: 0.5rem;
          margin-bottom: 1rem;
        }

        .modal-meta-row {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .meta-badge {
          background: rgba(207, 168, 60, 0.1);
          color: var(--primary-gold);
          border: 1px solid rgba(207, 168, 60, 0.2);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
        }

        .divider {
          height: 1px;
          background: var(--border-color);
          margin-bottom: 1.5rem;
        }

        .modal-description {
          color: var(--text-secondary);
          line-height: 1.7;
          font-size: 1rem;
          margin-bottom: 2rem;
        }

        .inquiry-box {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 1.5rem;
          border-radius: 6px;
          margin-top: auto;
        }

        .inquiry-box h4 {
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
          color: var(--text-primary);
        }

        .inquiry-box p {
          color: var(--text-secondary);
          font-size: 0.85rem;
          line-height: 1.4;
        }

        @media (max-width: 992px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .modal-overlay {
            padding: 1rem;
          }
          .modal-grid {
            grid-template-columns: 1fr;
          }
          .modal-images-col {
            border-right: none;
            border-bottom: 1px solid var(--border-color);
            padding: 1.5rem;
          }
          .modal-info-col {
            padding: 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .controls-section {
            top: 70px;
          }
          .services-grid {
            grid-template-columns: 1fr;
          }
          .modal-main-image {
            height: 250px;
          }
        }
      `}</style>
    </div>
  );
}

export default function Services() {
  return (
    <Suspense fallback={<div style={{ padding: '5rem 0', textAlign: 'center', color: '#94a3b8' }}>Loading services catalog...</div>}>
      <ServicesContent />
    </Suspense>
  );
}
