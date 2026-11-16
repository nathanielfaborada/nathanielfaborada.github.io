import React, { useState } from 'react';
import CertificateCard from '../../../components/certificates/CertificateCard';
import CertificateModal from '../../../components/certificates/CertificateModal';
import { CERTIFICATES_DATA } from '../../../data/certificatesData';
import { useDocumentTitle } from '../../../hooks';
import { AwardIcon } from '../../../components/common/Icons';
import './CertificatesPage.css';

const CATEGORIES = [
  { id: 'all', label: 'All Credentials' },
  { id: 'Role Certification', label: 'Role Certifications' },
  { id: 'Skill Certification', label: 'Skill Certifications' },
  { id: 'Internship', label: 'Internships' },
];

export default function CertificatesPage() {
  useDocumentTitle(
    "Certifications & Credentials | Nathaniel Faborada",
    "Verified role certifications, software engineering skills assessments, and internship completion credentials earned by Nathaniel Faborada.",
    "/certificates"
  );

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);

  const filteredCertificates =
    activeCategory === 'all'
      ? CERTIFICATES_DATA
      : CERTIFICATES_DATA.filter((cert) => cert.category === activeCategory);

  return (
    <div className="portfolio-certificates-page">
      <div
        className="app-container certificates-page-container"
        style={{
          paddingTop: 'clamp(24px, 3.5vw, 36px)',
          paddingBottom: 'clamp(48px, 6vw, 64px)',
        }}
      >
        {/* Page Header */}
        <header className="certificates-page-header">
          <div className="certificates-header-pill">
            <AwardIcon size={15} />
            <span>Verified Credentials</span>
          </div>
          <h1 className="certificates-page-title">Certifications & Credentials</h1>
          <p className="certificates-page-subtitle">
            Industry assessments and verified diplomas validating software engineering,
            frontend architecture, Python logic, and professional internship execution.
          </p>
        </header>

        {/* Category Filter Chips */}
        <div className="certificates-filter-bar" role="tablist" aria-label="Certificate categories">
          {CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? CERTIFICATES_DATA.length
                : CERTIFICATES_DATA.filter((c) => c.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`certificates-filter-chip ${
                  activeCategory === cat.id ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="certificates-chip-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div className="certificates-grid">
          {filteredCertificates.map((cert) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              onPreview={(c) => setSelectedCert(c)}
            />
          ))}
        </div>

        {/* Full Certificate Lightbox Modal */}
        {selectedCert && (
          <CertificateModal
            certificate={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </div>
    </div>
  );
}
